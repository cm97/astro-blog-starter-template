# Product test record

Proof the product works as the listing says. Rerun this before any ad or big
push, and after any change to `/app`. Add the newest run at the top.

## 2026-12-17, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 17 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 17 pages, including the bigger store buttons (4d1f447, 47d3189). The store's refund lines match rule 4 exactly; the commit message said "if not delivered", but the page doesn't. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 17 pages at both widths. |
| 14 | Speed | PASS | `/` is 93 KB over 20 requests and `/store` 121 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 197 internal links from `/`, `/store`, `/blog/` and 136 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×233, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 6 commits went straight to main. `client-says-send-invoice-after-finish-exact-reply` said the app has a "deposit email" (it has a "Confirm the deposit is paid" onboarding step but no deposit email) and had a heading promising "the sequence that still runs"; both fixed. `scope-creep-exact-reply-it-will-only-take-five-minutes` promised "without losing the client"; now describes the reply. `templates-people-ask-for-after-a-client-ghosts` said the app "keeps the dates" next to a 3/6/12 sequence; it now says the app's days are 3, 7 and 14. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy is green. No "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no invented view counts, no `coachmanager@` in rendered HTML, and one refund wording. |
| 20 | Search check | PASS | 171 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 146. |

## 2026-12-16, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 17 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 17 pages, including the header change (#483) that points the site-wide button at the free demo. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 17 pages at both widths. |
| 14 | Speed | PASS | `/` is 137 KB over 19 requests and `/store` 126 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 195 internal links from `/`, `/store`, `/blog/` and 134 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×224, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 4 posts were pushed straight to main (6f64e65, e030cb0, e6987a0, 44113d0). Two new day-3 posts had descriptions that promised results: "so you get a clear yes, no" (`proposal-quiet-day-3-exact-nudge`) and "stops the silent close from dying" (`exact-day-3-quiet-proposal-nudge`). Both now describe the email. The app claims in all 4 match (day-3/7/14, scope and change-order replies). |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy is green. No "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no invented view counts, no `coachmanager@` in rendered HTML, and one refund wording. |
| 20 | Search check | PASS | 169 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 144. Note: two new posts both target the day-3 quiet-proposal nudge (`proposal-quiet-day-3-exact-nudge`, `exact-day-3-quiet-proposal-nudge`) and may compete in search. |

## 2026-12-15, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 17 pages, now including the new German homepage `/de/` (#474): `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 17 pages. `/de/` has `lang=de`, the allowed $49 link and the full refund rule in German. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 17 pages at both widths. |
| 14 | Speed | PASS | `/` is 92 KB over 19 requests and `/store` 96 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 193 internal links from `/`, `/store`, `/blog/` and 132 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×218, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS | 2 commits went straight to main (9de1250, d24bc62). Both expand existing posts without new app claims. The 12-12 description fix on the Thursday close post survived, and both posts use the full refund wording. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy is green. No "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no invented view counts, no `coachmanager@` in rendered HTML, and one refund wording. |
| 20 | Search check | PASS | 167 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 142. |

