# Product test record

Proof the product works as the listing says. Rerun this before any ad or big
push, and after any change to `/app`. Add the newest run at the top.

## 2026-12-09, Test team: 20 daily checks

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 15 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/blog/`, `/demo`, `/videos/`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 15 pages. |
| 13 | Accessibility | PASS (fixed) | `/videos/` (new in the harness) had footer "·" separators in dark grey on its near-black footer (contrast 1.32). #402 lightened the footer links but missed these. They are now #aaa at full opacity. After the fix: one H1, no heading skips, no missing alt, no low contrast and a focus ring, on all 15 pages at both widths. |
| 14 | Speed | PASS | `/` is 137 KB over 19 requests and `/store` 142 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 178 internal links from `/`, `/store`, `/blog/` and 121 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×197, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 4 posts were pushed straight to main (2f39609, 6ada98a, 5a5a7b3, 4d53451). `client-follow-up-after-no-response-day-1-exact-nudge` promised "the follow-up still happens"; it now says you send it yourself. `exact-reply-when-client-asks-for-just-one-more-thing` had a description promising it "stops scope creep without losing the client"; it now just describes the reply. The other two match the app (the "Scope guard" email group is real). |
| 19 | Rules check | PASS | `check-live-rules` passes, including the new no-invented-views guard. No "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no `coachmanager@` in rendered HTML, and one refund wording. `/videos/` still shows durations, not view counts. |
| 20 | Search check | PASS | 154 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 130. |

## 2026-12-08, Test team: 20 daily checks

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 14 pages (`/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/blog/`, `/demo`, `/tools/` and the 3 free tools). `/videos/` and a video page checked separately: no sideways scroll, durations shown, no view counts. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 14 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast, and a focus ring on the first Tab stop, on all 14 pages at both widths. |
| 14 | Speed | PASS | `/` is 111 KB over 20 requests and `/store` 142 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 176 internal links from `/`, `/store`, `/blog/` and 119 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×193, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 9 commits went straight to main. `proposal-quiet-day-7-exact-nudge` claimed a day-5 follow-up the app doesn't have, plus a "still gets a next date" promise; both fixed. The other 4 posts match the app. The videos copy (0253817) promised "your week still works by Thursday" and its refund slide left out "or it isn't as described"; it is restored to the 12-07 version. |
| 19 | Rules check | PASS (fixed) | 0253817 and 3964606 put invented view counts ("9.4K views") and upload times ("5 hours ago") on `/videos/`, broke the CLAUDE.md rule against invented views and dates, deleted the code comment that banned them, and shuffled the video posters. Restored `src/data/videos.ts` and `videos.astro` to the 12-07 version; the channel line now lists all 4 apps with the full refund wording. `check-live-rules` now fails the build on `views: "<number>` or `published: "N days ago`. Otherwise no "instant" claims, no `eVq4gB` or `bJeeVf`, no $97, no `coachmanager@` in rendered HTML. |
| 20 | Search check | PASS | 152 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 128. |

## 2026-12-07, Test team: 20 daily checks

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 14 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/blog/`, `/demo`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 14 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast, and a focus ring on the first Tab stop, on all 14 pages at both widths. |
| 14 | Speed | PASS | `/` is 46 KB over 20 requests and `/store` 130 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 174 internal links from `/`, `/store`, `/blog/` and 117 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×189, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS | 2 posts were pushed straight to main (d0ed342, 9c6f987). Both match the app: the January deposit post says to save the reply as your own email and that you send it yourself, and the Monday reset expansion adds no app claims. Both use the full refund wording. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no `coachmanager@` in rendered HTML, one refund wording. |
| 20 | Search check | PASS | 150 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 126. |

