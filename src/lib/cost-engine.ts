export type ModelPricing = {
  id: string;
  name: string;
  inputPrice: number; // USD per 1M input tokens
  outputPrice: number; // USD per 1M output tokens
  sourceUrl: string;
  lastVerified: string;
};

export const modelPricing: ModelPricing[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    inputPrice: 2.5,
    outputPrice: 10,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-13",
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    inputPrice: 0.15,
    outputPrice: 0.6,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-13",
  },
  {
    id: "claude-sonnet",
    name: "Claude Sonnet 5.5",
    inputPrice: 2,
    outputPrice: 10,
    sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
    lastVerified: "2026-12-13",
  },
  {
    id: "gemini-flash",
    name: "Gemini 3.8 Flash",
    inputPrice: 0.75,
    outputPrice: 3.75, // intro rate through 31 Dec 2026; $1.50 / $7.50 from 1 Jan 2027
    sourceUrl: "https://ai.google.dev/pricing",
    lastVerified: "2026-12-13",
  },
];

export function calculateMonthlyCost(
  requests: number,
  inputTokens: number,
  outputTokens: number,
  pricing: ModelPricing
) {
  const inputCost = (requests * inputTokens * pricing.inputPrice) / 1_000_000;
  const outputCost =
    (requests * outputTokens * pricing.outputPrice) / 1_000_000;

  return {
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}