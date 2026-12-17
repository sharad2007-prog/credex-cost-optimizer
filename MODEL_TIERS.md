# TokenWise — Model Tiers and Task Guidance

## 1. Purpose and scope

TokenWise groups its configured model catalogue into **flagship**, **mid-tier**, and **smallest** price/positioning buckets. These are practical comparison labels, not provider-certified quality levels. A lower-priced model is not automatically suitable for every task, and a flagship label is not proof that a model will perform best on a particular prompt.

The application compares estimated token costs. It does not currently run a standardized quality benchmark or collect live latency measurements. The task guidance below is therefore an evaluation plan, not a claim that one named model has won a benchmark.

## 2. Configured catalogue and tier rationale

| Provider | Flagship bucket | Mid-tier bucket | Smallest bucket / reference | Evidence and placement rationale |
|---|---|---|---|---|
| OpenAI | GPT-6.2 Astra | GPT-6.2 Sol | GPT-6 Luna | Official OpenAI price sheet: Astra $8/$40, Sol $2/$10, Luna $0.10/$0.50 per million input/output tokens. Buckets reflect configured price/positioning, not measured quality. |
| Anthropic | Claude Fable 5.2 | Claude Sonnet 5.5 | Claude Haiku 5.5 | Official Anthropic pricing sheet: Fable $8/$40, Sonnet $2/$10, Haiku $0.05/$0.25 (up to 100K prompt tokens). Buckets reflect configured price/positioning, not a quality score. |
| Google Gemini | Gemini 4 Carbon | Gemini 3.8 Flash | Gemini 3.5 Flash-Lite | Official Google pricing and model descriptions: Carbon is described as its most capable reasoning model; Flash is a general multimodal model; Flash-Lite is described as cost-efficient for high-volume tasks. Prices are $4/$20, $0.75/$3.75 promo, and $0.30/$2.50 respectively. |
| Mistral | Mistral Large 4 | Mistral Small 4 | Ministral 3 (3B) | Official Mistral model/pricing catalogue. Buckets reflect configured model size and price positioning; TokenWise has not benchmarked quality. |
| DeepSeek | DeepSeek V4 Pro | DeepSeek V4.1 Flash | V4.1 Flash cache-hit price reference* | Official DeepSeek pricing distinguishes Pro and Flash pricing. The cache-hit row is a billing case, not a third model; it is excluded from selectable recommendations. |
| Groq-hosted open-weight | GPT-OSS 120B | Qwen 3.8 27B | GPT-OSS 20B | Official Groq hosted model catalogue and pricing. Buckets reflect hosted model size/price positioning only; no independent quality comparison has been run. |

*The DeepSeek cache-hit entry is a pricing reference, not a separate model tier to recommend as a distinct model. Cached input has different billing from cache-miss input. See `PRICING_SOURCES.md`.*

## 3. Task-specific evaluation guidance

| Workload type | First evaluation focus | Candidate tier to test first | What to verify before routing |
|---|---|---|---|
| Chat / customer support | Answer correctness, policy adherence, tone, and escalation behavior | Mid-tier; test flagship for difficult or high-risk cases | Human-reviewed answer quality, refusal behavior, and fallback rate |
| Classification / extraction | Exact field accuracy, schema validity, and consistency | Smallest, then mid-tier if errors exceed tolerance | Precision/recall on labelled examples, malformed outputs, and edge cases |
| Summarization | Coverage of key facts, omissions, and hallucinations | Smallest or mid-tier depending on source complexity | Human-rated factual coverage and output length |
| Code generation | Tests passed, correctness, security, and ability to handle repository context | Mid-tier; include flagship in a controlled comparison for complex tasks | Unit-test pass rate, review findings, and repair iterations |
| RAG / Q&A | Groundedness, citation correctness, and answer abstention when context is insufficient | Mid-tier as a baseline; compare smaller and flagship candidates | Retrieval quality, citation support, grounded-answer accuracy |
| Agentic / multi-step | End-to-end task success, tool-call correctness, recovery, and total run cost | Mid-tier baseline; test flagship for complex workflows | Success rate across repeated runs, tool errors, retries, latency, and total tokens |

These are evaluation starting points only. They do not assert that a specific provider or model has demonstrated superior quality for the task.

## 4. Recommended evaluation method

Before moving traffic to a cheaper model:

1. Build a representative test set from real, privacy-safe workload examples.
2. Define task-specific pass/fail criteria before comparing models.
3. Run the same prompts and relevant context through each candidate.
4. Score correctness, schema validity, groundedness, and safety as applicable.
5. Record latency and total input/output tokens across repeated runs.
6. Compare total cost per successful task, not only cost per million tokens.
7. Keep a fallback path and re-run the evaluation after model or prompt changes.

For classification and extraction, exact-match or field-level precision/recall can be useful. For RAG, evaluate whether each answer is supported by its retrieved evidence. For coding and agents, use task completion and test outcomes rather than subjective impressions alone.

## 5. Recommendation logic and limitations

- **Cost priority:** favors lower estimated cost among the configured candidates.
- **Balanced priority:** uses the application's configured recommendation logic; it is not a measured quality/cost frontier.
- **Quality priority:** cannot establish an objectively best model because standardized task benchmarks are not implemented.
- **Speed priority:** cannot establish an objectively fastest model because live latency measurements are not implemented.

Configured prices can become stale. Provider-specific pricing conditions—including cache hits, batch processing, long-context tiers, peak/off-peak schedules, region, and hosted-provider differences—may not be fully reflected in a simple base-rate comparison. Refer to `PRICING_SOURCES.md` for the pricing snapshot and caveats.

## 6. References

- OpenAI pricing and model catalogue: https://developers.openai.com/api/docs/pricing
- Anthropic pricing and model catalogue: https://platform.claude.com/docs/en/about-claude/pricing
- Google Gemini pricing and model descriptions: https://ai.google.dev/gemini-api/docs/pricing
- Mistral pricing and model catalogue: https://docs.mistral.ai/inference/pricing
- DeepSeek models and pricing: https://api-docs.deepseek.com/quick_start/pricing/
- Groq hosted models and pricing: https://console.groq.com/docs/models

Provider pages support the listed model availability, pricing, and broad capability descriptions. TokenWise has not independently benchmarked the listed models, so no provider-specific quality superiority is claimed.

---

**Project:** TokenWise — AI API Cost Optimizer
