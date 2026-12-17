# TokenWise — Project Retrospective

This retrospective answers five project questions. It describes the current prototype honestly and distinguishes implemented behavior from ideas that still need validation.

## 1. What did I build, and what value is it intended to provide?

I built TokenWise, a web application that helps developers estimate monthly spending across multiple LLM workloads. A user can enter request volume and average input/output tokens manually or describe workloads in plain English for Gemini to extract structured fields. The extracted data is validated and can be reviewed and edited before calculation. The cost engine then calculates input and output costs separately using configured provider prices. Users can compare model alternatives, simulate caching, batching, routing, and committed-capacity savings, and share a report.

The main value is making an uncertain future API bill easier to reason about before deploying or scaling an AI feature. Instead of treating “AI cost” as one opaque number, TokenWise breaks it into workloads, token directions, model prices, and optimization assumptions. The deterministic calculation layer is deliberately separate from Gemini so a language model does not perform financial arithmetic. The application is a prototype, not a live billing integration: it does not ingest provider invoices, measure actual production tokens, or guarantee that a cheaper model will maintain quality. Its value proposition must therefore be presented as planning and comparison, not as proven cost reduction.

## 2. What went well during implementation?

The strongest engineering decision was separating the deterministic cost engine from natural-language extraction. That boundary made the central calculation testable and easier to explain. The application now has dedicated modules for cost calculation, recommendation logic, optimization estimates, workload validation, lead validation, and the LLM request guard. The repository contains 43 automated test cases across five test files, and the CI workflow runs linting, TypeScript, tests, and a production build.

The feature set also developed from a single workload calculator into a multi-workload tool. Users can persist analyzer drafts in local storage, compare multiple providers, review AI-extracted workload rows, inspect top-three price alternatives, see estimated savings by lever, and share a report with social metadata. The project has a public deployment and three screenshots in the README. Using feature branches and pull requests kept changes reviewable and protected the main branch during the final feature push. These are meaningful outcomes for a time-boxed internship assignment, although they do not replace user validation, load testing, or a full production security review.

## 3. What were the hardest challenges, and how did I respond?

The most difficult challenge was handling uncertainty at the boundaries: provider pricing changes, AI-generated fields may be missing or incorrect, and optimization percentages can overlap. I responded by documenting official pricing sources and conditions, validating structured AI responses, marking inferred fields, and keeping manual entry available. For savings, the engine applies each configured lever to the remaining cost in a fixed sequence rather than adding percentages against the same baseline. This avoids one common form of double counting, but it does not prove that the assumptions match a particular provider's commercial terms.

Another challenge was building a useful recommendation experience without trustworthy, comparable model-quality benchmarks. A simple cheapest-model ranking can be misleading for coding, RAG, or agentic tasks. The current interface therefore shows price alternatives and explains that tier labels are positioning guidance, not benchmark scores. The team/lead data choice is also a known trade-off: Upstash Redis was already configured for shared rate limiting and lead storage, but it is outside the assignment's named database choices. That needs a deliberate migration rather than a documentation claim that it is compliant.

## 4. What would I improve if I had more time?

I would first replace Redis lead storage with an assignment-approved durable database such as Supabase, Neon, Postgres, Cloudflare D1, or Firebase, then add retention, export, deletion, and access-control tests. I would store reports by opaque IDs instead of placing all report data in query parameters, which would make links shorter and allow revocation and retention policies. I would add browser-based end-to-end tests for the main journey: describe workloads, review extracted fields, edit a line, calculate costs, capture a lead, and open a report in a fresh browser session.

I would also create a representative, privacy-safe benchmark dataset for each task type and compare models on correctness, latency, failure rate, and cost per successful task. Until that exists, the product should not imply quality equivalence. Finally, I would measure actual AI-call cost and latency rather than rely only on a conservative reservation budget, add production error and performance monitoring, test peak traffic, verify the deployed commit, and complete three genuine customer interviews with recorded role, stage, spend range, duration, and consented quotes.

## 5. What did I learn, and what is the next step?

I learned that a working interface is only one part of a credible product. Pricing data needs provenance; AI output needs validation; estimates need visible assumptions; and a recommendation needs an explanation users can challenge. I also learned the value of small, testable modules and pull requests: changes to pricing, lead validation, and recommendations can be reviewed independently, while CI provides repeatable checks for the repository state.

The next step is not to claim that TokenWise has already saved customers money. It is to validate whether developers will use workload-level forecasts to make model and architecture decisions. I would recruit developers who personally pay for API usage, ask them to bring a recent workload and approximate bill, and observe whether TokenWise produces a useful estimate. The first success metric should be completion of a reviewed analysis, not page views. After that, I would measure whether users return, export or share a report, and act on a recommendation. Evidence from real usage should determine whether the next product investment is budget alerts, provider billing integrations, or benchmark-backed routing.
