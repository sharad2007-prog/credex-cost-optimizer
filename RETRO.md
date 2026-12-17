# TokenWise — Project Retrospective

This retrospective reflects the implementation decisions, tests, and limitations recorded during the six-day assignment. It focuses on what was learned rather than presenting estimates or simulations as proven production outcomes.

## 1. What did you build, and what problem were you trying to solve?

I built TokenWise, a web application that helps developers and teams estimate the monthly cost of workloads that use large language model APIs. The problem I wanted to address is that API spending can be difficult to understand when a product has several workloads, different token volumes, and multiple model options. A single total does not explain which workload is responsible for the spend or where a possible saving might come from.

The application lets a user describe workloads, enter request and token assumptions, compare configured model prices, and explore estimated savings from strategies such as caching, batching, model routing, and committed capacity. It also includes a Gemini-powered natural-language intake flow, a manual fallback, shareable reports, and a lead-capture flow.

I deliberately kept the core cost calculation deterministic: the AI intake extracts structured inputs, but application code performs the arithmetic. This separation makes the calculation easier to test and makes it possible to review or correct extracted values. TokenWise is a decision-support prototype, not a provider billing system. Its output depends on the accuracy of user inputs and the pricing assumptions configured in the application.

## 2. What went well during development?

The strongest part of the development process was turning the cost calculation into a separate, testable module rather than mixing it into the page components. Input-token and output-token costs are calculated separately, which makes the result easier to explain and verify. I also built a recommendation layer and an optimization simulator, then added tests around important business logic.

Another positive decision was preserving a manual path when AI workload extraction is unavailable or returns unusable data. That prevents the external model from becoming a hard dependency for the main product flow. The multi-workload form and saved draft behavior also made the analyzer more useful than a one-input demonstration.

The project gained useful engineering structure as it grew: API routes handle server-side operations, validation is kept near the boundary, and environment variables are used for credentials rather than embedding secrets in client code. I used linting, TypeScript checks, automated tests, and production builds as development checks. The README screenshots and demo recording also made the product easier to review without first running it locally.

These outcomes do not mean every feature is production-ready, but they show that the core experience became a functioning, testable application rather than only a landing-page mock-up.

## 3. What were the biggest challenges, and how did you handle them?

One challenge was making cost estimates understandable when several pricing dimensions are involved. Input and output tokens can have different rates, while caching and batch processing may have separate provider-specific prices or eligibility rules. I separated the calculation logic from the UI and applied optimization assumptions sequentially so that one saving is applied to the remaining cost rather than repeatedly to the original baseline. The resulting figures are still estimates and depend on the configured assumptions.

A second challenge was integrating Gemini. Natural-language descriptions are flexible, but application logic needs predictable fields and valid values. I added a server endpoint, structured parsing, validation, input-length limits, and a manual fallback. This reinforced that model output must be treated as untrusted input, not as automatically correct data.

The Windows development environment also introduced friction because PowerShell blocked some npm and npx script commands under its execution policy. Using the Windows command wrappers, such as `npm.cmd` and `npx.cmd`, allowed me to continue without changing the machine's execution-policy settings.

Finally, I had to distinguish a working prototype from a complete production service. For example, URL-based report sharing is convenient, but it is not the same as persistent report storage. Documenting these boundaries was an important part of handling the challenges honestly.

## 4. What would you improve if you had more time?

I would first improve the accuracy and completeness of the cost model. Provider pricing changes, and features such as prompt caching and batch processing have provider-specific eligibility rules. I would maintain a dated pricing catalogue sourced directly from official provider documentation, add automated checks for stale entries, and make unsupported pricing features explicit instead of implying that every provider supports the same discount.

Second, I would strengthen recommendation quality. A cheaper model is not automatically suitable for a particular workload. I would define task-specific quality tiers using published benchmark evidence, run representative evaluations, and measure latency and failure rates. The application should show the trade-off and uncertainty behind each recommendation.

Third, I would make the report and lead workflows more robust. Reports should be stored in a database with access controls and expiration policies rather than relying only on information encoded in a URL. Lead emails should link to the exact report when appropriate, and the persistence layer should use a production-suitable database with clear retention and deletion rules.

I would also add end-to-end browser tests for the full journey, accessibility checks, and a performance audit. Finally, I would improve observability: structured logs, error tracking, and measured API usage would make it easier to understand failures and enforce a budget based on actual provider spend rather than only request reservations.

## 5. What did you learn, and what would you do differently next time?

The most important technical lesson was to separate uncertain inputs from deterministic business logic. Gemini can help convert a plain-English description into structured workload fields, but those fields need validation and user review. The cost engine should then calculate from explicit inputs and documented rates. This boundary makes the system easier to test and helps prevent an AI-generated guess from silently becoming a financial result.

I also learned that optimization claims need careful wording. A slider can demonstrate the effect of an assumed caching or routing rate, but it does not prove that a customer will achieve that saving in production. Eligibility, traffic patterns, quality requirements, and provider terms all matter. Clear assumptions are part of the product, not just a disclaimer.

On the process side, I would define the assignment checklist and data contracts before building the UI. I would create a small vertical slice first, then add tests and documentation alongside each feature rather than leaving verification and written explanations until later. I would also reserve time for deployment checks and a final review against every requirement.

Working through Git branches, pull requests, CI checks, environment configuration, and deployment issues gave me a more realistic view of web development beyond writing components. The project improved my understanding of how product decisions, backend safeguards, testing, and documentation fit together.

---

**Project:** TokenWise — AI API Cost Optimizer
