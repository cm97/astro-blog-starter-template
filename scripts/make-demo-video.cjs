// Records the 9:16 demo video (1080x1920, silent, H.264) from the real /demo page.
// Needs the built site served locally: `npm run build`, then serve dist/ on DEMO_URL
// (default http://localhost:8765/demo/), then: node scripts/make-demo-video.cjs
// Writes public/social/video/buzzyfly-demo.mp4. Every screen is the real app with sample clients.
// Other scenes: `node scripts/make-demo-video.cjs invoice`, `... scope`, `... discount`, `... retainer`, `... checkin`, `... kickoff`, `... proposal-send` write buzzyfly-demo-<scene>.mp4.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = path.join(__dirname, '..');
const URL = process.env.DEMO_URL || 'http://localhost:8765/demo/';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'demo-video-'));
const outDir = path.join(root, 'public/social/video');
fs.mkdirSync(outDir, { recursive: true });
const font = (f) => fs.readFileSync(path.join(root, 'public/fonts', f)).toString('base64');
const logo = fs.readFileSync(path.join(root, 'public/buzzyfly-logo.svg'), 'utf8');

const card = (title, sub) => `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(data:font/woff;base64,${font('atkinson-regular.woff')})}
@font-face{font-family:A;font-weight:700;src:url(data:font/woff;base64,${font('atkinson-bold.woff')})}
*{margin:0;box-sizing:border-box}body{width:405px;height:720px;font-family:A,sans-serif;color:#fff;
background:linear-gradient(160deg,#2337ff,#000d8a);padding:44px 32px;display:flex;flex-direction:column;justify-content:center;gap:22px}
svg{width:64px;height:64px}h1{font-size:38px;line-height:1.1}p{font-size:21px;line-height:1.4;color:#dfe4ff}
</style></head><body>${logo}<h1>${title}</h1><p>${sub}</p></body></html>`;

const caption = async (page, text) => page.evaluate((t) => {
	let el = document.getElementById('vid-cap');
	if (!el) {
		el = document.createElement('div'); el.id = 'vid-cap';
		el.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99;background:#2337ff;color:#fff;font:700 22px/1.25 system-ui,sans-serif;padding:16px 20px;min-height:84px;display:flex;align-items:center';
		document.body.appendChild(el);
	}
	el.textContent = t;
}, text);

