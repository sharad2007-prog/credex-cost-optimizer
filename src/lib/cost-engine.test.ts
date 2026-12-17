import { describe, it, expect } from "vitest";
import { modelPricing, selectableModelPricing, calculateMonthlyCost, calculateProviderAwareSavings } from "./cost-engine";

const get = (id: string) => {
  const model = modelPricing.find((item) => item.id === id);
  if (!model) throw new Error(`Model pricing not found: ${id}`);
  return model;
};

describe("calculateMonthlyCost", () => {
  it("calculates GPT-6.2 Sol cost correctly", () => {
    const r = calculateMonthlyCost(100000, 1000, 500, get("gpt-6-2-sol"));
    expect(r.inputCost).toBeCloseTo(200);
    expect(r.outputCost).toBeCloseTo(500);
    expect(r.totalCost).toBeCloseTo(700);
  });

  it("calculates GPT-6 Luna cost correctly", () => {
    const r = calculateMonthlyCost(100000, 1000, 500, get("gpt-6-luna"));
    expect(r.inputCost).toBeCloseTo(10);
    expect(r.outputCost).toBeCloseTo(25);
    expect(r.totalCost).toBeCloseTo(35);
  });

  it("calculates Claude Sonnet 5.5 cost correctly", () => {
    const r = calculateMonthlyCost(100000, 1000, 500, get("claude-sonnet-5-5"));
    expect(r.totalCost).toBeCloseTo(700);
  });

  it("calculates Gemini 3.8 Flash cost correctly", () => {
    const r = calculateMonthlyCost(100000, 1000, 500, get("gemini-3-8-flash"));
    expect(r.inputCost).toBeCloseTo(75);
    expect(r.outputCost).toBeCloseTo(187.5);
    expect(r.totalCost).toBeCloseTo(262.5);
  });

  it("returns zero cost for zero requests", () => {
    const r = calculateMonthlyCost(0, 1000, 500, get("gpt-6-2-sol"));
    expect(r.totalCost).toBe(0);
  });

  it("total equals input cost plus output cost", () => {
    const r = calculateMonthlyCost(12345, 777, 333, get("gpt-6-2-sol"));
    expect(r.totalCost).toBeCloseTo(r.inputCost + r.outputCost);
  });

  it("scales linearly with request volume", () => {
    const a = calculateMonthlyCost(1000, 1000, 500, get("gpt-6-2-sol"));
    const b = calculateMonthlyCost(2000, 1000, 500, get("gpt-6-2-sol"));
    expect(b.totalCost).toBeCloseTo(a.totalCost * 2);
  });
});

describe("modelPricing catalogue", () => {
  it("keeps cache-hit reference rates out of selectable model options", () => {
    expect(modelPricing.find((model) => model.id === "deepseek-v4-flash-cache")?.isReferenceOnly).toBe(true);
    expect(selectableModelPricing.some((model) => model.id === "deepseek-v4-flash-cache")).toBe(false);
    expect(selectableModelPricing.some((model) => model.id === "deepseek-v4-flash")).toBe(true);
  });

  it("has unique ids and positive prices with sources", () => {
    const ids = modelPricing.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const m of modelPricing) {
      expect(m.inputPrice).toBeGreaterThan(0);
      expect(m.outputPrice).toBeGreaterThan(0);
      expect(m.sourceUrl).toMatch(/^https:\/\//);
    }
  });
});


  it("uses the official Claude Haiku 5.5 base rates", () => {
    const model = get("claude-haiku-5-5");
    expect(model.inputPrice).toBe(0.05);
    expect(model.outputPrice).toBe(0.25);
    expect(model.pricingNote).toContain("up to 100K tokens");
  });

  it("uses the official Groq GPT-OSS 20B rates", () => {
    const model = get("groq-gpt-oss-20b");
    expect(model.inputPrice).toBe(0.17);
    expect(model.outputPrice).toBe(0.36);
  });

  it("documents the DeepSeek Flash API alias and cache-hit reference", () => {
    expect(get("deepseek-v4-flash").pricingNote).toContain("deepseek-flash");
    expect(get("deepseek-v4-flash-cache").pricingNote).toContain("not an independent model");
  });

describe("calculateProviderAwareSavings", () => {
  it("applies cached-input and batch rates to separate traffic shares", () => {
    const result = calculateProviderAwareSavings({
      requests: 1000, inputTokens: 1000, outputTokens: 500,
      repeatedPrefixShare: 50, batchEligibleShare: 40,
      pricing: get("gpt-6-2-sol"),
    });
    expect(result.baselineCost).toBeCloseTo(7);
    expect(result.batchingSavings).toBeCloseTo(1.4);
    expect(result.cachingSavings).toBeCloseTo(0.57);
    expect(result.estimatedCostAfterProviderDiscounts).toBeCloseTo(5.03);
  });

  it("does not invent cache or batch savings for unsupported providers", () => {
    const result = calculateProviderAwareSavings({
      requests: 1000, inputTokens: 1000, outputTokens: 500,
      repeatedPrefixShare: 80, batchEligibleShare: 90,
      pricing: get("claude-sonnet-5-5"),
    });
    expect(result.cachingSavings).toBe(0);
    expect(result.batchingSavings).toBe(0);
    expect(result.cachingSupported).toBe(false);
    expect(result.batchingSupported).toBe(false);
  });

  it("rejects shares outside zero to one hundred", () => {
    expect(() => calculateProviderAwareSavings({
      requests: 10, inputTokens: 10, outputTokens: 10,
      repeatedPrefixShare: 101, batchEligibleShare: 0,
      pricing: get("gpt-6-2-sol"),
    })).toThrow();
  });
});
