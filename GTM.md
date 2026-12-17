# TokenWise — Go-to-Market Strategy

## 1. Ideal Customer Profile

**Primary ICP:** A seed-stage B2B SaaS startup (roughly 2–20 engineers) that has shipped an AI feature and is paying for hosted LLM APIs, but does not yet have a dedicated FinOps or ML platform team.

**Target job title:** Founder/CTO or hands-on Engineering Lead. The day-to-day user may be a backend engineer responsible for the AI feature.

**Company stage and trigger:** Pre-seed to seed, after the first customer-facing AI workflow is live and API usage is recurring. The strongest buying trigger is an unexpected increase in the monthly provider bill, a planned launch that may multiply token volume, or a need to support multiple models/providers without losing track of per-feature cost.

Independent developers building production side projects are a useful secondary audience, but the initial message should focus on small teams with a real recurring bill and a person accountable for infrastructure spend.

## 2. Problem and Positioning

Teams often see an aggregate provider invoice but cannot quickly translate it into the cost of individual workloads or compare plausible alternatives. They may not know whether the largest opportunity is a cheaper model, prompt caching, batch processing, or routing simpler requests to a smaller model.

**Positioning:** TokenWise is a practical first-pass cost analysis tool for engineering teams using LLM APIs. It turns workload assumptions into an understandable monthly estimate, compares configured model prices, and lets users explore optimization scenarios before changing production systems.

The product should not promise guaranteed savings or claim that a lower-priced model preserves quality. Estimates depend on user-supplied token volumes, configured pricing, feature eligibility, and optimization assumptions. The report should make these assumptions visible.

## 3. First 100 Users — 30-Day Organic Plan

The first 100 users means 100 distinct people who complete at least one workload analysis, not 100 page views or social impressions. No paid advertising budget is assumed.

- **Days 1–7: Prepare and recruit 15 testers.** Ask developer contacts and the three interview participants for permission to share the tool with relevant peers. Publish a short build walkthrough on LinkedIn and X, and post a useful technical explanation—not a bare promotion—in relevant communities such as r/LocalLLaMA and r/ sideproject (use the correct subreddit spelling when posting). Invite users to submit one real workload and tell us where the estimate is confusing.
- **Days 8–14: Reach 25 additional users.** Share a reproducible example and a short lesson about input/output token pricing in the Hugging Face community and relevant Discord channels, following each community's self-promotion rules. Offer to help developers estimate a workload in public discussion threads where the question is already relevant.
- **Days 15–21: Reach 30 additional users.** Publish a technical post showing how sequential savings assumptions work and where estimates can be wrong. Share it on LinkedIn, X, and in the Indie Hackers community. Ask early users to refer one engineer who owns an AI feature.
- **Days 22–30: Reach the final 30 users.** Publish a concise case walkthrough using clearly labelled illustrative inputs, not fabricated customer results. Follow up with testers who consented to contact, fix the top usability issues, and invite referrals.

Potential recurring distribution outlets include the Latent Space newsletter/podcast community, Hugging Face community discussions, Indie Hackers, relevant Reddit threads, and developer-focused LinkedIn and X posts. Participation should be useful and transparent; no mass unsolicited messaging or repetitive link dropping.

## 4. Meterline-Only Acquisition Channel

Use a **high-intent AI API bill review** as the channel dedicated to Meterline. In relevant founder and engineering communities, respond to posts where someone is explicitly asking how to reduce or understand an LLM bill. Offer a free, private 15-minute workload review using TokenWise, then invite the person to share a sanitized workload in the product. This channel is distinct from general developer awareness: the trigger is an existing cost problem, and the call to action is a focused bill review. Never ask users to share API keys, account credentials, or unredacted invoices.

## 5. Week-One Metrics and Decision Rules

Track: (1) qualified visits from each source, (2) completed workload analyses, (3) report-generation rate, (4) lead-form completion rate, and (5) qualitative feedback about estimate accuracy and clarity. The initial week-one targets are 15 completed analyses, at least 50% of analyzer starters completing an analysis, and at least five useful feedback conversations. These are targets, not achieved results.

If fewer than 5 of the first 15 testers complete an analysis, prioritize onboarding and form clarity before increasing promotion. If users complete reports but cannot explain the assumptions, improve report transparency. If most testers have no recurring API spend, narrow outreach toward teams with a live AI feature and an identifiable monthly bill.

## 6. Current Status

These are proposed acquisition experiments, not claims of an existing audience, customer base, conversion rate, or revenue. TokenWise does not yet have verified acquisition or retention data. Measure the funnel before making claims about channel performance.

---

**Project:** TokenWise — AI API Cost Optimizer
