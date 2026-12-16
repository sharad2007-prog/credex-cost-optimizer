# TokenWise — System Architecture

## 1. Overview

TokenWise is an AI API cost optimization dashboard built with Next.js, TypeScript, and Google's Gemini API.

The application accepts workload information, estimates monthly LLM API costs, compares supported models, simulates optimization strategies, and generates shareable reports.

The architecture separates user interface components, API handling, validation, and deterministic business logic.

## 2. High-Level Architecture

```text
                 USER
                   |
                   v
          Next.js Frontend
                   |
          +--------+--------+
          |                 |
          v                 v
    Landing Page       Analyzer Page
                            |
                 +----------+----------+
                 |                     |
                 v                     v
          AI Workload Intake      Manual Input
                 |
                 v
          Next.js API Route
          /api/parse-workload
                 |
                 v
             Gemini API
                 |
                 v
          Structured JSON
                 |
                 v
         Workload Validation
                 |
                 v
          Analyzer State
                 |
                 v
          Cost Calculation
                 |
          +------+------+
          |             |
          v             v
     Model Comparison  Recommendations
          |
          v
    Optimization Simulator
          |
          v
     Shareable Report
          |
          v
      /report/[id]
```

## 3. Technology Stack

- **Next.js:** Application framework and server-side API routes.
- **React:** Interactive user interface.
- **TypeScript:** Type-safe application logic.
- **Tailwind CSS:** UI styling.
- **Google Gemini API:** Natural-language workload extraction.
- **Vitest:** Unit testing.
- **@google/genai:** Official Google GenAI SDK.

## 4. Frontend Architecture

### Landing Page

Location: `src/app/page.tsx`

Responsibilities:
- Introduces TokenWise.
- Explains the product's purpose and capabilities.
- Provides navigation to the analyzer.

### Analyzer Page

Location: `src/app/analyzer/page.tsx`

Responsibilities:
- Accepts workload descriptions in plain English.
- Sends descriptions to the workload parsing API.
- Displays extracted workload information.
- Allows users to enter or edit values manually.
- Calculates estimated API costs.
- Compares supported models.
- Displays recommendations.
- Provides optimization sliders.
- Generates shareable reports.

## 5. AI Workload Intake

API location: `src/app/api/parse-workload/route.ts`

The workload intake feature uses Google's Gemini API to extract structured information from natural-language descriptions.

### Processing Flow

1. The user enters a workload description.
2. The frontend sends a POST request to `/api/parse-workload`.
3. The API checks the description and its length.
4. Gemini receives an extraction prompt.
5. Gemini returns structured JSON.
6. The response is parsed and validated.
7. Valid data is returned to the frontend.
8. Extracted values populate the analyzer inputs.

### Extracted Fields

| Field | Description |
|---|---|
| `useCase` | Application use case |
| `monthlyRequests` | Monthly API request count |
| `avgInputTokens` | Average input tokens per request |
| `avgOutputTokens` | Average output tokens per request |

Missing numerical information is represented as zero rather than guessed.

### API Security

- Gemini API requests are made from the server-side API route.
- The API key is stored in `.env.local`.
- The secret is accessed through `process.env.GEMINI_API_KEY`.
- The API key is not exposed through a `NEXT_PUBLIC_` variable.

## 6. Workload Validation

Location: `src/lib/workload-validation.ts`

AI-generated information is treated as untrusted input.

The validation function checks:
- The response is an object.
- The use case is a non-empty string.
- Numerical fields are safe integers.
- Numerical values are not negative.

Invalid responses are rejected before they are used by the analyzer.

Tests are maintained in:

`src/lib/workload-validation.test.ts`

## 7. Cost Calculation Engine

Location: `src/lib/cost-engine.ts`

The cost engine calculates monthly expenditure using model-specific input and output token prices.

### Formula

Input cost:

```text
(monthly requests × input tokens × input price per million) / 1,000,000
```

Output cost:

```text
(monthly requests × output tokens × output price per million) / 1,000,000
```

Total cost:

```text
Input cost + Output cost
```

The engine is deterministic and independent of the AI extraction process.

Tests:

`src/lib/cost-engine.test.ts`

## 8. Recommendation Engine

Location: `src/lib/recommendation-engine.ts`

The recommendation engine evaluates available model pricing based on the selected priority.

Supported priorities:
- Cost
- Balanced
- Quality
- Speed

The current implementation can recommend lower-cost options using available pricing data.

It avoids making unsupported quality or speed recommendations when reliable model benchmarks are unavailable.

Tests:

`src/lib/recommendation-engine.test.ts`

## 9. Optimization Engine

Location: `src/lib/optimization-engine.ts`

The optimization engine simulates potential savings from four strategies:

1. Prompt caching
2. Request batching
3. Model routing
4. Committed capacity

Each percentage is applied sequentially to the remaining cost.

For example, a caching reduction is applied first. Batching is then calculated against the remaining cost, followed by routing and committed capacity.

The engine returns:
- Individual strategy savings
- Total estimated savings
- Optimized estimated cost
- Overall savings percentage

These calculations are simulations based on user-provided assumptions, not actual provider-side optimizations.

Tests:

`src/lib/optimization-engine.test.ts`

## 10. Shareable Report Architecture

Location: `src/app/report/[id]/`

The report feature generates a shareable URL containing serialized report information.

The report includes:
- Workload details
- Selected model
- Baseline monthly cost
- Estimated savings
- Optimized estimated cost
- Optimization percentages
- Selected priority

The report data is encoded in URL query parameters.

The current implementation does not use a database for report persistence.

## 11. Testing Architecture

Vitest is used to test the application's business logic.

Current test coverage includes:

| Test Suite | Tests |
|---|---:|
| Cost engine | 8 |
| Recommendation engine | 5 |
| Optimization engine | 5 |
| Workload validation | 5 |
| **Total** | **23** |

The application has also passed TypeScript checks, ESLint, and a production build in the development environment.

## 12. AI Abuse Protection and Cost Guard

The plain-English intake endpoint uses a shared Upstash Redis database so limits work across serverless instances.

Before calling Gemini, the server atomically:
- Limits each IP hash to 10 requests per rolling one-hour key.
- Reserves 5 cents from a UTC-day budget of $5.
- Rejects requests when the hourly limit or daily reservation budget is reached.
- Fails closed when Redis credentials are missing or Redis cannot be reached.

The endpoint caps the description at 2,000 characters and Gemini output at 256 tokens. Each accepted request consumes its reservation even if the provider call fails; this is deliberately conservative and prevents retries from bypassing the budget. The guard is a request-reservation ceiling rather than a live provider invoice meter. The current reservation assumes the bounded Gemini extraction call costs less than $0.05; re-check provider pricing and the input/output limits before changing the model.

Required server-only environment variables:
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `GEMINI_API_KEY`

## 13. Known Limitations

- Model pricing requires regular verification.
- Quality and latency benchmarks are not yet integrated.
- Optimization strategies are simulated rather than executed.
- Reports are URL-based and do not have persistent database storage.
- Gemini extraction depends on API availability and a valid API key.
- Automated deployment and production monitoring require further implementation.

## 14. Future Architecture Improvements

- Add persistent report storage.
- Integrate provider usage data.
- Introduce real model performance benchmarks.
- Add provider-side optimization integrations.
- Extend abuse protection with monitoring and alerts; the current AI endpoint already uses a shared Redis-backed request and daily reservation guard.
- Add automated CI/CD and production monitoring.

---

**Project:** TokenWise — AI API Cost Optimizer  
**Repository:** https://github.com/sharad2007-prog/credex-cost-optimizer