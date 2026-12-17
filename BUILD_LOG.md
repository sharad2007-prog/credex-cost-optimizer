# TokenWise — Build Log

This log summarizes the six-day assignment build. It records implementation work that is reflected in the project history and documentation. Exact daily working hours were not tracked, so they are marked as **not recorded** rather than estimated after the fact.

## Day 1 — Project setup and core experience
- Set up the Next.js application, TypeScript, Tailwind CSS, and the initial project structure.
- Built the TokenWise landing page and connected it to the analyzer.
- Established the initial user flow for describing AI API workloads.
- **Hours:** Not recorded.

## Day 2 — Cost calculation and model recommendations
- Implemented deterministic monthly cost calculations with separate input-token and output-token costs.
- Added model pricing entries and comparison logic.
- Built the recommendation engine around the selected optimization priority.
- Added automated tests for cost calculations and recommendation behavior.
- **Hours:** Not recorded.

## Day 3 — Workload analysis and optimization
- Expanded the analyzer to support multiple workload lines and workload-specific inputs.
- Added task type, quality preference, request volume, token volume, and optimization assumptions.
- Implemented sequential savings estimates for caching, batching, model routing, and committed capacity to avoid applying each percentage to the original baseline.
- Added validation and tests around optimization calculations.
- **Hours:** Not recorded.

## Day 4 — AI intake, persistence, and shareable reports
- Integrated Gemini-powered natural-language workload intake with structured response validation and a manual-entry fallback.
- Added workload draft persistence so inputs can be restored after reload.
- Implemented shareable report routes and report presentation.
- Added input limits and safeguards around AI intake requests.
- **Hours:** Not recorded.

## Day 5 — Lead capture, email, and security
- Implemented lead capture fields for email, optional company, role, and monthly spend band.
- Connected lead storage and transactional email handling.
- Added server-side validation, abuse controls, and a daily AI-request budget guard.
- Improved error handling and status feedback for email submission.
- **Hours:** Not recorded.

## Day 6 — Testing, documentation, and submission preparation
- Updated project documentation, including setup instructions, architecture, pricing notes, and customer conversations.
- Added three product screenshots to the README and prepared a demo-video link on a documentation branch.
- Completed and merged the customer-interview documentation corrections.
- Reviewed the application through local and deployed workflows and recorded the available automated verification results.
- **Hours:** Not recorded.

## Day off / time not worked
No full day off is confirmed in the available project record. A day-off entry is therefore not invented. Exact daily hours and any partial breaks were not tracked.

## Verification recorded during development
- Automated tests: 23 passed in the recorded verification snapshot.
- TypeScript check: passed.
- ESLint: passed.
- Production build: passed.
- Gemini workload extraction: successfully tested.

These are the results recorded during development; they should be rerun against the final submitted commit before submission.

## Limitations acknowledged
- Optimization strategies are estimates and do not execute provider-side changes.
- Model quality and latency are not independently benchmarked by the application.
- Shareable report data is encoded in the report URL rather than stored as a full persistent report record.
- Pricing data requires ongoing verification against provider pricing pages.

---

**Project:** TokenWise — AI API Cost Optimizer
