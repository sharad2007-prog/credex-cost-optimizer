# TokenWise — Unit Economics and $1M ARR Scenario

## Status and assumptions

TokenWise is an early prototype. It has no verified paying customers, subscription revenue, historical CAC, retention, or measured gross margin. Every number below is an **illustrative planning assumption**, not observed business performance. The product would need billing, usage metering, and customer interviews before these assumptions could be treated as forecasts.

## Proposed pricing and value

A possible paid plan is **$299 per month per team** for shared workload inventories, saved reports, budget alerts, and recurring cost reviews. A free tier could allow occasional manual estimates and limited AI intake. The paid value is not the arithmetic alone; it is the team's time saved consolidating workloads and the confidence to make safer model, prompt, and capacity decisions. The product should quantify customer value using the customer's own API spend and engineering time rather than promising a fixed percentage reduction.

## Illustrative monthly unit economics

Assume a $299 monthly subscription. Assume variable monthly cost per paying team of $45, comprising $15 hosting/compute allocation, $10 database/monitoring allocation, $10 AI extraction allowance, and $10 email/support allowance. These are planning placeholders that must be replaced with provider invoices and measured usage. Under those assumptions, gross profit is $254 and gross margin is approximately 85%: ($299 − $45) / $299.

Assume blended customer acquisition cost (CAC) of $900 from founder-led content, community activity, and sales time. Monthly gross profit of $254 implies CAC payback of about 3.5 months ($900 / $254), before fixed overhead, taxes, and churn. If monthly logo churn were 2%, a simplified revenue lifetime would be 50 months (1 / 0.02), but this is not a reliable LTV forecast until retention is measured. The team should track CAC by channel and cohort rather than rely on a blended guess.

## Funnel assumptions

A planning funnel might convert 10% of qualified report users into a discovery call, then 25% of calls into paid teams. That means 40 qualified report users produce four calls and one customer on average. If acquiring those 40 users costs $900 in founder time and content production, the implied CAC is $900. This is a target model to test, not a measured conversion rate. The product should instrument visitor → analyzer start → reviewed analysis → report → qualified call → paid account, and report conversion by source.

## Path to $1M ARR in 18 months

At $299 per month, one customer contributes $3,588 ARR. Reaching $1,000,000 ARR requires about **279 active customers** ($1,000,000 / $3,588 = 278.7). A simple 18-month ramp would target roughly 15–16 net new active customers per month on average, with a faster ramp later as referrals and repeatable channels emerge. This is ambitious for a founder-led product and depends on product-market fit, retention, and sales capacity. A blended higher ARPA from team/usage tiers could reduce the customer count, but it should be tested with real willingness-to-pay interviews.

## Operating guardrails

Before scaling, measure actual per-account AI calls, hosting, database, email, support time, churn, expansion, and payment fees. Set account-level usage limits and alerts. Do not treat the current $5/day Gemini reservation guard as complete SaaS unit-cost metering: it is a request reservation safeguard. Review pricing and variable costs monthly, and pause acquisition experiments if CAC payback or gross margin is materially worse than these assumptions.
