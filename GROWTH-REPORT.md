# GROWTH-REPORT.md

## Phase 1 — Audit (public pages)

**Checked:** homepage (`/`), `/store`, `/about`, `/blog`, `/tools`, free tools (`/tools/client-onboarding`, `/tools/follow-up-writer`, `/tools/weekly-reset`), kids section references, buy flows, sitemap-index.xml, robots.txt.

**Strengths:**
- BaseHead.astro sets unique title, meta description, canonical, Open Graph (title, description, image, site_name), Twitter cards on every page that uses it.
- Homepage and store titles are specific: "Buzzyfly: Client Follow-Up and Onboarding App" and "Store: Client Follow-Up and Onboarding App".
- robots.txt correctly disallows /admin, /app/, /api/, thank-you, success, unsubscribe and points to sitemap-index.xml.
- Sitemap-index.xml exists and sitemap-0.xml lists homepage, store, about, blog index, and the full set of published posts plus tools and localized pages.
- ProductCallout and featuredProduct* frontmatter fields are present on the majority of conversion posts so the buy box renders.
- Internal links from posts to /store and the $49 Stripe link appear consistently.
- Alt text is present on the store dashboard image.

**Flags (minor):**
- Some older posts use the placeholder heroImage (`/blog-placeholder-*.jpg`). Social fallback in BaseHead already swaps those for the branded OG image — no action needed for ranking.
- Kids section and free tools are thin on unique meta; they are secondary. No duplicates of primary title/description pairs found.
- No tracking pixels or paid ad scripts observed (compliant).
- Canonicals are correctly generated via BaseHead.

No critical missing tags or duplicate primary metadata. Sitemap and robots are live and correct. Astro sitemap generation handles new posts automatically on next deploy.

## Phase 2 — Content gaps

Products in monetization.ts:
- Weekly Reset App $15
- Follow-Ups App $19
- Onboarding App $29
- Buzzyfly Digital System $49 (primary)

Buyer search phrases and coverage:
- "client onboarding checklist freelancer" / coach — covered by client-onboarding-checklist-template.md and onboarding-checklist-20-minute-solo-coach.md (strong, long).
- "weekly planning template solo business" — covered by weekly-planning-template-small-business.md (solid 20-minute version).
- "follow-up email templates for coaches" — many exact day-N and scenario posts exist, but no single coach-specific compilation that maps the full discovery-to-deposit sequence in one place. Highest-demand remaining gap for the $19 / $49 products.

Other long-tail exact-reply posts are already dense and on-target. No thin posts required immediate expansion for this pass; the new post fills the clearest remaining high-intent hole.

## Phase 3 — What was written

**New post:** `src/content/blog/follow-up-email-templates-for-coaches.md`

- Unique title and seoTitle targeting "Follow-Up Email Templates for Coaches".
- Meta description under 160 characters.
- ~900 words, pain-first, seven paste-ready emails covering discovery-to-deposit.
- Frontmatter includes featuredProductTitle, featuredProductPrice, featuredProductUrl, featuredProductDescription so ProductCallout renders at the end.
- Points at the $49 Digital System (primary) with the Today screen + sequence language.
- No fake stats, no income promises, no testimonials.

No changes required to robots.txt or sitemap (auto-generated). No tracking added. Astro stack and mobile-first preserved.

## Phase 4 — Prioritized next publishes

1. **Expand one existing exact-reply post with internal links** to the new coaches compilation (e.g. day-3 proposal post → this one). Low effort, strengthens cluster.
2. **Coach-specific weekly reset variant** — short post targeting "weekly planning template for coaches" that ends on the $15 Weekly Reset App or $49 system. Existing general post is good; coach angle is still open.
3. **Onboarding for coaches vs freelancers** — one comparison post that funnels both to the $29 Onboarding App / $49 system. Existing posts are strong; a narrow "for coaches" title would capture the remaining phrase.
4. **Free tool to product bridge** — add one sentence + ProductCallout to `/tools/follow-up-writer` if it is still light. Confirm on next audit.
5. **Distribution** — paste the seven emails as standalone X / email snippets pointing back to the post and the $49 link.

Primary product for the next three posts remains the $49 Digital System. One $49 sale every five days clears the $10/day target.

Live after merge + Cloudflare Worker deploy: https://buzzyfly.com/blog/follow-up-email-templates-for-coaches/
