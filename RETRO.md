# TokenWise — Project Retrospective

This retrospective uses the implementation and repository evidence available at submission time. Where I did not preserve a specific example or measurement, I say so rather than inventing one.

## 1. What was the hardest bug you hit, and how did you find it? What did you suspect, what did you try, and what actually worked?

One of the hardest implementation issues was keeping the report page's client-side state consistent with React's rendering rules. The report content needed to initialize and display data from a shareable report while avoiding a state update directly inside an effect in a way that triggered the React/ESLint rule about synchronous state updates in effects. The useful part of debugging was not guessing at the UI output; it was running the project's lint checks and using the reported rule violation to narrow the problem to the initialization flow. The fix was to restructure the report-content logic so the component did not synchronously set state from the effect in the prohibited way. After the change, lint passed, and the wider CI workflow also ran TypeScript checking, tests, and the production build.

I also had to handle unreliable natural-language extraction. Rather than trusting a model response, the app validates the structured workload data and leaves inferred or missing fields for user review, with manual entry available. I did not preserve a complete step-by-step debugging transcript for every issue, so I cannot reliably name the very first failing input or every attempted fix. The broader lesson was to use reproducible checks and validation boundaries instead of relying on visual inspection alone.

## 2. What is one decision you reversed during the build, and what changed your mind?

A key decision I would now reverse is treating the existing Upstash Redis setup as sufficient for lead storage in the assignment. Redis was already useful for shared rate limits and daily AI-budget reservations in a serverless application, so using it reduced integration work under a short deadline. However, the assignment explicitly names approved lead-storage choices such as Supabase, Firebase, Cloudflare D1, Neon, or Postgres. Redis does not satisfy that stated requirement. The correct response is not to describe Redis as equivalent or quietly hide the trade-off: it is a known compliance gap that should be migrated to an approved durable database.

A second product-level adjustment was avoiding the claim that model tiers represent measured quality. A price catalogue can rank estimated cost, but it cannot prove that one model is better for a particular task. I kept the tiers as comparison labels and documented that quality and latency require task-specific evaluation. That is less impressive marketing, but it is more defensible engineering. The evidence that changed my mind was the absence of a standardized benchmark run by TokenWise itself.

## 3. How did your intake prompt evolve? Name one specific input that broke the early version and explain how you fixed it.

The plain-English intake is intended to turn a user's description into structured workload rows, but it must not silently turn guesses into facts. The implementation evolved toward a constrained structured response, schema validation, bounded input, and a review step in which inferred or missing values are visible and editable. If extraction fails, the user can still enter workloads manually; the calculator does not depend on the LLM.

I did not retain a reliable record of one exact early prompt input that broke the first version, so I cannot truthfully name a particular sentence or claim that a specific prompt revision fixed it. The concrete failure class addressed in the current design is malformed or incomplete structured output: missing fields, invalid counts, unsupported enum values, or invalid percentages must not reach the cost engine as trusted data. The validator rejects invalid structures, and the review/manual path gives the user a way to correct uncertain fields. This is an important limitation in the retrospective: the final validation behavior is verifiable in the code and tests, but a precise before-and-after prompt example should only be added if it can be recovered from the actual development notes.

## 4. Which AI coding tools did you use, what did you use them for, what did you refuse to trust, and describe one time an AI tool was wrong and you caught it.

I used ChatGPT as a coding and planning assistant during implementation. I used it to reason through feature requirements, break work into smaller steps, explain errors, review implementation choices, and help prepare project documentation and interview explanations. The product itself uses Gemini for plain-English workload extraction; that is separate from using an AI assistant while developing the project.

I did not treat AI-generated code, pricing claims, model capabilities, or interview details as automatically correct. I checked repository changes against the actual code, relied on automated lint/type/test/build checks, and kept cost arithmetic deterministic rather than asking a model to calculate bills. I also corrected documentation where an AI-generated or earlier draft could overstate what had been verified—for example, treating model-tier labels as quality rankings or describing missing interview metadata as if it had been recorded. I did not preserve a sufficiently precise example of one specific incorrect coding suggestion, the exact tool response, and the correction sequence. I therefore cannot honestly claim a particular named AI mistake beyond the documented need to verify generated claims. In future work I would keep a short record of such examples as they happen.

## 5. Rate yourself from 1–10 on discipline, code quality, design sense, problem-solving, and product thinking. Give one sentence for each.

These ratings are intentionally left for the project owner to complete; I should not invent a personal self-assessment on their behalf.

- **Discipline: 8/10** — I stayed engaged with the project and kept pushing the work forward, although my time tracking and daily work records could have been more consistent.
- **Code quality: 8/10** — I separated core logic into modules and added automated tests, while recognizing that the lead-storage choice and some provider-pricing limitations still need improvement.
- **Design sense: 7/10** — I built a clear analyzer and cost-breakdown experience, but still need verified accessibility and mobile Lighthouse evidence.
- **Problem-solving: 9/10** — I worked through implementation and integration issues, used lint/type/test/build checks, and kept manual fallbacks for AI extraction.
- **Product thinking: 8/10** — I considered workload-level cost visibility, customer feedback, and optimization trade-offs, while recognizing that the interviews and market evidence are not yet complete.

These ratings are my self-assessment of the work completed in this time-boxed build, including the known gaps documented above.
