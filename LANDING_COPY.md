# TokenWise — Landing Page Copy

## Hero

### Stop Overpaying for AI APIs.
**Subhead:** Estimate LLM workload costs, compare model prices, and explore savings before you scale.
**Primary CTA:** Analyze Your AI Costs
**Secondary CTA:** See How It Works

## Problem

AI API bills are difficult to predict when different features use different models, prompt sizes, and request volumes. Provider dashboards show usage after it happens, but teams also need a practical way to estimate the cost of a workload before launch.

## Solution

TokenWise turns workload assumptions into a transparent monthly estimate. Describe one or more AI workloads, review the extracted fields, compare configured model prices, and test optimization scenarios. Input and output token costs remain visible so users can understand the estimate.

## How it works

1. **Describe:** Enter workload details manually or describe them in plain English.
2. **Review:** Check and edit request volumes, token counts, task type, and assumptions.
3. **Compare:** See estimated monthly spend and lower-price model alternatives.
4. **Explore:** Simulate caching, batching, routing, and committed-capacity scenarios.
5. **Share:** Generate a report link without including lead contact details.

## Primary audience

Developers, technical founders, and small engineering teams building AI-powered applications and paying for LLM API usage.

## FAQs

**1. Are the cost estimates exact?**  
No. Estimates use configured public pricing and the workload values entered by the user. Actual invoices can differ because of model versions, discounts, caching, retries, context tiers, and provider-specific billing.

**2. Does TokenWise guarantee the suggested savings?**  
No. Optimization sliders are scenario estimates. TokenWise does not change provider settings or guarantee that a cheaper model will maintain quality.

**3. Does TokenWise store my API keys?**  
The current analyzer does not ask users to enter provider API keys. The Gemini integration key is a server-side application secret and must never be entered into the browser.

**4. Where is my data stored?**  
Analyzer drafts are stored in the browser's local storage. Lead details are stored in the configured Upstash Redis database. Shareable report data is encoded in the report URL rather than stored in a report database. Do not put confidential prompts or personal data in a public share link.

**5. Can I use TokenWise without AI intake?**  
Yes. Manual workload entry and editing are available. AI extraction is optional and requires the server-side Gemini and Upstash configuration.

## CTA

### Make Your AI Spending Easier to Understand.
Start with one workload, review the assumptions, and see the monthly estimate.
**CTA:** Analyze Your AI Costs

## Trust and accuracy note

TokenWise is a planning tool, not a billing provider. Pricing is sourced from provider documentation and should be rechecked before purchasing decisions. Model tiers are price-positioning labels, not benchmark-certified quality rankings. Savings are estimates, not guaranteed outcomes.
