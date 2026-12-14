
import { describe, it, expect } from "vitest";
import { getRecommendation } from "./recommendation-engine";

const results = [
  { name: "GPT-4o", totalCost: 750 },
  { name: "GPT-4o mini", totalCost: 45 },
  { name: "Claude Sonnet 5.5", totalCost: 700 },
  { name: "Gemini 3.8 Flash", totalCost: 262.5 },
];

describe("getRecommendation", () => {
  it("recommends the cheapest model for cost priority", () => {
    const result = getRecommendation("cost", results);

    expect(result.recommendedModel).toBe("GPT-4o mini");
  });

  it("returns the cheapest option with a quality caveat for balanced priority", () => {
    const result = getRecommendation("balanced", results);

    expect(result.recommendedModel).toBe("GPT-4o mini");
    expect(result.reason).toContain("Validate its response quality");
  });

  it("does not invent a quality ranking", () => {
    const result = getRecommendation("quality", results);

    expect(result.recommendedModel).toBeNull();
    expect(result.reason).toContain("Quality cannot be ranked");
  });

  it("does not invent a speed ranking", () => {
    const result = getRecommendation("speed", results);

    expect(result.recommendedModel).toBeNull();
    expect(result.reason).toContain("Latency data is not available");
  });

  it("handles an empty result list", () => {
    const result = getRecommendation("cost", []);

    expect(result.recommendedModel).toBeNull();
  });
});
