# TokenWise — Testing Documentation

## 1. Overview

TokenWise uses Vitest for automated unit testing of its core business logic.

The test suite covers cost calculations, model recommendations, optimization simulations, and AI-generated workload validation.

## 2. Testing Framework

- **Vitest:** Automated unit testing.
- **TypeScript:** Static type checking.
- **ESLint:** Code quality and linting.
- **Next.js Build:** Production build verification.

## 3. Automated Test Results

Latest verified test run:

| Test Suite | Tests Passed |
|---|---:|
| Cost Engine | 8 |
| Recommendation Engine | 5 |
| Optimization Engine | 5 |
| Workload Validation | 5 |
| **Total** | **23** |

All 23 tests passed across four test files.

## 4. Test Coverage

### Cost Engine

File: `src/lib/cost-engine.test.ts`

Tests cover:
- Monthly input cost calculation.
- Monthly output cost calculation.
- Total monthly cost calculation.
- Different model pricing inputs.
- Cost calculation edge cases.
- Pricing catalogue validation.

### Recommendation Engine

File: `src/lib/recommendation-engine.test.ts`

Tests cover:
- Cost-based recommendations.
- Balanced priority handling.
- Quality and speed recommendation limitations.
- Empty or unavailable recommendation results.

### Optimization Engine

File: `src/lib/optimization-engine.test.ts`

Tests cover:
- Optimization savings calculations.
- Sequential application of optimization strategies.
- Total estimated savings.
- Optimized cost calculation.
- Invalid optimization inputs.

### Workload Validation

File: `src/lib/workload-validation.test.ts`

Tests cover:
- Accepting valid structured workload data.
- Rejecting empty use cases.
- Rejecting negative numerical values.
- Rejecting decimal token counts.
- Rejecting null or malformed responses.

## 5. Manual API Verification

The workload parsing API was tested using a POST request.

Endpoint:

`POST /api/parse-workload`

Example input:

```json
{
  "description": "I handle 50,000 API requests monthly, with 1,000 input tokens and 500 output tokens per request for a customer support chatbot."
}
```

Expected extracted information:

```json
{
  "success": true,
  "data": {
    "useCase": "customer support chatbot",
    "monthlyRequests": 50000,
    "avgInputTokens": 1000,
    "avgOutputTokens": 500
  },
  "missingFields": []
}
```

The API successfully returned the expected structured workload data during manual testing.

## 6. Additional Verification

The following checks were successfully completed:

| Verification | Result |
|---|---|
| TypeScript (`tsc --noEmit`) | Passed |
| ESLint | Passed |
| Vitest automated tests | 23 passed |
| Next.js production build | Passed |
| Gemini workload extraction | Successfully tested |

## 7. Commands to Run Tests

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

Run production build:

```bash
npm run build
```

## 8. Known Testing Limitations

- The current suite focuses on unit testing business logic and validation.
- Full end-to-end browser testing has not yet been documented.
- Gemini API behavior depends on external API availability.
- Provider pricing accuracy requires separate verification.
- Production deployment testing and performance audits must be recorded separately.

---

**Project:** TokenWise — AI API Cost Optimizer