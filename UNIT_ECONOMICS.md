# TokenWise — Unit Economics

## 1. Business Model and Customer Value

TokenWise is currently a prototype, so this document is a planning model, not a report of actual revenue, customers, or operating costs. The proposed customer is a small B2B SaaS company with a live AI feature, recurring LLM API bills, and no dedicated AI FinOps team. The buyer is likely the founder/CTO or engineering lead.

The value is faster visibility into workload-level spend and a structured way to evaluate model, caching, batching, and routing alternatives. The product should not promise that every estimate becomes a realized saving. A customer should be able to compare the subscription price with the engineering time saved and the cost opportunities identified in a reviewed workload analysis.

## 2. Proposed Pricing and Contract Size

- **Free:** limited workload analyses and basic model-price comparisons to support discovery.
- **Team:** proposed **$199 per month**, or **$2,388 annual contract value (ACV)** when billed monthly for twelve months. Includes multi-workload reports, shared team access, saved history, and cost alerts.
- **Growth (future):** proposed **$499 per month** for higher usage, more seats, and expanded reporting/integrations. This tier is not required for the base-case ARR calculation.

The $199 price is a hypothesis to test in customer conversations, not a validated willingness-to-pay result. It is aimed at a team that can justify the fee through reduced manual analysis and better visibility into recurring API costs.

## 3. Illustrative Cost to Serve and Gross Margin

Planning assumption per Team customer per month:

| Variable cost | Assumption |
|---|---:|
| AI intake and report-related API usage | $8 |
| Hosting, database, and storage allocation | $12 |
| Email, monitoring, and other usage-based services | $4 |
| **Total variable cost** | **$24** |

At $199 monthly revenue, estimated gross profit is $175 and gross margin is approximately **88%**: ($199 - $24) / $199. These are target assumptions, not measured costs. Actual margin must include real provider usage, support burden, payment processing, and infrastructure at scale. The product should enforce usage limits and monitor per-customer cost before offering unlimited usage.

## 4. Acquisition Channel and CAC Hypothesis

The initial channel is founder-led, high-intent outreach to engineers and founders who publicly ask about rising LLM bills, supplemented by technical posts and community participation. The Meterline-only channel is a free, focused AI API bill review: a qualified prospect brings a sanitized workload, receives an estimate, and is invited to try the product. No paid advertising is assumed in the initial experiment.

For planning, assume **$300 fully loaded CAC** per paying Team customer, including founder time valued at a reasonable hourly rate plus small sales and tooling expenses. This is a target to validate, not an observed CAC. At $175 monthly gross profit, simple gross-profit payback is about **1.7 months** ($300 / $175). This excludes fixed salaries, taxes, churn, and other overhead.

## 5. Funnel Assumptions and $1M ARR in 18 Months

At $199 per month, 419 paying Team customers produce $83,381 MRR and **$1,000,572 ARR** (419 × $199 × 12). A simple planning funnel assumes 5% of activated free users eventually become paid customers. Reaching 419 customers would therefore require approximately 8,380 activated free users over the 18-month period, before allowing for churn. If 20% of qualified visitors activate and 5% of activated users convert, the model requires roughly 41,900 qualified visitors. These conversion assumptions must be tested and improved through onboarding, product value, and retention—not treated as forecasts.

The plan is ambitious for a small team. It would require repeatable distribution, strong retention, customer referrals, and likely a higher-value Growth tier or team expansion if the free-to-paid funnel is weaker than assumed. Monthly cohort tracking should include activation, report completion, trial-to-paid conversion, churn, expansion, CAC by channel, gross margin, and payback.

## 6. Current Status and Validation Plan

TokenWise does not currently have a verified paid subscription system, paying customers, measured CAC, or production cost-per-customer data. The next validation step is to interview qualified teams, test the $199 price with real buying conversations, measure the cost of serving each analysis, and seek a small number of paid design partners before investing in a full billing system.

---

**Project:** TokenWise — AI API Cost Optimizer
