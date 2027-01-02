// Test team harness: drives a LOCAL `wrangler dev` (default http://127.0.0.1:8787)
// with Playwright and prints JSON evidence for the daily checks in
// team/PRODUCT-TEST.md. It only reads the site. Never point it at production.
//
// Usage: node scripts/test-team.cjs <system-key> <reset-key> [baseUrl]
// The keys are test rows in the LOCAL D1 download_tokens table.
const { chromium } = require("playwright");
const fs = require("fs");
const os = require("os");
const path = require("path");

const [SYS_KEY, RESET_KEY, B = "http://127.0.0.1:8787"] = process.argv.slice(2);
if (!SYS_KEY || !RESET_KEY) {
	console.error("usage: node scripts/test-team.cjs <system-key> <reset-key> [baseUrl]");
	process.exit(2);
}
const R = {};
const note = (n, ok, ev) => {
	R[n] = { ok, ev };
	console.log(String(n).padStart(2), ok ? "PASS" : "FAIL", typeof ev === "string" ? ev : JSON.stringify(ev));
};
const iso = (daysAgo) => {
	const d = new Date();
	d.setHours(12, 0, 0, 0);
	d.setDate(d.getDate() - daysAgo);
	return d.toISOString().slice(0, 10);
};
const text = async (page) => (await page.textContent("body")).replace(/\s+/g, " ");