## 2026-12-06, Test team: 20 daily checks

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 14 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/blog/`, `/demo`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 14 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast, and a focus ring on the first Tab stop, on all 14 pages at both widths. |
| 14 | Speed | PASS | `/` is 70 KB over 20 requests and `/store` 85 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 173 internal links from `/`, `/store`, `/blog/` and 116 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×187, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 2 posts were pushed straight to main (2cad6ad, 5a3e89d), after #412 had fixed two earlier ones. `client-says-let-s-pause-exact-reply` matches the app. `quiet-proposal-before-holidays-exact-close` promised "the cadence still runs"; it now says the next email is ready and you send it yourself. Both use the full refund wording. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no `coachmanager@` in rendered HTML, one refund wording. |
| 20 | Search check | PASS | 149 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 125. |

## 2026-12-05, Test team: 20 daily checks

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 14 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/blog/`, `/demo`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 14 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast, and a focus ring on the first Tab stop, on all 14 pages at both widths. |
| 14 | Speed | PASS | `/` is 91 KB over 20 requests and `/store` 130 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 171 internal links from `/`, `/store`, `/blog/` and 114 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post ends on a buy link or `/store`. |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×183, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 6 commits went straight to main. ff661cd added the $97 bundle and the `bJeeVf` link to a post, which failed the deploy; 7ebc871 removed it and main is green again. `client-follow-up-after-no-response-day-4-exact-nudge` claimed a day-4 follow-up in the app, which it doesn't have; it now says to save the nudge as your own email. `monday-client-priority-scan-one-screen` claimed "three priority rows"; it now says who is due and your #1. `proposal-follow-up-day-10-exact-close` lost its "no day-10 email" note in a rewrite, and it had a "yes does not fall apart" promise; both are fixed. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link (the one ff661cd added is gone), no $97, no `coachmanager@` in rendered HTML, one refund wording. |
| 20 | Search check | PASS | 147 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 123. |

## 2026-12-04, Test team: 20 daily checks

How: `node scripts/test-team.cjs <system-key> <reset-key>` against a local
`wrangler dev` (local D1 with every migration, test keys in the LOCAL
`download_tokens` only, Playwright at 375px and 1280px, an uncommitted config copy
without the `ai` binding). The new French homepage `/fr/` (#393) is now in the page
list. The Stripe connector refused its saved sign-in again, so check 16 read `src/`.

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
| 11 | Phone 375px | PASS | No sideways scroll and 0 targets under 44px on 14 pages: `/`, `/store`, a post, `/app`, `/pt/`, `/pt/store`, `/fr/`, `/fr/store`, `/blog/`, `/demo`, `/tools/` and the 3 free tools. |
| 12 | Desktop 1280px | PASS | No sideways scroll and no JS errors on the same 14 pages. |
| 13 | Accessibility | PASS | One H1, no heading skips, no missing alt text, no low contrast, and a focus ring on the first Tab stop, on all 14 pages at both widths. |
| 14 | Speed | PASS | `/` is 156 KB over 20 requests and `/store` 119 KB over 21 (fonts and images included). DOM-ready in about 0.5 s on a simulated slow line. |
| 15 | Links | PASS | 169 internal links from `/`, `/store`, `/blog/` and 112 posts: 0 broken (`/kids` gives 503 locally only, because it is the KIDS worker). Every post still ends on a buy link or `/store` after the new keep-reading cards (#390). |
| 16 | Buy path | PASS (links only) | `src/` has only the 4 links rule 5 allows (`bJebJ3…` ×178, `5kQ7sN…`, `fZubJ3…`, `3cI8wR…`), and `check-live-rules` passes. Each `/buy/<id>` gives a 302 to its own link. The Stripe connector refused its sign-in. |
| 17 | Thank-you page | PASS | Paid test session: "Your app is ready." and `/app` opens. Unknown session: "Checking your payment…", then "We can't confirm this payment yet." Missing session: "Already bought a Buzzyfly app?". |
| 18 | Copy check | PASS (fixed) | 4 posts were pushed straight to main (90dc23a, bdfcf07, 4faf925, 5a06bce). `proposal-follow-up-day-10-exact-close` used the short footer refund line in the post body; it now has the full rule 4 wording and says the app has no day-10 email (save it as your own). Outcome promises came out of the other three ("the boundary still holds", "the quiet client still gets a next date", "the sends still happen"). The day-2 follow-up claim was already fixed in #389. |
| 19 | Rules check | PASS | `check-live-rules` passes. No "instant" claims, no `eVq4gB` or `bJeeVf` link, no $97, no "zip", no `coachmanager@` in rendered HTML, one refund wording, and the liability section is present. |
| 20 | Search check | PASS | 145 sitemap URLs, all 200: one title, one description and one H1 each, with no duplicates. JSON-LD on 121. |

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
