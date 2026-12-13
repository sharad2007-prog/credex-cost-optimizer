
export type ModelPricing = {
  id: string;
  name: string;
  inputPrice: number;
  outputPrice: number;
};

export const modelPricing: ModelPricing[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    inputPrice: 2.5,
    outputPrice: 10,
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    inputPrice: 0.15,
    outputPrice: 0.6,
  },
  {
    id: "claude-sonnet",
    name: "Claude Sonnet 5.5",
    inputPrice: 2,
    outputPrice: 10,
  },
  {
    id: "gemini-flash",
    name: "Gemini 3.8 Flash",
    inputPrice: 0.75,
    outputPrice: 1.875,
  },
];

export function calculateMonthlyCost(
  requests: number,
  inputTokens: number,
  outputTokens: number,
  pricing: ModelPricing
) {
  const inputCost =
    (requests * inputTokens * pricing.inputPrice) / 1_000_000;

  const outputCost =
    (requests * outputTokens * pricing.outputPrice) / 1_000_000;

  return {
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}
