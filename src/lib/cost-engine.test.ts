import { describe, it, expect } from "vitest";
import { modelPricing, calculateMonthlyCost } from "./cost-engine";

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