// Page audit used by checks 11-13: sideways scroll, small tap targets, headings,
// alt text, simple contrast, and a visible focus ring on the first Tab stop.
async function audit(page) {
	return page.evaluate(() => {
		const sw = document.documentElement.scrollWidth;
		const cw = document.documentElement.clientWidth;
		const vis = (el) => {
			const r = el.getBoundingClientRect();
			const s = getComputedStyle(el);
			return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none";
		};
		const small = [];
		for (const el of document.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea, summary")) {
			if (!vis(el)) continue;
			if (el.closest("p, li, td, figcaption, blockquote") && el.tagName === "A" && !el.className) continue; // inline text links
			const lab = el.closest("label");
			if (lab && lab.getBoundingClientRect().height >= 44) continue; // the whole label is the tap target
			const r = el.getBoundingClientRect();
			if (r.height < 44 && r.width < 44) small.push((el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 30));
			else if (r.height < 44 && el.tagName !== "A") small.push((el.textContent || el.name || el.tagName).trim().slice(0, 30) + "~h" + Math.round(r.height));
		}
		const hs = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(vis).map((h) => +h.tagName[1]);
		const skip = [];
		for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) skip.push(`h${hs[i - 1]}->h${hs[i]}`);
		const noAlt = [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).map((i) => i.src.slice(-40));
		const rgb = (c) => {
			const n = (c.match(/[\d.]+/g) || []).map(Number);
			// color(srgb r g b [/ a]) uses 0-1 channels
			return c.startsWith("color(") ? [n[0] * 255, n[1] * 255, n[2] * 255, n[3]] : n;
		};
		const lum = ([r, g, b]) => {
			const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
			return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
		};
		const bgOf = (el) => {
			for (let e = el; e; e = e.parentElement) {
				const s = getComputedStyle(e);
				if (s.backgroundImage !== "none") return null;
				const c = rgb(s.backgroundColor);
				if (c.length >= 3 && (c[3] === undefined || c[3] > 0.9)) return c;
			}
			return [255, 255, 255];
		};
		const low = [];
		for (const el of document.querySelectorAll("p, li, a, span, small, h1, h2, h3, h4, label, button, td, th")) {
			if (!vis(el) || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
			const s = getComputedStyle(el);
			const fg = rgb(s.color);
			if (fg[3] !== undefined && fg[3] < 1) continue;
			const bg = bgOf(el);
			if (!bg) continue;
			const [a, b] = [lum(fg), lum(bg)];
			const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
			const big = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
			if (ratio < (big ? 3 : 4.5)) low.push(`${el.textContent.trim().slice(0, 25)} ${ratio.toFixed(2)}`);
		}
		return { sw, cw, small: small.slice(0, 8), nSmall: small.length, h1: hs.filter((h) => h === 1).length, skip, noAlt, low: low.slice(0, 6), nLow: low.length };
	});
}
async function focusRing(page) {
	await page.keyboard.press("Tab");
	return page.evaluate(() => {
		const el = document.activeElement;
		if (!el || el === document.body) return { ring: false };
		const s = getComputedStyle(el);
		const ring = (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== "none";
		return { tag: el.tagName, txt: (el.textContent || "").trim().slice(0, 20), ring };
	});
}

(async () => {
	const br = await chromium.launch();
	const errs = [];

	// ---------- 1 lock ----------
	{
		const anon = await br.newContext();
		const p = await anon.newPage();
		const s1 = (await p.goto(B + "/app")).status();
		const bad = (await p.goto(B + "/app?key=" + "0".repeat(64))).status();
		const r15 = await br.newContext();
		const q = await r15.newPage();
		const reset = (await q.goto(B + "/app/reset?key=" + RESET_KEY)).status();
		const others = {};
		for (const x of ["/app/follow-ups", "/app/onboarding", "/app"]) others[x] = (await q.goto(B + x)).status();
		R.lockRaw = { s1, bad, reset, others };
		await anon.close();
		await r15.close();
	}

	const ctx = await br.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
	await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: B });
	const page = await ctx.newPage();
	page.on("pageerror", (e) => errs.push(e.message));
	page.on("dialog", (d) => d.accept());
	const r = await page.goto(B + "/app?key=" + SYS_KEY);
	const root = await page.$("#app-root");
	{
		const L = R.lockRaw;
		const ok = L.s1 === 402 && L.bad !== 200 && r.status() === 200 && page.url() === B + "/app" + new URL(page.url()).hash && !!root && L.reset === 200 && Object.values(L.others).every((s) => s === 402);
		note(1, ok, `no key ${L.s1}; bad key ${L.bad}; system key -> ${new URL(page.url()).pathname} ${r.status()} with app UI; $15 key: /app/reset ${L.reset}, others ${Object.values(L.others).join("/")}`);
	}

	// ---------- seed: sign-off + 3 clients through the real form ----------
	await page.goto(B + "/app#settings");
	await page.fill("input[name=me]", "Sam Tester");
	await page.click("form[data-form=me] button");
	const add = async (c) => {
		// a hash-only goto to the view already shown does not re-render, so hop via Today
		await page.goto(B + "/app#today");
		await page.goto(B + "/app#clients");
		await page.click("[data-action=new-client]");
		await page.fill("form[data-form=client] input[name=name]", c.name);
		await page.fill("form[data-form=client] input[name=email]", c.email);
		await page.fill("form[data-form=client] input[name=project]", c.project);
		await page.fill("form[data-form=client] input[name=amount]", c.amount);
		await page.selectOption("form[data-form=client] select[name=stage]", c.stage);
		await page.fill("form[data-form=client] input[name=stageDate]", c.date);
		await page.click("form[data-form=client] button:not([type=button])");
	};
	await add({ name: "Jane Rivera", email: "jane@example.com", project: "Website refresh", amount: "$1,500", stage: "proposal", date: iso(5) });
	await add({ name: "Bob Lee", email: "bob@example.com", project: "Logo", amount: "$800", stage: "invoiced", date: iso(9) });
	await add({ name: "Cara Diaz", email: "cara@example.com", project: "Coaching", amount: "$2,000", stage: "active", date: iso(0) });

	// ---------- 2 today ----------
	await page.goto(B + "/app#today");
	await page.waitForTimeout(300);
	const today = await text(page);
	const janeFu = /Jane Rivera.{0,80}First proposal follow-up/.test(today);
	const bobFu = /Bob Lee.{0,80}(week overdue|overdue)/i.test(today);
		note(2, janeFu && bobFu && /Cara Diaz/.test(today), { janeFirstFollowUp: janeFu, bobOverdue: bobFu, cara: (today.match(/Cara Diaz.{0,40}/g) || []).map((x) => x.split("·")[0].trim()) });

	// ---------- 3 + 7 email writer ----------
	await page.goto(B + "/app#emails");
	await page.selectOption("select[data-action=email-client]", { label: "Jane Rivera" });
	const ids = await page.$$eval("select[data-action=email-template] option", (o) => o.map((x) => x.value));
	const bad3 = [];
	const blanks = new Set();
	for (const id of ids) {
		await page.selectOption("select[data-action=email-template]", id);
		const subject = await page.inputValue("#email-subject");
		const body = await page.inputValue("#email-body");
		const all = subject + "\n" + body;
		if (/\{[a-zA-Z]+\}/.test(all)) bad3.push(id + ":raw{}");
		if (!/Sam Tester/.test(body)) bad3.push(id + ":no sign-off");
		for (const m of all.match(/\[[^\]]+\]/g) || []) blanks.add(m);
	}
	note(3, ids.length === 21 && bad3.length === 0, `${ids.length} built-in emails with Jane: sign-off filled, no raw {placeholders}${bad3.length ? "; problems " + bad3.join(",") : ""}; hand-fill blanks ${blanks.size}`);
	const replies = ["proposal-cover", "discount-reply", "retainer-offer", "scope-reply", "change-order", "revision-limit"];
	const missing7 = replies.filter((x) => !ids.includes(x));
	const scope = await (async () => {
		await page.selectOption("select[data-action=email-template]", "scope-reply");
		return page.inputValue("#email-body");
	})();
	note(7, missing7.length === 0 && /Jane/.test(scope), `6 proposal/scope replies present (${missing7.length ? "missing " + missing7 : "all"}); scope-reply fills Jane`);

	// ---------- 4 copy / mailto, 5 mark sent ----------
	await page.goto(B + "/app#today");
	await page.click(`article:has-text("Jane Rivera") [data-action=write]`);
	await page.click("[data-action=copy-email]");
	const clip = await page.evaluate(() => navigator.clipboard.readText());
	const mailto = await page.getAttribute("#email-open", "href");
	const subj = await page.inputValue("#email-subject");
	note(4, clip.includes(subj) && mailto.startsWith("mailto:jane%40example.com") && decodeURIComponent(mailto).includes(subj), `clipboard starts "${clip.slice(0, 45)}"; mailto to ${decodeURIComponent(mailto.slice(7, mailto.indexOf("?")))} with same subject`);
	await page.click("[data-action=email-done]");
	await page.goto(B + "/app#today");
	await page.waitForTimeout(200);
	const after = await text(page);
	const janeGone = !/Jane Rivera.{0,80}First proposal follow-up/.test(after);
	await page.goto(B + "/app#clients");
	await page.click(`[data-action=open-client]:has-text("Jane Rivera")`).catch(() => page.click(`text=Jane Rivera`));
	const janePage = await text(page);
	const next = (janePage.match(/(Second|Third) proposal follow-up/) || [""])[0];
	note(5, janeGone && !!next, `Jane cleared from Today after Mark as sent; client page next: "${next}"`);

	// ---------- 6 reset counts ----------
	await page.goto(B + "/app#reset");
	const nums = await page.$$eval(".stats > div", (ds) => ds.map((d) => d.textContent.replace(/\s+/g, " ").trim()));
	// After Jane's first follow-up is marked sent: Bob's overdue invoice is the one follow-up due,
	// and Cara (signed today) has welcome + intake due.
	const ok6 = /^1\s*open invoices · \$800$/.test(nums[0] || "") && /^1\s*follow-ups due$/.test(nums[1] || "") && /^2\s*onboarding steps due$/.test(nums[2] || "");
	note(6, ok6, `stats [${nums.join(" | ")}]`);

	// ---------- 8 pricing ----------
	await page.goto(B + "/app#pricing");
	const res = async () => (await page.$$eval(".result strong", (s) => s.map((x) => x.textContent.trim()))).join(" / ");
	const d1 = await res();
	await page.fill("input[data-pricing=income]", "80000");
	await page.dispatchEvent("input[data-pricing=income]", "input");
	await page.dispatchEvent("input[data-pricing=income]", "change");
	await page.waitForTimeout(200);
	const d2 = await res();
	note(8, d1 === "$72 / $1,300 / $750" && d2 === "$94 / $1,700 / $950", `defaults ${d1}; income 80k -> ${d2}`);

	// ---------- 9 data / backup / restore ----------
	await page.reload();
	await page.goto(B + "/app#clients");
	const n1 = (await text(page)).match(/Jane Rivera|Bob Lee|Cara Diaz/g)?.length ?? 0;
	await page.goto(B + "/app#settings");
	const [dl] = await Promise.all([page.waitForEvent("download"), page.click("[data-action=backup]")]);
	const file = path.join(os.tmpdir(), dl.suggestedFilename());
	await dl.saveAs(file);
	const bk = JSON.parse(fs.readFileSync(file, "utf8"));
	await page.evaluate(() => localStorage.clear());
	await page.reload();
	await page.goto(B + "/app#settings");
	await page.setInputFiles("input[data-action=restore]", file);
	await page.waitForTimeout(400);
	await page.goto(B + "/app#clients");
	const n2 = (await text(page)).match(/Jane Rivera|Bob Lee|Cara Diaz/g)?.length ?? 0;
	note(9, n1 >= 3 && bk.clients?.length === 3 && bk.me === "Sam Tester" && n2 >= 3, `${n1 >= 3 ? 3 : n1} clients survive reload; ${dl.suggestedFilename()} has ${bk.clients?.length} clients + sign-off "${bk.me}"; restore after clearing storage brings back ${n2 >= 3 ? 3 : n2}`);

	// ---------- 10 smaller apps ----------
	const ed = {};
	for (const [p, want] of [["/app/reset", "reset"], ["/app/follow-ups", "followups"], ["/app/onboarding", "onboarding"]]) {
		const rr = await page.goto(B + p + "#emails");
		const edition = await page.getAttribute("body", "data-edition");
		const emails = await page.$$eval("select[data-action=email-template] option", (o) => o.length).catch(() => 0);
		await page.goto(B + p + "#clients").catch(() => {});
		const shares = /Jane Rivera/.test(await text(page));
		ed[p] = { status: rr.status(), edition, ok: edition === want, emails, shares };
	}
	note(10, Object.values(ed).every((x) => x.status === 200 && x.ok) && ed["/app/follow-ups"].shares && ed["/app/onboarding"].shares, ed);

	// ---------- 11 / 12 / 13 pages ----------
	const pages = ["/", "/store", "/blog/client-follow-up-system-that-runs-itself/", "/app", "/pt/", "/pt/store", "/fr/", "/fr/store", "/de/", "/de/store", "/blog/", "/demo", "/for/coaches", "/for/designers", "/for/virtual-assistants", "/for/consultants", "/videos/", "/tools/", "/tools/client-onboarding", "/tools/follow-up-writer", "/tools/weekly-reset", "/invoice-checklist", "/deposit-calculator", "/review-request-email"];
	const out = {};
	for (const w of [375, 1280]) {
		const c = await br.newContext({ viewport: { width: w, height: 900 } });
		if (w === 375) await c.addCookies([]);
		const p = await c.newPage();
		const pe = [];
		p.on("pageerror", (e) => pe.push(e.message));
		// the /app page needs the system key cookie
		await p.goto(B + "/app?key=" + SYS_KEY);
		for (const u of pages) {
			const rr = await p.goto(B + u);
			await p.waitForTimeout(150);
			const a = await audit(p);
			a.status = rr.status();
			a.focus = await focusRing(p);
			out[`${w} ${u}`] = a;
		}
		out[`${w} errors`] = pe;
		await c.close();
	}
	const rows = Object.entries(out).filter(([k]) => !k.endsWith("errors"));
	const at = (w) => rows.filter(([k]) => k.startsWith(w + " "));
	const scroll = (w) => at(w).filter(([, a]) => a.sw > a.cw).map(([k]) => k);
	const smalls = (w) => at(w).filter(([, a]) => a.nSmall).map(([k, a]) => `${k}: ${a.small.join("|")}`);
	note(11, !scroll(375).length && !smalls(375).length && at(375).every(([, a]) => a.status === 200), { pages: at(375).length, sideways: scroll(375), small: smalls(375) });
	note(12, !scroll(1280).length && !out["1280 errors"].length && !out["375 errors"].length, { pages: at(1280).length, sideways: scroll(1280), jsErrors: [...out["375 errors"], ...out["1280 errors"]].slice(0, 3) });
	const a11y = rows.filter(([, a]) => a.h1 !== 1 || a.skip.length || a.noAlt.length || a.nLow || !a.focus.ring).map(([k, a]) => ({ k, h1: a.h1, skip: a.skip, noAlt: a.noAlt, low: a.low, ring: a.focus.ring }));
	note(13, a11y.length === 0, a11y.length ? a11y : "one H1, no heading skips, no missing alt, no low contrast, focus ring on first Tab stop, on every page at both widths");

	// ---------- 14 speed ----------
	const speed = {};
	for (const u of ["/", "/store"]) {
		const c = await br.newContext();
		const p = await c.newPage();
		let bytes = 0;
		let n = 0;
		p.on("response", async (res) => {
			n++;
			try {
				bytes += (await res.body()).length;
			} catch {}
		});
		await p.goto(B + u, { waitUntil: "load" });
		await p.waitForTimeout(300);
		const cdp = await c.newCDPSession(p);
		await cdp.send("Network.enable");
		await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
		const t0 = Date.now();
		await p.goto(B + u, { waitUntil: "domcontentloaded" });
		speed[u] = { kb: Math.round(bytes / 1024), requests: n, slowDclMs: Date.now() - t0 };
		await c.close();
	}
	note(14, Object.values(speed).every((s) => s.kb < 300 && s.slowDclMs < 4000), speed);

	// ---------- 15 links + 16 buy routes ----------
	const req = await br.newContext();
	const rp = await req.newPage();
	const sitemap = await (await rp.request.get(B + "/sitemap-0.xml")).text();
	const posts = [...sitemap.matchAll(/<loc>[^<]*?(\/blog\/[^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u !== "/blog/");
	const seen = new Map();
	const noCta = [];
	for (const u of ["/", "/store", "/blog/", ...posts]) {
		await rp.goto(B + u);
		const hrefs = await rp.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
		for (const h of hrefs) if (h.startsWith("/") && !h.startsWith("//")) seen.set(h.split("#")[0], u);
		if (u.startsWith("/blog/") && u !== "/blog/") {
			const ok = await rp.evaluate(() => {
				const art = document.querySelector("article") || document.querySelector("main");
				const links = [...art.querySelectorAll("a[href]")].map((a) => a.href);
				return links.slice(-6).some((h) => /buy\.stripe\.com|\/buy\/|\/store/.test(h));
			});
			if (!ok) noCta.push(u);
		}
	}
	const broken = [];
	for (const [h, from] of seen) {
		if (!h) continue;
		const res2 = await rp.request.get(B + h, { maxRedirects: 0 }).catch(() => null);
		const st = res2 ? res2.status() : 0;
		if (st >= 400 || st === 0) broken.push(`${h} ${st} (from ${from})`);
	}
	const brokenReal = broken.filter((b) => !b.startsWith("/kids"));
	note(15, brokenReal.length === 0 && noCta.length === 0, { internalLinks: seen.size, posts: posts.length, broken, postsWithoutCta: noCta });
	const buy = {};
	for (const id of ["buzzyfly-digital-system", "weekly-reset-checklist", "follow-up-email-templates", "client-onboarding-kit"]) {
		const res3 = await rp.request.get(B + "/buy/" + id, { maxRedirects: 0 });
		buy[id] = `${res3.status()} ${(res3.headers().location || "").replace("https://buy.stripe.com/", "")}`;
	}
	R.buyRoutes = buy;
	console.log("16 buy routes", JSON.stringify(buy));

	// ---------- 17 thank-you ----------
	const ty = {};
	for (const [k, q] of [["missing", ""], ["garbage", "?s=nope"], ["unpaid", "?s=cs_test_unpaidTESTRUN"], ["unpaid-after-retries", "?s=cs_test_unpaidTESTRUN&t=12"], ["paid", "?s=cs_test_paidTESTRUN20261103"]]) {
		const c = await br.newContext();
		const p = await c.newPage();
		await p.goto(B + "/thank-you" + q);
		ty[k] = (await p.textContent("h1")).trim();
		if (k === "paid") ty.paidOpensApp = (await p.goto(B + "/app")).status();
		await c.close();
	}
	note(17, ty.paid === "Your app is ready." && ty.paidOpensApp === 200 && ty.missing === "Already bought a Buzzyfly app?" && ty.unpaid === "Checking your payment…" && ty["unpaid-after-retries"] === "We can't confirm this payment yet.", ty);

	// ---------- 20 search ----------
	const all = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]);
	const titles = new Map();
	const descs = new Map();
	const seo = [];
	let ld = 0;
	for (const u of all) {
		const res4 = await rp.request.get(B + u, { maxRedirects: 0 });
		if (res4.status() !== 200) {
			seo.push(`${u} status ${res4.status()} (sitemap URL should be a 200 page)`);
			continue;
		}
		const h = await res4.text();
		const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
		const d = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
		const h1 = (h.match(/<h1[\s>]/g) || []).length;
		if (/application\/ld\+json/.test(h)) ld++;
		if (!t || !d || h1 !== 1) seo.push(`${u} t:${!!t} d:${!!d} h1:${h1}`);
		if (t) titles.set(t, (titles.get(t) || []).concat(u));
		if (d) descs.set(d, (descs.get(d) || []).concat(u));
	}
	const dupT = [...titles].filter(([, v]) => v.length > 1).map(([, v]) => v);
	const dupD = [...descs].filter(([, v]) => v.length > 1).map(([, v]) => v);
	note(20, !seo.length && !dupT.length && !dupD.length, { pages: all.length, jsonLd: ld, problems: seo.slice(0, 5), dupTitles: dupT, dupDescriptions: dupD });

	R.appErrors = errs;
	console.log("app JS errors", JSON.stringify(errs));
	fs.writeFileSync(path.join(os.tmpdir(), "test-team-results.json"), JSON.stringify({ R, out }, null, 1));
	await br.close();
})().catch((e) => {
	console.error(e);
	process.exit(1);
});
