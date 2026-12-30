# Product test record

Proof the product works as the listing says. Rerun this before any ad or big
push, and after any change to `/app`. Add the newest run at the top.

## 2026-12-30, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector is still not signed in, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 22 pages, now including the new free tool `/deposit-calculator` (#579): `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/for/coaches`, `/for/designers`, `/for/virtual-assistants`, `/videos/`, `/tools/`, `/invoice-checklist`, `/deposit-calculator` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 22 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 22 pages at both widths. |
| 14 | Speed | PASS | `/` is 71 KB over 19 requests and `/store` 147 KB over 21. DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 220 internal links from `/`, `/store`, `/blog/` and 159 posts: 0 broken (`/kids` gives 503 locally only; live it is 200). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×281, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 5 posts were pushed straight to main (7aa1069, 3b73038, a2ecb7d, b49cc77, 3d5bc4f). `exact-first-workday-january-open-cash-restart` promised "cash moves before the week fills". Fixed. The others' app claims (days 3, 7 and 14, Today, 10-step plan, 20-minute reset) match the app. The new homepage trust row (#577) uses the rule 4 footer short form. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy (3d5bc4f) is green. Direct push a2ecb7d added the $97 bundle link again and failed its deploy, and the same author removed it in b49cc77. `test:jobs` 4/4, `test:webhook` 11/11, `check:secrets` clean, no `coachmanager@` in rendered HTML. |
| 20 | Search check | PASS | 199 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 169. |

## 2026-12-29, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector is still not signed in, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 21 pages, now including the new `/for/virtual-assistants` page (#571): `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/for/coaches`, `/for/designers`, `/for/virtual-assistants`, `/videos/`, `/tools/`, `/invoice-checklist` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 21 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 21 pages at both widths. |
| 14 | Speed | PASS | `/` is 134 KB over 20 requests and `/store` 119 KB over 21. DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 218 internal links from `/`, `/store`, `/blog/` and 157 posts: 0 broken (`/kids` gives 503 locally only; live it is 200). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×277, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS | 2 posts were pushed straight to main (7a51678, 49a2019). Their app claims (days 3, 7 and 14, 10-step onboarding plan, 20-minute reset) match the app, and the day-8 email is offered as the buyer's own. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy (49a2019) is green. `test:jobs` 4/4, `test:webhook` 11/11, `check:secrets` clean, no `coachmanager@` in rendered HTML. |
| 20 | Search check | PASS | 196 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 167. |

## 2026-12-28, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector is still not signed in, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 20 pages, now including the new free tool `/invoice-checklist` (#550): `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/for/coaches`, `/for/designers`, `/videos/`, `/tools/`, `/invoice-checklist` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 20 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 20 pages at both widths. |
| 14 | Speed | PASS | `/` is 113 KB over 20 requests and `/store` 127 KB over 21. DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 217 internal links from `/`, `/store`, `/blog/` and 156 posts: 0 broken (`/kids` gives 503 locally only; live it is 200). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (fixed) | Direct push 93badc5 made the banned $97 bundle (`bJeeVf…`) a post's product card and main CTA. Restored the $49 card and CTA. `src/` now has only the 4 links rule 5 allows (`bJebJ3…` ×275, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS | 2 posts were pushed straight to main (80a98c1, 93badc5). Apart from the bundle, their app claims (days 3, 7 and 14, invoice reminders, 10-step plan, 20-minute reset) match the app. |
| 19 | Rules check | FAIL (fixed) | `check-live-rules` failed on main in 6 places from 93badc5, so its deploy failed. Fixed here, and the rules check passes. `test:jobs` 4/4, `test:webhook` 11/11, `check:secrets` clean, no `coachmanager@` in rendered HTML. |
| 20 | Search check | PASS | 194 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 166. |

