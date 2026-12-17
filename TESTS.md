# TokenWise — Testing Documentation

## Automated test suite

The repository uses Vitest for unit tests, TypeScript for static checks, ESLint for linting, and the Next.js production build for build verification.

### Current test inventory on `main`

The five test files contain **37 test cases**:

| Test file | Cases | Coverage |
|---|---:|---|
| `src/lib/cost-engine.test.ts` | 15 | Input/output cost math, zero workloads, scaling, catalogue validation, official price entries, cache-hit reference handling, provider-aware cache/batch shares, unsupported providers, invalid shares |
| `src/lib/recommendation-engine.test.ts` | 5 | Cost priority, balanced priority, quality/speed caveats, empty results |
| `src/lib/optimization-engine.test.ts` | 5 | Four sequential optimization levers, no-optimization baseline, zero baseline, invalid percentages and costs |
| `src/lib/workload-validation.test.ts` | 5 | Valid structured intake and malformed/invalid values |
| `src/lib/lead-validation.test.ts` | 7 | Email normalization, optional company, invalid email/spend band, consent, company length, non-object payload |
| **Total** | **37** | |

This is a count of test cases in the current `main` branch, not a statement of line or branch coverage. The lead-report-URL validation tests are in PR #21 and are not included in this main-branch count until that PR is merged.

## CI verification

The GitHub Actions workflow `.github/workflows/ci.yml` runs on pushes to `main` and pull requests targeting `main`. It performs:

1. `npm ci`
2. `npm run lint`
3. `npx tsc --noEmit`
4. `npm test`
5. `npm run build`

The latest main-branch CI run observed during this documentation update completed successfully. PR checks are tracked separately on their respective pull requests.

## Run locally

```bash
npm ci
npm run lint
npx tsc --noEmit
npm test
npm run build
```

On Windows PowerShell environments where script execution policy blocks npm/npx PowerShell shims, use `npm.cmd` and `npx.cmd`.

## API validation and manual checks

The workload-intake endpoint is `POST /api/parse-workload`. Its automated validation tests cover valid structured data, empty use cases, negative numbers, decimal token counts, and null or malformed responses.

A manual Gemini API request depends on a valid `GEMINI_API_KEY` and external provider availability. Do not treat a successful historical manual request as a repeatable automated integration test.

## Known limitations

- The automated suite is unit-focused; no browser-based end-to-end suite is currently documented.
- Gemini responses and provider availability depend on external services.
- Public model prices must be rechecked against provider pricing pages; unit tests validate catalogue invariants and selected documented entries, not live prices.
- No line/branch coverage percentage is claimed.
- Production behavior of external services such as Redis and Resend requires separate environment-backed verification.
