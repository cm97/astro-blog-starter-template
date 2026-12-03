# Product test record

Proof the product works as the listing says. Rerun this before any ad or big
push, and after any change to `/app`. Add the newest run at the top.

## 2026-12-03, Test team: 20 daily checks

How: the scripts in /tmp were lost when the container was reset, so this run
rebuilt them as `scripts/test-team.cjs` (run it against a local `wrangler dev` with
the two LOCAL test keys: `node scripts/test-team.cjs <system-key> <reset-key>`).
Local D1 with every migration, test keys in the LOCAL `download_tokens` only,
Playwright at 375px and 1280px, an uncommitted config copy without the `ai`
binding. The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Lock | PASS | `/app` with no key or a bad key: 402. The system key opens `/app`. A $15 key opens only `/app/reset`, and the other three stay at 402. |
| 2 | Today list | PASS | Proposal 5 days ago: "First proposal follow-up". Invoice due 9 days ago: overdue. New client today: "Send the welcome email" and "Send the intake questions" only. |
| 3 | Email writer | PASS | All 21 emails fill in name, project and sign-off, with no raw `{placeholders}`. |
| 4 | Copy / open in email app | PASS | The clipboard and the `mailto:` link carry the same filled subject and body. |
| 5 | Mark sent | PASS | The item clears from Today. The client page shows "Second proposal follow-up" next. |
| 6 | Weekly reset counts | PASS | 1 open invoice ($800), 1 follow-up due, 2 onboarding steps, matching the test clients. |
| 7 | Scope and proposal replies | PASS | All 6 open and fill. |
| 8 | Pricing maths | PASS | App: $72/h, $1,300 and $750, then $94, $1,700 and $950 at 80k. `/hourly-rate-calculator` gives $72, then $94. |
| 9 | Data, backup, restore | PASS | Clients survive reload. The backup has 3 clients and the sign-off. Restore works. |
| 10 | Smaller apps | PASS | The system key opens all 3 (200) with the right edition. Follow-Ups (9 emails) and Onboarding (6) share the clients. Reset has no emails. |
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 13 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/store`, `/blog/`, `/demo`, `/tools/` and the 3 free tools. Fixed: two weekly-reset tool checkbox rows were 40px, now 44px. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 13 pages. The bigger $49 buttons from today's direct pushes fit at both widths. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast, and a focus ring on the first Tab stop, on all 13 pages at both widths. |
| 14 | Speed | PASS | `/` is 135 KB over 20 requests and `/store` 141 KB over 21 (this count includes fonts and images). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 165 internal links from `/`, `/store`, `/blog/` and 109 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. The footer Tools link now goes straight to `/tools/`, not through a redirect. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×175, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 8 commits went straight to main. The 4 homepage and store commits only make the $49 buttons bigger. Of the 4 posts, `exact-email-raise-rates-current-clients` implied the app has a rate-raise email, which it doesn't; it now says to save that email as your own. `onboarding-checklist-20-minute-solo-coach` called the post's checklist "the same" as the app's; it now names the app's 10-step plan. `client-quiet-before-holidays-exact-close` dropped a "still gets the next message" promise. The fourth matches the app. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no "zip", no `coachmanager@` in rendered HTML, one refund wording, and the liability section is present. |
| 20 | Search check | PASS (fixed) | 141 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. Fixed: the sitemap listed `/products/` (a 301 to `/store`) and the 3 free tools as `.html` URLs that redirect (307). Their canonical tags pointed at the redirects too. All now use the final URLs. |

## 2026-12-02, Test team: 20 daily checks

How: same as 2026-12-01 (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector refused its saved sign-in again, so
check 16 read `src/`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Lock | PASS | `/app` with no key or a bad key: 402. The system key opens `/app`. A $15 key opens only `/app/reset`, and the other three stay at 402. |
| 2 | Today list | PASS | Proposal 5 days ago: "First proposal follow-up". Invoice due 9 days ago: "a week overdue". New client today: welcome and intake only. |
| 3 | Email writer | PASS | All 21 emails fill in name, project, date and sign-off, with no raw `{placeholders}`. |
| 4 | Copy / open in email app | PASS | The clipboard and the `mailto:` link carry the same filled subject and body. |
| 5 | Mark sent | PASS | The item clears. "Second proposal follow-up" comes up next. |
| 6 | Weekly reset counts | PASS | 1 open invoice ($800), 1 follow-up due, 2 onboarding steps, matching the test clients. |
| 7 | Scope and proposal replies | PASS | All 6 open and fill. |
| 8 | Pricing maths | PASS | App: $72/h, $1,300 and $750, then $94, $1,700 and $950 at 80k. `/hourly-rate-calculator` gives $72, then $94. |
| 9 | Data, backup, restore | PASS | Clients survive reload. The backup has 3 clients and the sign-off. Restore works. |
| 10 | Smaller apps | PASS | The system key opens all 3 (200) with shared clients. Follow-Ups has 9 emails, Onboarding 6, and Reset shows Monday, This week and Log. |
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/store`, `/blog/` and the free tools. The homepage Today screenshot loads (313px wide), and the first $49 link is at the top of the page. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on `/`, `/store`, a post, `/app` and `/fr/store` (`lang=fr`, one H1). |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast found (the footer contrast fix in #368 holds), and focus rings show. |
| 14 | Speed | PASS | `/` is 90 KB over 10 requests and `/store` 39 KB over 11. DOM-ready in about 1.5 s on a simulated slow line. |
| 15 | Links | PASS | 172 internal links from `/`, `/store`, `/blog/` and 105 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×166, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` goes to its own link. The new demo offer (#374) reuses the demo bar's $49 link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 5 posts were pushed straight to main (1d21333, 26dd495, 6a90cbe, e6526f9, f870653). `proposal-that-closes` said its day-3/day-6 notes are "the same set" as the app's; it now gives the app's real days 3, 7 and 14. `client-asks-to-move-kickoff-after-deposit-exact-reply` said the app keeps "the start date locked", which it doesn't do; it now says the date and next steps sit in one plan. `end-of-day-10-minute-scan-unpaid-and-quiet` said "the sends still happen"; it now says the list is waiting and you send each email yourself. The other two match the app. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no "zip", no `coachmanager@` in rendered HTML, one refund wording, and the liability section is present. |
| 20 | Search check | PASS | 108 pages: one title, one description and one H1 each, with no duplicates. JSON-LD on 107 (not on the `/blog/` index). The new post's seoTitle is 53 characters. |

## 2026-12-01, Test team: 20 daily checks

How: same as 2026-11-28. The 11-29 and 11-30 runs reached this session late, so this run covers 11-29 to 12-01 (local D1 with every migration, test keys in the
LOCAL `download_tokens` only, Playwright at 375px and 1280px, an uncommitted
config copy without the `ai` binding). The Stripe connector refused its saved sign-in
again, so check 16 read `src/`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Lock | PASS | `/app` with no key or a bad key: 402. The system key opens `/app`. A $15 key opens only `/app/reset`, and the other three stay at 402. |
| 2 | Today list | PASS | Proposal 5 days ago: "First proposal follow-up". Invoice due 9 days ago: "a week overdue". New client today: welcome and intake only. |
| 3 | Email writer | PASS | All 21 emails fill in name, project, date and sign-off, with no raw `{placeholders}`. |
| 4 | Copy / open in email app | PASS | The clipboard and the `mailto:` link carry the same filled subject and body. |
| 5 | Mark sent | PASS | The item clears. "Second proposal follow-up" comes up next. |
| 6 | Weekly reset counts | PASS | 1 open invoice ($800), 1 follow-up due, 2 onboarding steps, matching the test clients. |
| 7 | Scope and proposal replies | PASS | All 6 open and fill. |
| 8 | Pricing maths | PASS | App: $72/h, $1,300 and $750, then $94, $1,700 and $950 at 80k. `/hourly-rate-calculator` gives $72, then $94. |
| 9 | Data, backup, restore | PASS | Clients survive reload. The backup has 3 clients and the sign-off. Restore works. |
| 10 | Smaller apps | PASS | The system key opens all 3 (200) with shared clients. Follow-Ups has 9 emails, Onboarding 6, and Reset shows Monday, This week and Log. |
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/store`, `/blog/` and the free tools (#363). The homepage Today screenshot loads (313px wide), and the first $49 link is at the top of the page. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on `/`, `/store`, a post, `/app` and `/fr/store` (`lang=fr`, one H1). |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast found (the footer contrast fix in #368 holds), and focus rings show. |
| 14 | Speed | PASS | `/` is 90 KB over 10 requests and `/store` 39 KB over 11. DOM-ready in about 1.5 s on a simulated slow line. |
| 15 | Links | PASS | 171 internal links from `/`, `/store`, `/blog/` and 104 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` and `public/` have only the 4 links rule 5 allows (`bJebJ3…` ×167, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` goes to its own link. The Stripe connector refused its sign-in, so the 0i fix (#348) was not re-checked. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 4 posts were pushed straight to main (fa4f7c5, f56d40b, b8456b5, 6715ba1). `how-to-say-no-to-a-client-politely` listed an "after-hours boundary" reply inside the app, which doesn't exist; it now says to save that line as your own email. `who-owes-you-money-today-5-minute-scan` said the app "is this 5-minute scan"; it now says the Today screen shows each overdue invoice with the 1-day, 1-week and 2-week reminder filled in. The other two match the app. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no "zip", no `coachmanager@` in rendered HTML, one refund wording, and the liability section is present. |
| 20 | Search check | PASS | 107 pages: one title, one description and one H1 each, with no duplicates. JSON-LD on 106 (not on the `/blog/` index). |

## 2026-11-28, Test team: 20 daily checks

How: same as 2026-11-27 (local D1 with every migration, test keys in the
LOCAL `download_tokens` only, Playwright at 375px and 1280px, an uncommitted
config copy without the `ai` binding). The Stripe connector refused its saved sign-in
again, so check 16 read `src/`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Lock | PASS | `/app` with no key or a bad key: 402. The system key opens `/app`. A $15 key opens only `/app/reset`, and the other three stay at 402. |
| 2 | Today list | PASS | Proposal 5 days ago: "First proposal follow-up". Invoice due 9 days ago: "a week overdue". New client today: welcome and intake only. |
| 3 | Email writer | PASS | All 21 emails fill in name, project, date and sign-off, with no raw `{placeholders}`. |
| 4 | Copy / open in email app | PASS | The clipboard and the `mailto:` link carry the same filled subject and body. |
| 5 | Mark sent | PASS | The item clears. "Second proposal follow-up" comes up next. |
| 6 | Weekly reset counts | PASS | 1 open invoice ($800), 1 follow-up due, 2 onboarding steps, matching the test clients. |
| 7 | Scope and proposal replies | PASS | All 6 open and fill. |
| 8 | Pricing maths | PASS | App: $72/h, $1,300 and $750, then $94, $1,700 and $950 at 80k. `/hourly-rate-calculator` gives $72, then $94. |
| 9 | Data, backup, restore | PASS | Clients survive reload. The backup has 3 clients and the sign-off. Restore works. |
| 10 | Smaller apps | PASS | The system key opens all 3 (200) with shared clients. Follow-Ups has 9 emails, Onboarding 6, and Reset shows Monday, This week and Log. |
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/store`, `/blog/` and the free tools (#363). The homepage Today screenshot loads (313px wide), and the first $49 link is at the top of the page. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on `/`, `/store`, a post, `/app` and `/fr/store` (`lang=fr`, one H1). |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast found, and focus rings show on `/`, `/store`, a post and `/app`. |
| 14 | Speed | PASS | `/` is 91 KB over 11 requests and `/store` 39 KB over 11. DOM-ready in about 1.5 s on a simulated slow line. |
| 15 | Links | PASS | 169 internal links from `/`, `/store`, `/blog/` and 102 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` and `public/` have only the 4 links rule 5 allows (`bJebJ3…` ×161, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` goes to its own link. The Stripe connector refused its sign-in, so the 0i fix (#348) was not re-checked. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 3 posts were pushed straight to main (c044800, b99f241, b172cd1). The 48-hour nudge post's body was fixed in #364 (days 3, 7 and 14), but its product blurb still promised "the exact proposal nudges"; the app has no 48-hour nudge, and the blurb now gives days 3, 7 and 14. The Today-screen post and the scope-creep expansion match the app. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no "zip", no `coachmanager@` in rendered HTML, one refund wording, and the liability section is present. |
| 20 | Search check | PASS | 105 pages: one title, one description and one H1 each, with no duplicates. JSON-LD on 104 (not on the `/blog/` index). |

## 2026-11-27, Test team: 20 daily checks

How: same as 2026-11-26 (local D1 with every migration, test keys in the
LOCAL `download_tokens` only, Playwright at 375px and 1280px, an uncommitted
config copy without the `ai` binding). The Stripe connector refused its saved sign-in
again, so check 16 read `src/`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Lock | PASS | `/app` with no key or a bad key: 402. The system key opens `/app`. A $15 key opens only `/app/reset`, and the other three stay at 402. |
| 2 | Today list | PASS | Proposal 5 days ago: "First proposal follow-up". Invoice due 9 days ago: "a week overdue". New client today: welcome and intake only. |
| 3 | Email writer | PASS | All 21 emails fill in name, project, date and sign-off, with no raw `{placeholders}`. |
| 4 | Copy / open in email app | PASS | The clipboard and the `mailto:` link carry the same filled subject and body. |
| 5 | Mark sent | PASS | The item clears. "Second proposal follow-up" comes up next. |
| 6 | Weekly reset counts | PASS | 1 open invoice ($800), 1 follow-up due, 2 onboarding steps, matching the test clients. |
| 7 | Scope and proposal replies | PASS | All 6 open and fill. |
| 8 | Pricing maths | PASS | App: $72/h, $1,300 and $750, then $94, $1,700 and $950 at 80k. `/hourly-rate-calculator` gives $72, then $94. |
| 9 | Data, backup, restore | PASS | Clients survive reload. The backup has 3 clients and the sign-off. Restore works. |
| 10 | Smaller apps | PASS | The system key opens all 3 (200) with shared clients. Follow-Ups has 9 emails, Onboarding 6, and Reset shows Monday, This week and Log. |
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, the new `/fr/store` (#355) and `/blog/`. The homepage Today screenshot loads (313px wide), and the first $49 link is at the top of the page. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on `/`, `/store`, a post, `/app` and `/fr/store` (`lang=fr`, one H1). |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast found, and focus rings show on `/`, `/store`, a post and `/app`. |
| 14 | Speed | PASS | `/` is 91 KB over 11 requests and `/store` 39 KB over 11. DOM-ready in about 1.5 s on a simulated slow line. |
| 15 | Links | PASS | 167 internal links from `/`, `/store`, `/blog/` and 100 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every link on `/fr/store` resolves. Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` and `public/` have only the 4 links rule 5 allows (`bJebJ3…` ×156, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). `/fr/store` uses the $49 link. Each `/buy/<id>` goes to its own link. The Stripe connector refused its sign-in, so the 0i fix (#348) was not re-checked. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | `20-minute-weekly-reset-for-solo-operators` (edited by direct push 811ca17) said the app is "the same sequence written down". The post has 4 five-minute steps, while the app's reset has 6 different steps; the post now describes the app's 6 steps. The "let me think about it" post (021d785) and the day-3 post (83382cc) match the app (days 3, 7 and 14, saved own emails). `/fr/store` uses the rule-4 refund wording in French. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no "zip", no `coachmanager@` in rendered HTML, one refund wording, and the liability section is present. |
| 20 | Search check | PASS | 103 pages: one title, one description and one H1 each, with no duplicates. JSON-LD on 102 (not on the `/blog/` index). |

## 2026-11-26, Test team: 20 daily checks

How: same as 2026-11-25 (local D1 with every migration, test keys in the
LOCAL `download_tokens` only, Playwright at 375px and 1280px, an uncommitted
config copy without the `ai` binding). The Stripe connector refused its saved sign-in
again, so check 16 read `src/`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Lock | PASS | `/app` with no key or a bad key: 402. The system key opens `/app`. A $15 key opens only `/app/reset`, and the other three stay at 402. |
| 2 | Today list | PASS | Proposal 5 days ago: "First proposal follow-up". Invoice due 9 days ago: "a week overdue". New client today: welcome and intake only. |
| 3 | Email writer | PASS | All 21 emails fill in name, project, date and sign-off, with no raw `{placeholders}`. |
| 4 | Copy / open in email app | PASS | The clipboard and the `mailto:` link carry the same filled subject and body. |
| 5 | Mark sent | PASS | The item clears. "Second proposal follow-up" comes up next. |
| 6 | Weekly reset counts | PASS | 1 open invoice ($800), 1 follow-up due, 2 onboarding steps, matching the test clients. |
| 7 | Scope and proposal replies | PASS | All 6 open and fill. |
| 8 | Pricing maths | PASS | App: $72/h, $1,300 and $750, then $94, $1,700 and $950 at 80k. `/hourly-rate-calculator` gives $72, then $94. |
| 9 | Data, backup, restore | PASS | Clients survive reload. The backup has 3 clients and the sign-off. Restore works. |
| 10 | Smaller apps | PASS | The system key opens all 3 (200) with shared clients. Follow-Ups has 9 emails, Onboarding 6, and Reset shows Monday, This week and Log. |
| 11 | Phone 375px | PASS (fixed) | The new start-page homepage (direct pushes ebc2f13…26fbd8c) had 15 targets under 44px: tabs 41px, search 40px, Store/bookmark links 36px, and the brand link 32px wide. All are now at least 44px, with 0 small targets on `/`, `/store`, a post, `/app`, `/pt/` and `/blog/`. The homepage Today screenshot loads (313px wide), and the first $49 link is at the top of the page. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on `/` (start page), `/store`, a post and `/app`. |
| 13 | Accessibility | PASS (fixed) | Two homepage lines (`.outcome__sub`, `.final-cta__alt`) had 4.33:1 contrast. They now use the start page's muted colour, and 0 low-contrast items are found. One H1, no heading skips, no missing alt text, and focus rings show. The icon-only theme button has an aria-label. |
| 14 | Speed | PASS | `/` is 90 KB over 10 requests after the start-page redesign, and `/store` 39 KB over 11. DOM-ready in about 1.5 s on a simulated slow line. The weather card calls open-meteo.com, and sends your location only after you click "use my location". |
| 15 | Links | PASS | 163 internal links from `/`, `/store`, `/blog/` and 97 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` and `public/` have only the 4 links rule 5 allows (`bJebJ3…` ×150, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). The start-page tiles use `getProduct().buyUrl`. Each `/buy/<id>` goes to its own link. #348 says BACKLOG 0i is done (the $49 description now describes the app). The Stripe connector refused its sign-in, so I couldn't re-check that myself. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | The start page says the Today screen, a 10-step plan for every new client, the 20-minute reset, follow-ups on days 3, 7 and 14, and invoice reminders at 1 day, 1 week and 2 weeks; all match the app. The Apps Pro tiles are labelled "Preview" and go to `/apps-pro`. Fixed: `client-follow-up-after-no-response-day-1-exact-nudge` (direct push c0fe006) said the app has "day-1, day-3 and day-7 nudges". It now says lead follow-ups on days 1 and 6 and proposal follow-ups on days 3, 7 and 14. The retainer post (#345) is accurate. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no "zip", no `coachmanager@` in rendered HTML, one refund wording, and the liability section is present. |
| 20 | Search check | PASS | 100 pages: one title, one description and one H1 each, with no duplicates. JSON-LD on 99 (not on the `/blog/` index). |

## 2026-11-25, Test team: 20 daily checks

How: same as 2026-11-24 (local D1 with every migration, test keys in the
LOCAL `download_tokens` only, Playwright at 375px and 1280px, an uncommitted
config copy without the `ai` binding). The Stripe connector refused its saved sign-in
again, so check 16 read `src/`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Lock | PASS | `/app` with no key or a bad key: 402. The system key opens `/app`. A $15 key opens only `/app/reset`, and the other three stay at 402. This still holds after #340 (paid-only unlock, revoke on refund or dispute). |
| 2 | Today list | PASS | Proposal 5 days ago: "First proposal follow-up". Invoice due 9 days ago: "a week overdue". New client today: welcome and intake only. |
| 3 | Email writer | PASS | All 21 emails fill in name, project, date and sign-off, with no raw `{placeholders}`. |
| 4 | Copy / open in email app | PASS | The clipboard and the `mailto:` link carry the same filled subject and body. |
| 5 | Mark sent | PASS | The item clears. "Second proposal follow-up" comes up next. |
| 6 | Weekly reset counts | PASS | 1 open invoice ($800), 1 follow-up due, 2 onboarding steps, matching the test clients. |
| 7 | Scope and proposal replies | PASS | All 6 open and fill. |
| 8 | Pricing maths | PASS | App: $72/h, $1,300 and $750, then $94, $1,700 and $950 at 80k. `/hourly-rate-calculator` gives $72, then $94. |
| 9 | Data, backup, restore | PASS | Clients survive reload. The backup has 3 clients and the sign-off. Restore works. |
| 10 | Smaller apps | PASS | The system key opens all 3 (200) with shared clients. Follow-Ups has 9 emails, Onboarding 6, and Reset shows Monday, This week and Log. |
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store` and `/blog/` (Read links, #320). The homepage screenshot loads (302px wide), and the buy button starts at 771px of 812. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors, including `/pt/` and `/pt/store` (`lang=pt-BR`, one H1 each). |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast found, and focus rings show. |
| 14 | Speed | PASS | `/` is 83 KB over 10 requests and `/store` 39 KB over 11. DOM-ready in about 1.5 s on a simulated slow line. |
| 15 | Links | PASS | 156 internal links from `/`, `/store`, `/blog/` and 94 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` and `public/` have only the 4 links rule 5 allows (`bJebJ3…` ×144, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` goes to its own link. The Stripe connector refused its sign-in, so BACKLOG 0i (the checkout still says Excel) was not re-checked. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. New in #340: with a refund row in LOCAL `order_revocations`, the same paid session gets no key ("Checking your payment…"), and the key comes back once the row is removed. `test:webhook` passes 11 of 11. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS | 4 posts were pushed straight to main (aaeead5, c253ba3, 5cd77c7, f242084). The lead-magnet post's "the full sequence lives inside" claim was already fixed in #332. The Friday unpaid-invoice post (invoice reminders, proposal follow-ups, 20-minute reset) matches the app. The other two only add advice for your own notes. |
| 19 | Rules check | PASS | `check-live-rules` passes, and #337 removed the old $97 and zip video files from `public/`. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no "zip", no `coachmanager@` in rendered HTML, one refund wording, and the liability section is present. |
| 20 | Search check | PASS | 97 pages: one title, one description and one H1 each, with no duplicates. JSON-LD on 96 (not on the `/blog/` index). |

## 2026-11-02, SEO Master: $49 Digital System, full buyer walk-through

How: the site ran locally (`wrangler dev`) with every D1 migration applied. I
issued a buyer access key the same way a paid order does (a `download_tokens`
row for `buzzyfly-digital-system`), then drove the app with Playwright at phone
size (375px) and desktop size (1280px).

| Listing claim | Result |
|---|---|
| Locked to buyers | PASS. `/app` with no key returns 402. A valid key redirects to `/app` and unlocks. |
| "Today dashboard: who needs you and what to send" | PASS. A proposal sent 5 days ago shows "Due now: First proposal follow-up". An invoice 9 days old shows "a week overdue". A new client gets 4 onboarding steps with due dates. |
| "Writes the email" | PASS. A day-3 proposal follow-up came back with the client's name, the project, the sent date and the sign-off filled in. One `[start date]` blank is flagged to fill in. 21 built-in emails, plus custom ones. |
| Copy, or open in your email app | PASS. "Copy email" fills the clipboard, and "Open in my email app" builds a correct `mailto:` link with the subject and body. |
| Follow-ups move on | PASS. "Mark as sent" clears the item and schedules the next one (Nov 4). |
| Weekly reset | PASS. A 6-step, 20-minute Monday reset with live counts (open invoices, follow-ups due, onboarding due), plus a priority scorer. |
| Proposal and scope replies | PASS. Templates for discounts, retainers, out-of-scope requests, change confirmations and used-up revisions. |
| Pricing | PASS. The hourly floor and project and retainer prices calculate. |
| Data kept | PASS. Clients and the sign-off survive reload and reopen. Backup downloads as JSON with every client. |
| Smaller apps share data | PASS. The system key opens `/app/follow-ups` and `/app/onboarding` (same clients) and `/app/reset` (all three return 200). |
| Works on phone | PASS. No sideways scroll at 375px or 1280px. No JavaScript errors on any screen. |
| Store page discloses limits | PASS. The FAQ says the client list is saved on the buyer's own device and that there's no account. |

Payment hand-off (live Stripe, read-only check): the store's Payment Link
`bJebJ3…` is active, with `item_id=buzzyfly-digital-system`. After payment it
redirects to `https://buzzyfly.com/thank-you?s={CHECKOUT_SESSION_ID}`, and its
checkout text matches CLAUDE.md rule 4.

Not tested: a real card payment end to end (it would charge real money), the
delivery email, and PayPal.

Found: the live Stripe account has 7 other **active** Payment Links that are
not on the site: a second $49 Digital System link (`eVq8wR…`), the $5 Jobs
membership, "budget-planner", "Shelf Ops Kit" (promises file downloads), a
kids "family pass" subscription with a 7-day trial, and two "Lumen" frame
packs. Anyone who still has one of those URLs can pay. The owner decides which
to turn off.
