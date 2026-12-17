# Pricing Sources

Last checked: **2026-12-17**. Prices are USD per 1 million tokens unless otherwise stated. These are reference list prices, not guaranteed invoice totals. Confirm model IDs, region, context length, discounts, caching/batch eligibility, and billing mode with the provider before making a purchasing decision.

## Configured catalogue and source checks

| Provider | Configured model | Tier label | Input | Output | Conditions / verification note | Official source |
|---|---|---|---:|---:|---|---|
| OpenAI | GPT-6.2 Astra | Flagship | $8.00 | $40.00 | Standard text rates | https://developers.openai.com/api/docs/pricing |
| OpenAI | GPT-6.2 Sol | Mid-tier | $2.00 | $10.00 | Standard text rates | https://developers.openai.com/api/docs/pricing |
| OpenAI | GPT-6 Luna | Smallest | $0.10 | $0.50 | Standard text rates | https://developers.openai.com/api/docs/pricing |
| Anthropic | Claude Fable 5.2 | Flagship | $8.00 | $40.00 | Standard base rates | https://platform.claude.com/docs/en/about-claude/pricing |
| Anthropic | Claude Sonnet 5.5 | Mid-tier | $2.00 | $10.00 | Standard base rates | https://platform.claude.com/docs/en/about-claude/pricing |
| Anthropic | Claude Haiku 5.5 | Smallest | $0.05 | $0.25 | Prompts up to 100K tokens; higher rates apply above 100K | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | Gemini 4 Carbon | Flagship | $4.00 | $20.00 | Current model; replaces Gemini 4 Argon, retired 2026-12-15 | https://ai.google.dev/gemini-api/docs/pricing |
| Google Gemini | Gemini 3.8 Flash | Mid-tier | $0.75 | $3.75 | Promotional rate through 2026-12-31; listed rate becomes $1.50/$7.50 from 2027-01-01 | https://ai.google.dev/gemini-api/docs/pricing |
| Google Gemini | Gemini 3.5 Flash-Lite | Smallest | $0.30 | $2.50 | Standard text rates; cached input and multimodal rates differ | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | Mistral Large 4 | Flagship | $0.70 | $2.10 | Standard | https://docs.mistral.ai/inference/pricing |
| Mistral | Mistral Small 4 | Mid-tier | $0.15 | $0.60 | Standard | https://docs.mistral.ai/inference/pricing |
| Mistral | Ministral 3 (3B) | Smallest | $0.10 | $0.10 | Standard | https://docs.mistral.ai/inference/pricing |
| DeepSeek | DeepSeek V4 Pro | Flagship | $1.32 | $3.96 | Peak rates; off-peak rates are half | https://api-docs.deepseek.com/quick_start/pricing/ |
| DeepSeek | DeepSeek V4.1 Flash | Mid-tier | $0.30 | $1.20 | Peak cache-miss rates; off-peak rates are half; current API model alias is `deepseek-flash` | https://api-docs.deepseek.com/quick_start/pricing/ |
| DeepSeek | DeepSeek V4.1 Flash cache-hit reference | Price reference only | $0.006 | $1.20 | Cache-hit input rate; not a separate model or ordinary input rate | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | GPT-OSS 120B (hosted) | Flagship | $0.33 | $0.71 | Hosted Groq API | https://console.groq.com/docs/models |
| Groq | Qwen 3.8 27B (hosted) | Mid-tier | $0.80 | $4.00 | Hosted Groq API | https://console.groq.com/docs/models |
| Groq | GPT-OSS 20B (hosted) | Smallest | $0.17 | $0.36 | Hosted Groq API | https://console.groq.com/docs/models |

## Pricing corrections and interpretation

- **Gemini 4:** Google’s current pricing page identifies Gemini 4 Carbon at $4/$20 per million standard input/output tokens. Gemini 4 Argon is no longer the active catalogue entry; it was retired on 2026-12-15. The application now lists Carbon.
- **Gemini 3.5 Flash-Lite:** the official page lists $0.30 input and $2.50 output per million standard text tokens. The previous catalogue entry was corrected from Gemini 3.1 Flash-Lite to Gemini 3.5 Flash-Lite.
- **Anthropic Haiku 5.5:** the official base rate for prompts up to 100K tokens is $0.05 input and $0.25 output per million tokens. The higher prompt-length tier is $0.25/$1.25.
- **DeepSeek:** peak cache-miss rates are $0.30/$1.20 for Flash and $1.32/$3.96 for V4 Pro. Cache-hit input rates are separately listed by DeepSeek; the cache-hit row is not a separate model. DeepSeek's current Flash API alias is `deepseek-flash`; time-of-day pricing means the simple base calculator may overstate or understate actual cost.
- **Gemini 3.8 Flash:** the promotional $0.75/$3.75 rate ends on 2026-12-31. The announced rate from 2027-01-01 is $1.50/$7.50. Re-check immediately after the change date.
- **Groq GPT-OSS 20B:** the current model catalogue lists $0.17/$0.36 per million tokens. The older $0.075/$0.30 values should not be reused.
- The tier labels in this table describe the project's configured comparison buckets; they are not provider-certified quality rankings.
- The catalogue is a snapshot. Prices and model availability can change, and provider pricing pages may distinguish region, prompt length, caching, batch, priority, or other modes.

## Sources reviewed

- OpenAI API pricing: https://developers.openai.com/api/docs/pricing
- Anthropic model pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Gemini API pricing: https://ai.google.dev/gemini-api/docs/pricing
- Mistral API pricing: https://docs.mistral.ai/inference/pricing
- DeepSeek models and pricing: https://api-docs.deepseek.com/quick_start/pricing/
- Groq supported models and pricing: https://console.groq.com/docs/models

## Cost formula

Input cost = monthly requests × average input tokens × input price / 1,000,000.

Output cost = monthly requests × average output tokens × output price / 1,000,000.

Total estimated cost = input cost + output cost.

The basic calculator applies the listed input and output rates to all tokens. It does not automatically apply time-dependent DeepSeek rates, long-context tiers, provider-specific prompt caching, batch discounts, regional uplifts, tool charges, taxes, or negotiated discounts unless a separate calculation explicitly models that condition.
