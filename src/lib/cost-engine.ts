export type ModelPricing = {
  id: string;
  name: string;
  provider: string;
  tier: "flagship" | "mid-tier" | "smallest";
  inputPrice: number; // USD per 1M input tokens
  outputPrice: number; // USD per 1M output tokens
  sourceUrl: string;
  lastVerified: string;
  pricingNote?: string;
  isReferenceOnly?: boolean;
  cachedInputPrice?: number;
  batchInputPrice?: number;
  batchOutputPrice?: number;
};

const checked = "2026-12-17";

export const modelPricing: ModelPricing[] = [
  { id: "gpt-6-2-astra", name: "GPT-6.2 Astra", provider: "OpenAI", tier: "flagship", inputPrice: 8, outputPrice: 40, sourceUrl: "https://developers.openai.com/api/docs/pricing", lastVerified: checked },
  { id: "gpt-6-2-sol", name: "GPT-6.2 Sol", provider: "OpenAI", tier: "mid-tier", inputPrice: 2, outputPrice: 10, cachedInputPrice: 0.1, batchInputPrice: 1, batchOutputPrice: 5, sourceUrl: "https://developers.openai.com/api/docs/pricing", lastVerified: checked },
  { id: "gpt-6-luna", name: "GPT-6 Luna", provider: "OpenAI", tier: "smallest", inputPrice: 0.1, outputPrice: 0.5, cachedInputPrice: 0.01, batchInputPrice: 0.05, batchOutputPrice: 0.25, sourceUrl: "https://developers.openai.com/api/docs/pricing", lastVerified: checked },

  { id: "claude-fable-5-2", name: "Claude Fable 5.2", provider: "Anthropic", tier: "flagship", inputPrice: 8, outputPrice: 40, sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing", lastVerified: checked },
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", provider: "Anthropic", tier: "mid-tier", inputPrice: 2, outputPrice: 10, sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing", lastVerified: checked },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", provider: "Anthropic", tier: "smallest", inputPrice: 0.05, outputPrice: 0.25, sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing", lastVerified: checked, pricingNote: "Base rate for prompts up to 100K tokens; higher rates apply above 100K tokens." },

  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", provider: "Google Gemini", tier: "flagship", inputPrice: 4, outputPrice: 20, sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing", lastVerified: checked, pricingNote: "Replaces Gemini 4 Argon, retired on 2026-12-15." },
  { id: "gemini-3-8-flash", name: "Gemini 3.8 Flash", provider: "Google Gemini", tier: "mid-tier", inputPrice: 0.75, outputPrice: 3.75, sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing", lastVerified: checked, pricingNote: "Promotional rate through 2026-12-31; listed rate changes from 2027-01-01." },
  { id: "gemini-3-5-flash-lite", name: "Gemini 3.5 Flash-Lite", provider: "Google Gemini", tier: "smallest", inputPrice: 0.3, outputPrice: 2.5, sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing", lastVerified: checked, pricingNote: "Standard text input/output rates; multimodal and caching rates differ." },

  { id: "mistral-large-4", name: "Mistral Large 4", provider: "Mistral", tier: "flagship", inputPrice: 0.7, outputPrice: 2.1, sourceUrl: "https://docs.mistral.ai/inference/pricing", lastVerified: checked },
  { id: "mistral-small-4", name: "Mistral Small 4", provider: "Mistral", tier: "mid-tier", inputPrice: 0.15, outputPrice: 0.6, sourceUrl: "https://docs.mistral.ai/inference/pricing", lastVerified: checked },
  { id: "ministral-3-3b", name: "Ministral 3 (3B)", provider: "Mistral", tier: "smallest", inputPrice: 0.1, outputPrice: 0.1, sourceUrl: "https://docs.mistral.ai/inference/pricing", lastVerified: checked },

  { id: "deepseek-v4-pro", name: "DeepSeek V4 Pro", provider: "DeepSeek", tier: "flagship", inputPrice: 1.32, outputPrice: 3.96, sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/", lastVerified: checked, pricingNote: "Peak rate. Off-peak rate is half; actual cost depends on request time." },
  { id: "deepseek-v4-flash", name: "DeepSeek V4.1 Flash", provider: "DeepSeek", tier: "mid-tier", inputPrice: 0.3, outputPrice: 1.2, sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/", lastVerified: checked, pricingNote: "API model alias: deepseek-flash. Peak rate; off-peak rate is half, and actual cost depends on request time." },
  { id: "deepseek-v4-flash-cache", name: "DeepSeek V4.1 Flash (cache-hit rate)", provider: "DeepSeek", tier: "smallest", inputPrice: 0.006, outputPrice: 1.2, sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/", lastVerified: checked, isReferenceOnly: true, pricingNote: "Cache-hit input rate; not an independent model. Included for reference only." },

  { id: "groq-gpt-oss-120b", name: "GPT-OSS 120B (Groq)", provider: "Groq · hosted open-weight", tier: "flagship", inputPrice: 0.33, outputPrice: 0.71, sourceUrl: "https://console.groq.com/docs/models", lastVerified: checked },
  { id: "groq-qwen-3-8-27b", name: "Qwen 3.8 27B (Groq)", provider: "Groq · hosted open-weight", tier: "mid-tier", inputPrice: 0.8, outputPrice: 4, sourceUrl: "https://console.groq.com/docs/models", lastVerified: checked },
  { id: "groq-gpt-oss-20b", name: "GPT-OSS 20B (Groq)", provider: "Groq · hosted open-weight", tier: "smallest", inputPrice: 0.17, outputPrice: 0.36, sourceUrl: "https://console.groq.com/docs/models", lastVerified: checked },
];

export const selectableModelPricing = modelPricing.filter((model) => !model.isReferenceOnly);

export function calculateMonthlyCost(
  requests: number,
  inputTokens: number,
  outputTokens: number,
  pricing: ModelPricing
) {
  const inputCost = (requests * inputTokens * pricing.inputPrice) / 1_000_000;
  const outputCost = (requests * outputTokens * pricing.outputPrice) / 1_000_000;
  return { inputCost, outputCost, totalCost: inputCost + outputCost };
}


export type WorkloadOptimizationInput = {
  requests: number;
  inputTokens: number;
  outputTokens: number;
  repeatedPrefixShare: number;
  batchEligibleShare: number;
  pricing: ModelPricing;
};

export function calculateProviderAwareSavings(input: WorkloadOptimizationInput) {
  const { requests, inputTokens, outputTokens, repeatedPrefixShare, batchEligibleShare, pricing } = input;
  const percentages = [repeatedPrefixShare, batchEligibleShare];
  if (![requests, inputTokens, outputTokens].every((v) => Number.isSafeInteger(v) && v > 0) ||
      !percentages.every((v) => Number.isFinite(v) && v >= 0 && v <= 100)) {
    throw new Error("Workload values must be positive whole numbers and shares must be between 0 and 100.");
  }

  const baseline = calculateMonthlyCost(requests, inputTokens, outputTokens, pricing).totalCost;
  const batchShare = pricing.batchInputPrice !== undefined && pricing.batchOutputPrice !== undefined
    ? batchEligibleShare / 100 : 0;
  const nonBatchShare = 1 - batchShare;
  const batchSavings = requests * batchShare * (
    inputTokens * (pricing.inputPrice - (pricing.batchInputPrice ?? pricing.inputPrice)) +
    outputTokens * (pricing.outputPrice - (pricing.batchOutputPrice ?? pricing.outputPrice))
  ) / 1_000_000;

  // Apply caching only to non-batched traffic to prevent overlapping discounts.
  const cacheShare = pricing.cachedInputPrice !== undefined
    ? (repeatedPrefixShare / 100) * nonBatchShare : 0;
  const cachingSavings = requests * inputTokens * cacheShare *
    (pricing.inputPrice - (pricing.cachedInputPrice ?? pricing.inputPrice)) / 1_000_000;

  return {
    baselineCost: baseline,
    cachingSavings,
    batchingSavings: batchSavings,
    totalSavings: cachingSavings + batchSavings,
    estimatedCostAfterProviderDiscounts: Math.max(0, baseline - cachingSavings - batchSavings),
    cachingSupported: pricing.cachedInputPrice !== undefined,
    batchingSupported: pricing.batchInputPrice !== undefined && pricing.batchOutputPrice !== undefined,
    note: "Cache savings apply to repeated-prefix input tokens on non-batched traffic; batch savings apply only to batch-eligible traffic. Provider features without verified catalogue rates are not discounted.",
  };
}
