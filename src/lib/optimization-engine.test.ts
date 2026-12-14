
import { describe, it, expect } from "vitest";
import { calculateOptimization } from "./optimization-engine";

describe("calculateOptimization", () => {
  const input = {
    baselineMonthlyCost: 1000,
    cachingPercent: 10,
    batchingPercent: 5,
    routingPercent: 20,
    committedDiscountPercent: 10,
  };

  it("calculates savings from all four strategies", () => {
    const result = calculateOptimization(input);

    expect(result.cachingSavings).toBe(100);
    expect(result.batchingSavings).toBe(45);
    expect(result.routingSavings).toBe(171);
    expect(result.committedCapacitySavings).toBe(68.4);
    expect(result.optimizedCost).toBeCloseTo(615.6);
  });

  it("returns the original cost when no optimizations are applied", () => {
    const result = calculateOptimization({
      ...input,
      cachingPercent: 0,
      batchingPercent: 0,
      routingPercent: 0,
      committedDiscountPercent: 0,
    });

    expect(result.optimizedCost).toBe(1000);
    expect(result.totalSavings).toBe(0);
  });

  it("handles a zero baseline cost", () => {
    const result = calculateOptimization({
      ...input,
      baselineMonthlyCost: 0,
    });

    expect(result.optimizedCost).toBe(0);
    expect(result.savingsPercent).toBe(0);
  });

  it("rejects percentages above 100", () => {
    expect(() =>
      calculateOptimization({
        ...input,
        cachingPercent: 120,
      })
    ).toThrow();
  });

  it("rejects negative baseline costs", () => {
    expect(() =>
      calculateOptimization({
        ...input,
        baselineMonthlyCost: -100,
      })
    ).toThrow();
  });
});
