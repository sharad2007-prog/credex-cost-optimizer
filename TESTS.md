# TokenWise — Testing Documentation

## 1. Overview

TokenWise uses Vitest for automated tests of core business logic and parsed-workload validation. The documented suite contains four test files covering cost calculations, recommendations, optimization estimates, and validation of structured workload data.

The test inventory below was checked against the test source files. The most recent test result recorded in the project documentation is 23 passing tests; the current source inventory contains 26 test cases, so rerun the suite and update the result with the exact output before final submission.

## 2. Testing Tools

- **Vitest:** Automated unit tests.
- **TypeScript:** Static type checking.
- **ESLint:** Linting.
- **Next.js:** Production build verification.

## 3. Test Inventory

| Test file | Cases in source |
|---|---:|
| `src/lib/cost-engine.test.ts` | 11 |
| `src/lib/recommendation-engine.test.ts` | 5 |
| `src/lib/optimization-engine.test.ts` | 5 |
| `src/lib/workload-validation.test.ts` | 5 |
| **Total test cases in source** | **26** |

This is a count of test cases in the checked-in source, not a claim that all 26 have been rerun on the final commit.

## 4. Cost Engine Tests

File: `src/lib/cost-engine.test.ts`

The 11 cases cover:
- Separate input and output token cost calculations.
- Total monthly cost for multiple configured models.
- Zero-request behavior.
- Consistency between total, input, and output costs.
- Linear scaling with request volume.
- Pricing catalogue uniqueness, positive prices, and source URLs.
- Provider-aware cached-input and batch-traffic savings.
- No invented caching or batch discounts for unsupported providers.
- Rejection of invalid traffic-share percentages.

The tests cover more than five cost-related cases, including provider-aware discount behavior.

## 5. Recommendation and Optimization Tests

File: `src/lib/recommendation-engine.test.ts`

Five cases cover cost-priority recommendations, balanced-priority caveats, the absence of invented quality and latency rankings, and empty result handling.

File: `src/lib/optimization-engine.test.ts`

Five cases cover sequential savings from the configured strategies, no-op behavior, zero baseline cost, and invalid percentages or negative baseline values. The sequential calculation helps prevent each saving from being incorrectly applied to the original baseline.

## 6. Structured LLM Workload Validation

File: `src/lib/workload-validation.test.ts`

Five cases validate the structured data returned by the workload extraction flow:
- Accept a valid parsed workload.
- Reject an empty use-case description.
- Reject negative numeric values.
- Reject decimal token counts.
- Reject null, undefined, and malformed response values.

These are unit tests for the validator used after Gemini returns structured output. They are not end-to-end tests of the Gemini network call or the complete API route. Dedicated route tests for malformed JSON, provider failures, rate limits, and daily-budget behavior are not currently documented and should be added before treating the intake endpoint as fully integration-tested.

## 7. Manual API Verification

The workload parsing endpoint was manually exercised with a POST request.

Endpoint: `POST /api/parse-workload`

Example input:

```json
{
  "description": "I handle 50,000 API requests monthly, with 1,000 input tokens and 500 output tokens per request for a customer support chatbot."
}
```

The recorded manual test successfully returned structured fields for the use case, monthly requests, average input tokens, and average output tokens, along with a missing-fields list. This is a recorded manual verification, not an automated integration test.

## 8. Other Recorded Verification

The project record reports successful TypeScript checking, ESLint, a Next.js production build, and a manual Gemini extraction test. These checks must be rerun on the final merged commit before submission.

## 9. Commands

Run automated tests:

```bash
npm test
```

Run TypeScript checks:

```bash
npx tsc --noEmit
```

Run linting:

```bash
npm run lint
```

Run a production build:

```bash
npm run build
```

On Windows PowerShell, use `npm.cmd` and `npx.cmd` if script execution policy blocks the PowerShell wrappers.

## 10. Known Testing Limitations

- Unit tests cover core calculations and validation, but full browser end-to-end tests are not documented.
- Gemini API behavior depends on external service availability and is not covered by a mocked route-level integration suite in the listed files.
- Provider pricing accuracy requires separate review against current official pricing pages.
- The latest recorded pass count (23) is older than the 26 cases currently present in the source inventory; rerun tests and record the exact result before submission.
- Production performance and deployment checks should be repeated against the final deployed build.

---

**Project:** TokenWise — AI API Cost Optimizer
