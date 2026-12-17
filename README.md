# TokenWise — AI API Cost Optimizer

TokenWise helps developers estimate monthly LLM API spending across multiple workloads and providers. It combines a validated Gemini-powered workload intake with deterministic token-cost calculations, model comparisons, optimization scenarios, and shareable reports. Estimates are transparent and depend on configured prices and user-provided assumptions; they are not provider billing data or guaranteed savings.

**Live application:** https://credex-cost-optimizer.vercel.app  
**Repository:** https://github.com/sharad2007-prog/credex-cost-optimizer

## Demo

**Demo video:** [Watch the TokenWise demo](https://drive.google.com/file/d/1TP-UlUxNlzlmHdm28oqR4zt6mguuUiv6/view?usp=drive_link) (Google Drive).

## Screenshots

### Landing page
![TokenWise home page](public/screenshots/home.png)

### Workload details
![Workload review and input form](public/screenshots/workload.png)

### Savings estimate
![Optimization savings estimate](public/screenshots/savings.png)

## What it does

- **Multi-workload analysis:** add several workloads with model/provider, monthly requests, input/output tokens, task type, quality preference, repeated-prefix share, and batch-eligible share. Analyzer drafts persist in browser local storage.
- **AI workload intake:** describe up to ten workloads in plain English. Gemini returns structured data; server-side validation rejects malformed values. Review and edit extracted values. Missing values are marked rather than silently invented; manual entry remains available.
- **Cost engine:** calculate input and output token costs separately using the configured catalogue, with USD prices per million tokens.
- **Model comparison:** compare supported catalogue models and view three lower-price alternatives per workload. Tier labels are price-positioning guidance, not independently verified quality benchmarks.
- **Optimization simulator:** estimate sequential savings from caching, batching, model routing, and committed capacity. Per-lever dollar contributions are shown; assumptions are estimates, not guaranteed provider discounts.
- **Reports:** generate shareable report URLs with monthly and annualized estimates. Report pages have dynamic Open Graph/Twitter metadata. Report details are URL-encoded, not persisted in a report database.
- **Lead capture:** collect work email, optional company, role, and spend band; validate and rate-limit submissions; store records in Supabase Postgres; optionally send a report-specific confirmation email through Resend.

## Quick start

### Requirements
- Node.js 22 (CI uses Node 22)
- npm
- Gemini API key for AI intake
- Upstash Redis REST database for shared AI rate limiting and the daily request-budget guard
- Supabase project with the `public.leads` table for lead persistence

### Install
```bash
git clone https://github.com/sharad2007-prog/credex-cost-optimizer.git
cd credex-cost-optimizer
npm ci
```

### Configure
Copy `.env.example` to `.env.local` and set server-side values:

```env
GEMINI_API_KEY=your_gemini_api_key
UPSTASH_REDIS_REST_URL=https://your-database.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_upstash_rest_token
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SECRET_KEY=your_server_only_supabase_secret

# Optional: transactional email through Resend
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=TokenWise <hello@your-verified-domain.com>
```

Get a Gemini key from [Google AI Studio](https://aistudio.google.com/), Redis REST credentials from [Upstash](https://upstash.com/), and the project URL plus a server-only secret key from [Supabase](https://supabase.com/). Keep `SUPABASE_SECRET_KEY` out of browser code and never add a `NEXT_PUBLIC_` prefix. Resend values are optional; sending to arbitrary recipients requires a verified sender domain. Never commit `.env.local`.

If the Redis variables are absent or Redis is unavailable, AI intake fails closed; manual analysis remains available.

### Run locally
```bash
npm run dev
```
Open http://localhost:3000. On Windows PowerShell, use `npm.cmd run dev` if script execution policy blocks the npm shim.

## Quality checks

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

The current documented automated suite has 43 unit test cases across five files. See [TESTS.md](TESTS.md) for the inventory and limits.

## Five important trade-off decisions

1. **Deterministic calculation, AI-assisted extraction:** Gemini only structures the user's description; validated application code performs cost arithmetic. This keeps calculations testable and prevents generated prose from becoming the source of truth.
2. **Browser-persisted drafts, URL-based reports:** local storage restores an analyzer draft without requiring account creation. Share reports are portable, but URL payloads are not private storage and can be long; reports are not centrally revocable or retained in a database.
3. **Price comparison before quality claims:** the catalogue can calculate costs consistently, but there are no standardized task-specific quality or latency benchmarks. The UI therefore presents price alternatives and caveats instead of claiming measured quality equivalence.
4. **Sequential optimization estimates:** each saving is applied to the remaining cost in a documented order to avoid simply adding overlapping percentages. This is easier to explain but remains a scenario model, not a provider-side execution engine.
5. **Separate rate limiting from durable lead storage:** Upstash provides shared serverless rate limiting and a conservative daily AI-call reservation guard. Supabase Postgres stores validated lead records; the server-only secret is used only by the lead API route.

## Lead capture and data handling

Lead records are stored in the Supabase `public.leads` table. The endpoint applies server-side validation and a five-submission-per-IP-per-hour limit using Upstash Redis. Row Level Security remains enabled; inserts use the server-only Supabase secret key. The AI intake guard allows up to ten requests per IP per hour and reserves $0.05 per accepted call against a $5 UTC-day reservation budget. This is a conservative reservation ceiling, not live provider invoice metering. Public report URLs omit lead contact details.

## Pricing and recommendation caveats

Prices are configured reference values in USD per million tokens. See [PRICING_SOURCES.md](PRICING_SOURCES.md) for provider links, conditions, and the checked date. Confirm current model IDs, regions, context tiers, caching/batch eligibility, and billing mode before making purchasing decisions. See [MODEL_TIERS.md](MODEL_TIERS.md) for task-specific evaluation guidance; the labels are not benchmark results.

## Known limitations to disclose

- The three customer conversations are documented in [CUSTOMER_CONVERSATIONS.md](CUSTOMER_CONVERSATIONS.md), based on the project owner's confirmation that they genuinely took place. Exact durations and some participant details were not recorded, so they are not claimed as verified 10–15-minute interviews.
- Model quality and latency are not benchmarked. Optimization levers are estimates and do not configure provider accounts.
- Shareable reports are encoded in URLs rather than stored in a report database.

## Deployment

**Production URL:** https://credex-cost-optimizer.vercel.app

The public URL was opened successfully by the project owner on 17 December 2026. This confirms that the site loads, but does not by itself prove that every latest Git commit has finished deploying. Verify the latest production deployment in Vercel before submission.

## Assignment documents

- [Architecture](ARCHITECTURE.md)
- [Build log](BUILD_LOG.md)
- [Retrospective](RETRO.md)
- [Testing](TESTS.md)
- [Pricing sources](PRICING_SOURCES.md)
- [Model tiers](MODEL_TIERS.md)
- [AI prompts](PROMPTS.md)
- [Customer conversations](CUSTOMER_CONVERSATIONS.md)
- [Go-to-market plan](GTM.md)
- [Unit economics](UNIT_ECONOMICS.md)
- [Landing-page copy](LANDING_COPY.md)
- [Product metrics](METRICS.md)