(async () => {
	const browser = await chromium.launch();
	const page = await browser.newPage({ viewport: { width: 405, height: 720 }, deviceScaleFactor: 8 / 3, colorScheme: 'light' });
	const frames = [];
	const shot = async (secs) => { const f = path.join(tmp, `f${frames.length}.png`); await page.screenshot({ path: f }); frames.push([f, secs]); };

	const hide = () => page.addStyleTag({ content: '.demo-bar{display:none!important}.wrap{padding-top:36px!important}' });
	const scrollToCard = (text) => page.evaluate((t) => { const c = [...document.querySelectorAll('.card')].find((x) => x.textContent.includes(t)); if (c) window.scrollTo(0, c.getBoundingClientRect().top + window.scrollY - 100); }, text);
	const scrollToButton = (label) => page.evaluate((l) => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === l); b && b.scrollIntoView({ block: 'center' }); }, label);
	const endCard = async () => { await page.setContent(card('Buzzyfly Digital System', 'Follow-ups, late invoices, onboarding and scope replies. $49 once. No subscription.<br><br><b>Try the free demo: buzzyfly.com/demo</b>')); await page.evaluate(() => document.fonts.ready); await shot(4); };
	const scene = process.argv[2] || 'proposal';

	if (scene === 'invoice') {
		await page.setContent(card('Invoice a week late?', "Don't write the reminder from scratch. Real app, sample clients."));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL); await page.waitForTimeout(600); await hide();
		await scrollToCard('Acme Studio'); await page.waitForTimeout(200);
		await caption(page, 'It shows which invoice is overdue, and by how long.'); await shot(4);
		await page.locator('.card', { hasText: 'Acme Studio' }).first().getByText('Write the email').click(); await page.waitForTimeout(400);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'The reminder is written. Name, project and amount filled in.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Copy it. Send it. Mark it sent. The 2-week reminder is next.'); await shot(4);
		await endCard();
	} else if (scene === 'scope') {
		await page.setContent(card('"Can you just add this?"', 'A polite reply that quotes the extra work. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'scope-reply'); await page.waitForTimeout(300);
		await caption(page, 'Pick the client. Pick the scope reply.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Stay helpful. Quote it separately. They choose.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Copy it and send it from your own inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'discount') {
		await page.setContent(card('"Can you do it cheaper?"', 'Keep your price. Offer a smaller scope instead. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'discount-reply'); await page.waitForTimeout(300);
		await caption(page, 'Client asks for a discount? Pick the client and the discount reply.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Same price for the same work. Less work if the budget is tight.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Copy it and send it from your own inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'retainer') {
		await page.setContent(card('Project done. Now what?', 'Offer a monthly retainer instead of starting from zero. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'retainer-offer'); await page.waitForTimeout(300);
		await caption(page, 'Project wrapped? Pick the client and the retainer offer.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Hours a month, booked ahead, at a set price. Already written.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Copy it and send it from your own inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'checkin') {
		await page.setContent(card('Finished the project a month ago?', 'A short check-in keeps the door open. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'done-checkin'); await page.waitForTimeout(300);
		await caption(page, 'A month after you wrap: pick the client and the 30-day check-in.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'How is it working? Know anyone who needs help?'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Copy it and send it from your own inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'kickoff') {
		await page.setContent(card('Kickoff call done?', 'Put what you agreed in writing the same day. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'kickoff-summary'); await page.waitForTimeout(300);
		await caption(page, 'After the kickoff call: pick the client and the kickoff summary.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Goal, in scope, not in scope, first delivery, approvals.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Fill the brackets. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'proposal-send') {
		await page.setContent(card('Sending a proposal?', 'Deliverables, timeline, price and what is not included, in one short email. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'proposal-cover'); await page.waitForTimeout(300);
		await caption(page, 'Pick the client and "Send a proposal".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Price with 50% to start. What is not included. One clear next step.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Fill the brackets. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'revisions') {
		await page.setContent(card('Fourth round of changes?', 'When the included revisions are used up, say so in one short email. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'revision-limit'); await page.waitForTimeout(300);
		await caption(page, 'Revisions used up: pick the client and the revision reply.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'This round at your price, or lock the current version.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Fill the brackets. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'change-order') {
		await page.setContent(card('"Can you also add this?"', 'Before you start the extra work, confirm the change in writing. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'change-order'); await page.waitForTimeout(300);
		await caption(page, 'Agreed to a change? Pick the client and "Confirm a change".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'What is added, the extra price, the new date.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'They reply "approved". Then you start.'); await shot(3.5);
		await endCard();
	} else if (scene === 'lead-recap') {
		await page.setContent(card('Good first call?', 'Send a short recap the next day, before they go quiet. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'lead-recap'); await page.waitForTimeout(300);
		await caption(page, 'Day after the call: pick the lead and the recap.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'What they want, what is in the way, their timeline.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Fill the brackets. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'welcome') {
		await page.setContent(card('New client said yes?', 'Send the welcome email the same day, with what happens next. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'welcome'); await page.waitForTimeout(300);
		await caption(page, 'Day 0: pick the new client and "Welcome a new client".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Intake questions, kickoff call, written summary, start date.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'first-delivery') {
		await page.setContent(card('First draft ready?', 'Ask for feedback as one list, by one date. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'first-delivery'); await page.waitForTimeout(300);
		await caption(page, 'Day 10: pick the client and "First delivery and feedback".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'The link, a feedback date, one list of changes in one reply.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Fill the brackets. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'lead-nudge') {
		await page.setContent(card('Lead went quiet?', 'One short nudge that is easy to answer. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'lead-nudge'); await page.waitForTimeout(300);
		await caption(page, 'Day 6: pick the lead and "Second nudge to a lead".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Still want help, or has it moved down the list? Either answer is fine.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Name and project filled in. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'midweek') {
		await page.setContent(card('Client wondering how it\'s going?', 'Tell them before they ask. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'onboarding-checkin'); await page.waitForTimeout(300);
		await caption(page, 'Day 7: pick the client and "Mid-week check-in".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'What is done, what is next, the date, and one question.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Fill the brackets. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'kickoff-invite') {
		await page.setContent(card('Deposit paid. Now what?', 'Book the kickoff in one email. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'kickoff-invite'); await page.waitForTimeout(300);
		await caption(page, 'Day 1: pick the client and "Book the kickoff call".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Three time options, and what the call will settle.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Add your times. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'intake') {
		await page.setContent(card('New client. Missing details?', 'Ask your intake questions before the kickoff. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'intake'); await page.waitForTimeout(300);
		await caption(page, 'Day 0: pick the client and "Intake questions".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Your questions go in, with the project name filled in.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Edit the questions once below. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'proposal-day7') {
		await page.setContent(card('Proposal quiet for a week?', 'Ask which part does not fit. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#emails'); await page.waitForTimeout(600); await hide();
		await page.selectOption('select[data-action="email-client"]', 'demo-1'); await page.waitForTimeout(200);
		await page.selectOption('select[data-action="email-template"]', 'proposal-2'); await page.waitForTimeout(300);
		await caption(page, 'Day 7: pick the client and "Proposal follow-up, day 7".'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'Scope, price or timing: which part does not fit?'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Name and project filled in. Copy it. Send it from your inbox.'); await shot(3.5);
		await endCard();
	} else if (scene === 'onboarding') {
		await page.setContent(card('New client just paid?', 'Welcome email, intake questions, kickoff. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL); await page.waitForTimeout(600); await hide();
		await scrollToCard('Priya Shah'); await page.waitForTimeout(200);
		await caption(page, 'Day 1: it lists the welcome email and the intake questions.'); await shot(4);
		await page.locator('.card', { hasText: 'Send the welcome email' }).first().getByText('Write the email').click(); await page.waitForTimeout(400);
		await page.evaluate(() => window.scrollTo(0, 120));
		await caption(page, 'The welcome email is written, with their name and project.'); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Copy, send, tick it off. The next steps follow on schedule.'); await shot(4);
		await endCard();
	} else if (scene === 'pricing') {
		await page.setContent(card('Not sure what to charge?', 'Find your hourly floor in 30 seconds. Real app.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#pricing'); await page.waitForTimeout(600); await hide();
		await caption(page, 'Put in what you want to earn, your costs and your hours.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, 240));
		await caption(page, 'It shows the lowest hourly rate that covers it.'); await shot(4);
		await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
		await caption(page, 'Plus a project price and a monthly retainer price.'); await shot(4);
		await endCard();
	} else if (scene === 'reset') {
		await page.setContent(card('Monday morning chaos?', 'A 20-minute reset that tells you what matters this week. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL + '#reset'); await page.waitForTimeout(600); await hide();
		await caption(page, 'Open invoices, follow-ups due, onboarding steps. One screen.'); await shot(4.5);
		await page.evaluate(() => window.scrollTo(0, 320));
		await caption(page, 'Six short steps. Money first, then follow-ups.'); await shot(4);
		await endCard();
	} else {
		await page.setContent(card('Proposal sent. No reply. Now what?', 'Here is how Buzzyfly handles it. Real app, sample clients.'));
		await page.evaluate(() => document.fonts.ready); await shot(3);
		await page.goto(URL); await page.waitForTimeout(600); await hide();
		await caption(page, 'Open the app. It shows who needs a follow-up today.'); await shot(4);
		await page.getByText('Write the email').first().click(); await page.waitForTimeout(400);
		await caption(page, 'The email is already written, with their name and project.');
		await page.evaluate(() => window.scrollTo(0, 120)); await shot(4.5);
		await scrollToButton('Copy email');
		await caption(page, 'Copy it. Send it from your own inbox. Mark it sent.'); await shot(4);
		await page.goto(URL + '#today'); await page.waitForTimeout(500); await hide();
		await scrollToCard('Acme Studio'); await page.waitForTimeout(200);
		await caption(page, 'Invoice a week late? The reminder is ready too.'); await shot(4);
		await endCard();
	}
	await browser.close();

	const list = frames.map(([f, s]) => `file '${f}'\nduration ${s}`).join('\n') + `\nfile '${frames[frames.length - 1][0]}'\n`;
	fs.writeFileSync(path.join(tmp, 'list.txt'), list);
	const out = path.join(outDir, scene === 'proposal' ? 'buzzyfly-demo.mp4' : `buzzyfly-demo-${scene}.mp4`);
	execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'),
		'-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest',
		'-vf', 'scale=1080:1920,fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '26', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', out]);
	console.log(out, (fs.statSync(out).size / 1e6).toFixed(2) + ' MB');
})();
