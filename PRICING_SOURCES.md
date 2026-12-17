# Pricing Sources

Last checked: **2026-12-17**. Prices are USD per 1 million tokens and represent standard text API pricing unless a row explicitly states otherwise.

## Model catalogue

| Provider | Model | Tier | Input | Output | Pricing conditions | Official source |
|---|---|---|---:|---:|---|---|
| OpenAI | GPT-6.2 Astra | Flagship | $8.00 | $40.00 | Standard | https://developers.openai.com/api/docs/pricing |
| OpenAI | GPT-6.2 Sol | Mid-tier | $2.00 | $10.00 | Standard | https://developers.openai.com/api/docs/pricing |
| OpenAI | GPT-6 Luna | Smallest | $0.10 | $0.50 | Standard | https://developers.openai.com/api/docs/pricing |
| Anthropic | Claude Fable 5.2 | Flagship | $8.00 | $40.00 | Standard | https://platform.claude.com/docs/en/about-claude/pricing |
| Anthropic | Claude Sonnet 5.5 | Mid-tier | $2.00 | $10.00 | Standard | https://platform.claude.com/docs/en/about-claude/pricing |
| Anthropic | Claude Haiku 5.5 | Smallest | $0.10 | $0.50 | Base prompt tier up to 100K tokens | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | Gemini 4 Argon | Flagship | $4.00 | $20.00 | Standard | https://ai.google.dev/gemini-api/docs/pricing |
| Google Gemini | Gemini 3.8 Flash | Mid-tier | $0.75 | $3.75 | Promotional rate through 2026-12-31 | https://ai.google.dev/gemini-api/docs/pricing |
| Google Gemini | Gemini 3.1 Flash-Lite | Smallest | $0.25 | $1.50 | Standard | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | Mistral Large 4 | Flagship | $0.70 | $2.10 | Standard | https://docs.mistral.ai/inference/pricing |
| Mistral | Mistral Small 4 | Mid-tier | $0.15 | $0.60 | Standard | https://docs.mistral.ai/inference/pricing |
| Mistral | Ministral 3 (3B) | Smallest | $0.10 | $0.10 | Standard | https://docs.mistral.ai/inference/pricing |
| DeepSeek | DeepSeek V4 Pro | Flagship | $1.32 | $3.96 | Peak; off-peak is half | https://api-docs.deepseek.com/quick_start/pricing/ |
| DeepSeek | DeepSeek V4.1 Flash | Mid-tier | $0.30 | $1.20 | Peak; off-peak is half | https://api-docs.deepseek.com/quick_start/pricing/ |
| DeepSeek | DeepSeek V4.1 Flash cache-hit | Smallest price reference | $0.006 | $1.20 | Cached-input rate, not a separate model | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq (hosted open-weight) | GPT-OSS 120B | Flagship | $0.33 | $0.71 | Hosted API | https://console.groq.com/docs/models |
| Groq (hosted open-weight) | Qwen 3.8 27B | Mid-tier | $0.80 | $4.00 | Hosted API | https://console.groq.com/docs/models |
| Groq (hosted open-weight) | GPT-OSS 20B | Smallest | $0.075 | $0.30 | Hosted API | https://console.groq.com/docs/models |

## Important conditions

- DeepSeek has time-dependent peak and off-peak pricing. The current catalogue uses peak rates for ordinary uncached requests.
- The DeepSeek cache-hit entry is a pricing reference, not a distinct model. It must not be interpreted as a normal uncached model estimate.
- Gemini 3.8 Flash has a dated promotional rate; re-check the provider page after 2026-12-31.
- Anthropic Haiku pricing depends on prompt context length.
- Provider pricing, model availability, and hosted model identifiers can change. Re-check the official pages before making purchasing decisions.
- Estimates exclude taxes, tool calls, hosting, and negotiated discounts.

## Cost formula

Input cost = monthly requests × average input tokens × input price / 1,000,000.

Output cost = monthly requests × average output tokens × output price / 1,000,000.

Total estimated cost = input cost + output cost.
