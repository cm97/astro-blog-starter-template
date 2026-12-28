# Finance

Kept by the CFO every Monday. AI-kept records, not accounting or tax advice.

## CFO notes (2026-12-28)

1. **2 Stripe orders are recorded, both on 2026-11-25, and neither is confirmed as a real buyer.** They are a $49 Digital System order (10:21 UTC) and a $15 Weekly Reset order (14:26 UTC), both in the D1 `fulfillments` table (LOG.md, developer 2026-11-26). That is $64 gross, or about $61.54 after standard Stripe fees. The developer flagged that they could be the owner's own test purchases, and on 12-14 the Advisory Board still listed them as unconfirmed. No agent has logged a new order since. Confirmed revenue stays at **$0** until the owner checks them in Stripe.
2. **The only recorded cost is $15**, for the Facebook ad launch-ad-1 (SALES.md). That test ended 2026-11-10 and the owner said no paid ads on 2026-11-03. If both orders are real, profit to date is about **$46.54 minus the running costs**. Otherwise it is **-$15 minus the running costs**. Running costs are still "?".
3. **The funding date of 2026-12-24 passed 4 days ago.** At most 2 unconfirmed orders came in before it, against the goal of first paying customers.

Owner decisions (only you can make these, and nothing is spent without your yes):
- In Stripe, check whether the 11-25 orders for $49 and $15 came from real buyers or from your own tests. If they were tests, say whether they were refunded.
- Fill in the Costs table: Claude plan, domain, Cloudflare, email sending, and the final amount spent on launch-ad-1.
- Decide whether the project continues past 2026-12-24 (CLAUDE.md). This ledger gives you the numbers for that decision.

## Costs (owner: fill in or correct these)

| Cost | Amount | How often | Notes |
|---|---|---|---|
| Claude plan | ? | monthly | |
| Domain buzzyfly.com | ? | yearly | |
| Cloudflare | ? | monthly | Workers, D1, R2 |
| Email sending | ? | monthly | |
| Facebook ads (launch-ad-1) | $15 + ? | one-off test, 11-02 to 11-10 | SALES.md recorded $15 by 11-02 15:45 UTC. Stopped. Owner: confirm the final total |
| Other | ? | | |

Stripe and PayPal fees are taken from each sale and recorded per sale.

## Ledger

The fees below are standard US Stripe rates (2.9% + $0.30): $1.72 on a $49 order and $0.74 on a $15 order. Both recorded orders went through Stripe. The 11-23 row is still **unconfirmed** (see CFO note 1).

| Week | Sales | Revenue | Fees | Refunds | Costs | Profit |
|---|---|---|---|---|---|---|
| to 2026-11-01 | 0 | $0 | $0 | $0 | ? | ? |
| 2026-11-02 to 11-08 | 0 | $0 | $0 | $0 | $15 ads + ? | -$15 - ? |
| 2026-11-09 to 11-15 | 0 | $0 | $0 | $0 | ? (ad test ended 11-10) | ? |
| 2026-11-16 to 11-22 | 0 | $0 | $0 | $0 | ? | ? |
| 2026-11-23 to 11-29 | 2 (unconfirmed: $49 + $15, Stripe, 11-25) | $64 | $2.46 | ? | ? | $61.54 - ? |
| 2026-11-30 to 12-27 (4 weeks) | 0 recorded | $0 | $0 | $0 | ? | ? |
| **Total to 2026-12-27** | **2 (unconfirmed)** | **$64** | **$2.46** | **?** | **$15 + ?** | **$46.54 - ?** |

If the 2 orders were tests, every total above is $0, except costs ($15 + ?) and profit (-$15 - ?).

## Break-even and runway

Net per $49 Digital System sale at standard US rates (check your own account's rates):
- Stripe 2.9% + $0.30: fee $1.72, net **$47.28**.
- PayPal 3.49% + $0.49: fee $2.20, net **$46.80**.

Break-even:
- Known costs so far ($15 ads): **1 sale** of the $49 Digital System. If the 11-25 orders are real, they already cover it.
- Monthly running costs: **?**, because no fixed cost has been given. Once you fill them in, break-even is monthly costs ÷ $47.28, rounded up.

Runway (to 2026-12-24):
- **0 weeks left.** The date passed on 2026-12-24.
- Sales so far: **2 recorded, 0 confirmed**. The goal was first paying customers before 2026-12-24.
- Pace: the 2 recorded orders came in about 5 weeks of selling (11-25 is the only day with orders). The owner's $25,000/month target (TEAM.md) works out to about 529 net $49 Stripe sales a month, or about 122 a week.

## Records for tax prep (records only, not advice)

| Month | Income | Expenses | Notes |
|---|---|---|---|
| 2026-10 | $0 | ? | Site launched 2026-10-20. Running costs not given |
| 2026-11 | $64 gross (unconfirmed), $2.46 Stripe fees | $15 + ? | 2 Stripe orders on 11-25 ($49, $15), maybe owner tests. Facebook ad launch-ad-1 (final total ?), plus running costs ? |
| 2026-12 (to 12-27) | $0 recorded | ? | Running costs ? |

Keep every receipt and invoice in one folder, sorted by month: Claude, domain, Cloudflare, email, ads, and the Stripe and PayPal statements. If the 11-25 orders were tests that you refunded, keep the refund records too. A real accountant can work from these.
