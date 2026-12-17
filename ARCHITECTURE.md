# TokenWise — System Architecture

## 1. Overview

TokenWise is a Next.js App Router application using React, TypeScript, Tailwind CSS, Vitest, Gemini, Upstash Redis, Supabase Postgres, and optional Resend email. It accepts manual or natural-language multi-workload input, validates extracted values, calculates estimated token costs deterministically, compares catalogue models, simulates optimization levers, captures leads, and creates shareable reports.

## 2. High-level architecture

```mermaid
flowchart TD
  U[User] --> FE[Next.js frontend]
  FE --> LP[Landing page]
  FE --> A[Analyzer: manual + localStorage]
  A -->|plain-English description| API[/api/parse-workload]
  API --> GUARD[Upstash: IP limit + daily reservation]
  API --> GEM[Gemini structured extraction]
  GEM --> VAL[Workload schema validation]
  VAL --> A
  A --> COST[Deterministic cost engine]
  COST --> REC[Model alternatives + recommendation]
  COST --> OPT[Sequential optimization engine]
  REC --> REPORT[Shareable report URL]
  OPT --> REPORT
  REPORT --> RP[/report/id: report page + OG metadata]
  A --> LEAD[/api/leads]
  LEAD --> RATE[Upstash: lead IP rate limit]
  LEAD --> DB[Supabase Postgres: public.leads]
  LEAD --> MAIL[Optional Resend email]
```

## 3. Main request and data flows

1. The browser collects workload rows. Each row contains a model ID, monthly request count, average input/output tokens, task type, quality preference, repeated-prefix share, and batch-eligible share. Analyzer drafts are restored from local storage.
2. If the user chooses AI intake, the browser sends a bounded description to `POST /api/parse-workload`. The server checks the request length, reserves an IP/hour slot and daily budget through Upstash, calls Gemini with a structured JSON schema, validates the response, and returns up to ten workloads. Missing values are marked for review rather than represented as known facts.
3. The client allows editing before calculation. The cost engine uses catalogue prices per million tokens and computes input and output cost independently. It does not ask Gemini to calculate money.
4. Model alternatives are sorted using configured price data and tier filters. The tier names are not measured quality scores; users must run their own task-specific evaluations.
5. Optimization estimates are applied sequentially to the remaining baseline: caching, batching, model routing, then committed capacity. The chart shows the dollar contribution from each lever. The order prevents treating overlapping percentages as independent additive savings.
6. Lead submissions are validated on the server. Upstash Redis applies an atomic limit of five submissions per IP per hour; the lead record itself is inserted into Supabase Postgres `public.leads` using a server-only secret key. Optional Resend confirmation emails include a validated TokenWise report link when supplied.
7. Report data is serialized into a share URL. The report route renders the analysis and dynamic Open Graph/Twitter metadata. Contact details are not part of the report payload. There is no persistent report database today.

## 4. Stack choices

- **Next.js App Router:** combines frontend routes and server-side API endpoints in one deployable application.
- **React + TypeScript:** supports interactive workload editing and typed data contracts.
- **Tailwind CSS:** allows rapid responsive UI iteration.
- **Gemini + `@google/genai`:** extracts structured workload fields from plain-English descriptions; it is not used for arithmetic.
- **Upstash Redis:** provides shared state for AI rate limits, daily budget reservations, and lead-submission rate limits. Lead records are not stored in Redis.
- **Supabase Postgres:** stores validated lead records in `public.leads`; inserts happen only in the server route using `SUPABASE_SECRET_KEY`. The secret is never sent to the browser and must not use a `NEXT_PUBLIC_` prefix.
- **Vitest:** tests calculation, validation, and optimization logic without requiring live provider calls.
- **Resend:** optional transactional email delivery.

## 5. Cost, latency, and abuse bounds

The intake endpoint limits descriptions to 2,000 characters, output to a bounded token count, and calls to ten per IP per hour. A Redis atomic reservation reserves $0.05 per accepted request against a $5 UTC-day budget, which caps reservations at 100 accepted calls per day globally. Reservations are not refunded after failures. This is a conservative request-budget guard, not actual provider invoice metering; the assumption that each bounded Gemini call costs less than the reservation must be rechecked when model, prompt, token limits, or provider prices change.

Lead submissions are limited to five per IP per hour using an atomic Redis counter. Supabase stores only validated lead fields: email, optional company, role, spend band, consent, optional report URL, and database-generated ID/timestamp. Supabase Row Level Security remains enabled; the server-only secret key is used for inserts and is never exposed to client bundles.

AI latency is external-provider dependent and is not currently measured or guaranteed. The deterministic cost calculation and report rendering do not require an LLM call. Manual input remains available if AI intake is unavailable.

## 6. Scaling design for 10,000 reports/day

The current report design is stateless and URL-encoded, so rendering does not require a database read or a report-generation LLM call. Ten thousand report views per day average about 0.12 requests/second, although real traffic will be burstier. The current architecture can serve this with horizontally scaled Next.js/Vercel functions and CDN delivery for static assets, subject to load testing and the deployed plan's limits.

If report creation or traffic grows materially, the next steps are:
- Move report payloads into Postgres/Neon or another approved durable store and keep only an opaque, random report ID in the URL.
- Add indexes for report ID, owner/workspace, and creation time; apply retention and deletion policies.
- Cache immutable report responses at the edge with a short, explicit cache policy.
- Move expensive exports and notifications to a queue rather than blocking page requests.
- Keep cost calculations in the application tier and avoid an LLM call on report reads.
- Add rate limits for report creation, observability for p50/p95 latency and error rates, and load tests at expected peak concurrency.
- Separate lead records from public report data and enforce access controls on private lead data.

This is a proposed scale path, not a claim that a 10,000-report/day load test has already passed.

## 7. Validation and testing

- `src/lib/workload-validation.ts`: validates structured AI workload output and rejects malformed objects, invalid counts, unsupported enums, and invalid percentages.
- `src/lib/lead-validation.ts`: validates lead fields and optional report URL.
- `src/lib/llm-guard.ts`: performs the shared Redis-backed rate and budget reservation.
- Cost and optimization calculations live in `src/lib/cost-engine.ts` and `src/lib/optimization-engine.ts`.
- See [TESTS.md](TESTS.md) for the current test inventory and exact commands.

## 8. Security and privacy

- Gemini, Redis, Supabase, and Resend credentials are server-only environment variables.
- AI text is length-limited and treated as untrusted data; structured output is validated before use.
- Lead payloads are validated on the server and rate-limited.
- The optional report URL is restricted to the TokenWise production hostname and expected report path before inclusion in an email.
- Public reports omit email/company fields. URL-encoded report data should still be treated as shareable information: anyone with the URL may be able to view it.
- The daily budget is reservation-based, not a live invoice meter.

## 9. Known limitations

- There are no standardized model quality or latency benchmarks.
- Optimization levers are scenario estimates, not provider-side integrations.
- Reports are encoded in URLs and are not centrally stored or revocable.
- No verified load test at 10,000 reports/day has been run.
- AI extraction quality and latency depend on Gemini availability and must be reviewed by the user.
- Lead inserts require the Supabase project URL and server-only secret to be configured in every Vercel environment where the API is expected to run.

---

**Project:** TokenWise — AI API Cost Optimizer  
**Repository:** https://github.com/sharad2007-prog/credex-cost-optimizer