## 2026-12-27, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector is still not signed in, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 20 pages, now including the new free tool `/invoice-checklist` (#550): `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/for/coaches`, `/for/designers`, `/videos/`, `/tools/`, `/invoice-checklist` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 20 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 20 pages at both widths. |
| 14 | Speed | PASS | `/` is 137 KB over 19 requests and `/store` 127 KB over 21. DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 216 internal links from `/`, `/store`, `/blog/` and 155 posts: 0 broken (`/kids` gives 503 locally only; live it is 200). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×273, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 1 post was pushed straight to main (fc16b03). Its product card listed a "day-10 close" in the app (the app's proposal follow-ups are days 3, 7 and 14). An older post, `client-follow-up-after-no-response-day-7-exact-nudge`, had the same card. Both fixed. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy (ace4bc7) is green. `test:jobs` 4/4, `test:webhook` 11/11, `check:secrets` clean, no `coachmanager@` in rendered HTML. |
| 20 | Search check | PASS | 193 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 165. |

## 2026-12-26, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector is still not signed in, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 20 pages, now including the new free tool `/invoice-checklist` (#550): `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/for/coaches`, `/for/designers`, `/videos/`, `/tools/`, `/invoice-checklist` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 20 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 20 pages at both widths. |
| 14 | Speed | PASS | `/` is 112 KB over 21 requests and `/store` 120 KB over 21. DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 215 internal links from `/`, `/store`, `/blog/` and 154 posts: 0 broken (`/kids` gives 503 locally only; live it is 200). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×271, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 1 post was pushed straight to main (3d6560f). `exact-3-email-sequence-quiet-proposals` promised the emails move a silent proposal "to yes". Now they ask for a yes or a no. Its app claims (days 3, 7 and 14, Today, built-in emails) match the app. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy (7d0c6f1) is green. `test:jobs` 4/4, `test:webhook` 11/11, `check:secrets` clean, no `coachmanager@` in rendered HTML. |
| 20 | Search check | PASS | 192 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 164. |

## 2026-12-25, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector is still not signed in, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 19 pages, now including the new designers page `/for/designers` (#541): `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/for/coaches`, `/for/designers`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 19 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 19 pages at both widths. |
| 14 | Speed | PASS | `/` is 111 KB over 20 requests and `/store` 128 KB over 21. DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 212 internal links from `/`, `/store`, `/blog/` and 151 posts: 0 broken (`/kids` gives 503 locally only; live it is 200). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×265, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 4 posts were pushed straight to main (e147180, a09508f, 1d5e823, c52c6bb). `exact-reply-client-says-decide-after-holidays` promised a reply that "forces a January date" so "the proposal does not die". Now it asks for a date or a clear no. `stop-rebuilding-onboarding-20-minute-system` said the weekly reset runs the onboarding sequence. Now it names the 10-step onboarding plan. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last finished deploy (c52c6bb) is green. `test:jobs` 4/4, `test:webhook` 11/11, `check:secrets` clean, no `coachmanager@` in rendered HTML. |
| 20 | Search check | PASS | 188 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 161. |

## 2026-12-24, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The Stripe connector is still not signed in, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on the same 18 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/de/`, `/de/store`, `/blog/`, `/demo`, `/for/coaches`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 18 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast and a focus ring on the first Tab stop, on all 18 pages at both widths. |
| 14 | Speed | PASS | `/` is 114 KB over 20 requests and `/store` 141 KB over 21. DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 209 internal links from `/`, `/store`, `/blog/` and 148 posts: 0 broken (`/kids` gives 503 locally only; live it is 200). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×261, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`). Each `/buy/<id>` gives a 302 to its own link. The Stripe connector is still not signed in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 7 direct pushes since 12-23. Direct push ec7be62 put "30-day refund if the files are not delivered" on the homepage, but main had already restored the rule 4 wording. `templates-people-ask-for-after-a-client-ghosts` said its day-3/6/12 emails live in the app (the app's are days 3, 7 and 14). `client-says-let-me-think-about-it-exact-reply` and `client-needs-to-check-with-partner-exact-reply` said "the same reply" is in the app and used the short footer refund line in the body. `exact-reply-scope-creep-mid-project` put scope replies on Today. All fixed. |
| 19 | Rules check | PASS | `check-live-rules` passes, and main's last deploy (458c897) is green. `test:jobs` 4/4, `test:webhook` 11/11, `check:secrets` clean, no `coachmanager@` in rendered HTML. |
| 20 | Search check | PASS | 184 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 158. |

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
