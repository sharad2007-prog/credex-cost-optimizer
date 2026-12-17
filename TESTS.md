# TokenWise — Testing Documentation

## Automated test inventory

The current `main` branch contains five Vitest test files and **43 test cases**:

| Test file | Cases | What is covered |
|---|---:|---|
| `src/lib/cost-engine.test.ts` | 15 | Input/output cost arithmetic, zero workloads, scaling, catalogue/pricing validation, cache-hit reference handling, provider-aware cache/batch shares, unsupported providers, invalid shares |
| `src/lib/recommendation-engine.test.ts` | 5 | Cost priority, balanced priority, quality/speed caveats, empty results |
| `src/lib/optimization-engine.test.ts` | 5 | Sequential optimization levers, no-optimization baseline, zero baseline, invalid percentages and costs |
| `src/lib/workload-validation.test.ts` | 9 | Valid structured workload input and malformed/invalid values |
| `src/lib/lead-validation.test.ts` | 9 | Email normalization, optional company, invalid email/spend band, consent, company length, non-object payload |
| **Total** | **43** | |

The count is the number of declared test cases, not line or branch coverage. The lead report-URL checks are included in the current main test count only to the extent they exist in the merged lead-validation test file; check that file if the implementation changes.

## Cost-engine minimum coverage

The cost-engine suite has 15 test cases, exceeding the assignment's minimum of five. It covers the separate input/output formula, zero usage, proportional scaling, catalogue validation and provider-specific pricing references. The optimization suite covers sequential discounts so the same baseline dollars are not counted repeatedly as independent savings. Provider-aware caching/batching tests cover supported and unsupported configurations.

## LLM input validation

The workload-validation suite has five cases, exceeding the assignment's minimum of two validation tests. It exercises valid structured data and rejects invalid or malformed values such as blank use cases, negative values, fractional token counts, and null/malformed responses. The parser API also caps descriptions and validates the model response before returning data.

## CI pipeline

`.github/workflows/ci.yml` runs on pushes to `main` and pull requests targeting `main`:

1. `npm ci`
2. `npm run lint`
3. `npx tsc --noEmit`
4. `npm test`
5. `npm run build`

A successful CI run is evidence for that exact commit only. Check the latest `main` workflow run before submission; do not rely on an earlier green run after further code changes.

## Run locally

```bash
npm ci
npm run lint
npx tsc --noEmit
npm test
npm run build
```

On Windows PowerShell, use `npm.cmd` and `npx.cmd` if execution policy blocks the PowerShell shims.

## Manual verification

- Test AI intake with a valid Gemini key and Upstash credentials; review every extracted/defaulted field.
- Test manual entry with no AI credentials to confirm the manual path remains usable.
- Add, edit, remove, and reload multiple workloads to verify browser persistence.
- Generate a report and open the share URL in a private/incognito window.
- Check the report's Open Graph/Twitter metadata using a metadata inspector.
- Submit a lead with and without an optional report URL; verify the email only when Resend is configured with an eligible sender.
- Verify rate-limit and daily-budget rejection paths in a non-production test environment.

These are manual test instructions, not claims that every check has been executed in the current session.

## Limitations

- The suite is unit-focused; no browser-based end-to-end suite is documented.
- Live Gemini behavior depends on credentials and external provider availability.
- No automated price-fetcher test proves that catalogue values remain current after the documented check date.
- No 10,000-report/day load test is currently documented.