## 2026-12-14, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Lock | PASS | `/app` with no key or a bad key: 402. The system key opens `/app`. A $15 key opens only `/app/reset`, and the other three stay at 402. (The first attempt showed 402 everywhere because 3 local migrations hit a setup glitch and the test keys never went in. On a clean re-run every migration applied and the lock behaved correctly.) |
| 2 | Today list | PASS | Proposal 5 days ago: "First proposal follow-up". Invoice due 9 days ago: overdue. New client today: "Send the welcome email" and "Send the intake questions" only. |
| 3 | Email writer | PASS | All 21 emails fill in name, project and sign-off, with no raw `{placeholders}`. |
| 4 | Copy / open in email app | PASS | The clipboard and the `mailto:` link carry the same filled subject and body. |
| 5 | Mark sent | PASS | The item clears from Today. The client page shows "Second proposal follow-up" next. |
| 6 | Weekly reset counts | PASS | 1 open invoice ($800), 1 follow-up due, 2 onboarding steps, matching the test clients. |
| 7 | Scope and proposal replies | PASS | All 6 open and fill. |
| 8 | Pricing maths | PASS | App: $72/h, $1,300 and $750, then $94, $1,700 and $950 at 80k. `/hourly-rate-calculator` gives $72, then $94. |
| 9 | Data, backup, restore | PASS | Clients survive reload. The backup has 3 clients and the sign-off. Restore works. |
| 10 | Smaller apps | PASS | The system key opens all 3 (200) with the right edition. Follow-Ups (9 emails) and Onboarding (6) share the clients. Reset has no emails. |
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 16 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/store`, `/blog/`, `/demo`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 16 pages. `/de/store` has `lang=de`, the allowed $49 link and the full refund rule in German. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 16 pages at both widths. |
| 14 | Speed | PASS | `/` is 110 KB over 20 requests and `/store` 126 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 190 internal links from `/`, `/store`, `/blog/` and 131 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×216, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS | 3 posts were pushed straight to main (1566f27, 8b48b50, 3091347). All match the app (day-3/7/14 proposal follow-ups and invoice reminders on Today, 10-step onboarding, 20-minute reset, "you still send each email yourself") and use the full refund wording. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy is green. No "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no invented view counts, no `coachmanager@` in rendered HTML, and one refund wording. |
| 20 | Search check | PASS | 165 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 141. |

## 2026-12-13, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 16 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/store`, `/blog/`, `/demo`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 16 pages. `/de/store` has `lang=de`, the allowed $49 link and the full refund rule in German. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 16 pages at both widths. |
| 14 | Speed | PASS | `/` is 134 KB over 20 requests and `/store` 143 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 189 internal links from `/`, `/store`, `/blog/` and 130 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×214, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS | 1 post was pushed straight to main (3ab821b, `exact-morning-list-quiet-proposals-late-invoices`). It matches the app: quiet proposals and late invoices show on Today with the email filled in, next to the 10-step onboarding plan and the 20-minute reset. It uses the full refund wording. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy is green. No "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no invented view counts, no `coachmanager@` in rendered HTML, and one refund wording. |
| 20 | Search check | PASS | 164 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 140. |

## 2026-12-12, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 16 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/store`, `/blog/`, `/demo`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 16 pages. `/de/store` has `lang=de`, the allowed $49 link and the full refund rule in German. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 16 pages at both widths. |
| 14 | Speed | PASS | `/` is 115 KB over 21 requests and `/store` 126 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 188 internal links from `/`, `/store`, `/blog/` and 129 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×212, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. A payments connector with "PLB-" link IDs is connected, but it isn't Stripe, so it wasn't used. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 4 posts were pushed straight to main (7284234, 70b7319, 3f0ecd9, 7b61d5c). `exact-15-minute-thursday-pipeline-close` had a description promising it "recovers quiet proposals and unpaid deposits", and `scope-creep-already-started-exact-reply` had a title promising "the exact reply that stops the free work". Both now describe without promising. The 12-10 fix in `exact-follow-up-system-that-survives-slammed-week` survived its expansion. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy is green. No "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no invented view counts, no `coachmanager@` in rendered HTML, and one refund wording. |
| 20 | Search check | PASS | 163 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 139. |

## 2026-12-11, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 16 pages (adds the new German store `/de/store`, #444): `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/store`, `/blog/`, `/demo`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 16 pages. `/de/store` has `lang=de`, the allowed $49 link and the full refund rule in German. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 16 pages at both widths. |
| 14 | Speed | PASS | `/` is 112 KB over 20 requests and `/store` 152 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 186 internal links from `/`, `/store`, `/blog/` and 127 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×208, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 8 commits went straight to main. Outcome promises came out of 4 posts: "the cadence still runs" (`client-ghosted-after-proposal`), "the same sequence still runs" (`onboarding-checklist-20-minutes-from-phone`), "the system keeps the follow-ups happening" and "keeps the rest of the week alive" (`slammed-week-15-minute-follow-up-scan`), and "keeps the onboarding happening" (`stop-rebuilding-onboarding-20-minute-system`). Each now says the app shows what is due and you send it yourself. |
| 19 | Rules check | PASS | ec8b454 added the $97 bundle to the day-10 close post and failed the build until 369f1aa removed it; main is green again. `check-live-rules` passes now. No "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no invented view counts, no `coachmanager@` in rendered HTML, and one refund wording. |
| 20 | Search check | PASS | 161 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 137. |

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
