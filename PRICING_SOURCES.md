# TokenWise — Pricing Sources

## 1. Purpose

TokenWise estimates monthly LLM API costs using model-specific input and output token prices.

Pricing is stored in the application's model catalogue and expressed in USD per one million tokens.

## 2. Official Pricing References

The following official provider pages are the intended sources for pricing verification.

| Provider | Official Pricing Source |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |

## 3. Pricing Catalogue

The application currently contains these configured values:

| Model | Input ($/1M tokens) | Output ($/1M tokens) |
|---|---:|---:|
| GPT-4o | 2.50 | 10.00 |
| GPT-4o mini | 0.15 | 0.60 |
| Claude Sonnet 5.5 | 2.00 | 10.00 |
| Gemini 3.8 Flash | 0.75 | 3.75 |

**Important:** These are the values configured in the project's pricing catalogue, not a guarantee of current provider pricing. Verify model names, rates, and pricing conditions against the official provider pages before relying on estimates.

## 4. Pricing Calculation

TokenWise calculates input and output costs separately.

**Input cost:**

`(Monthly requests × input tokens per request × input price per million) / 1,000,000`

**Output cost:**

`(Monthly requests × output tokens per request × output price per million) / 1,000,000`

**Total estimated cost:**

`Input cost + Output cost`

## 5. Pricing Assumptions

- All prices are represented in USD.
- Prices are based on token usage.
- Input and output tokens are priced separately.
- Actual billing may vary due to provider-specific conditions.
- Discounts, cached input rates, batch pricing, regional pricing, and other special rates may not be represented.
- The estimate does not include taxes or other additional charges.

## 6. Verification Policy

Before updating the catalogue:

1. Open the official provider pricing page.
2. Confirm the exact model identifier.
3. Verify input and output prices.
4. Check whether special pricing conditions apply.
5. Update the catalogue and its verification date.
6. Run the automated test suite.

## 7. Limitations

Pricing can change over time. TokenWise currently uses configured pricing values rather than retrieving live prices from provider APIs.

Users should verify actual costs with their provider before making purchasing or infrastructure decisions.

---

**Project:** TokenWise — AI API Cost Optimizer