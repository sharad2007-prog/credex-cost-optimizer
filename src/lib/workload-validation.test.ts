
import { describe, it, expect } from "vitest";
import { validateParsedWorkload } from "./workload-validation";

describe("validateParsedWorkload", () => {
  it("accepts a valid Gemini response", () => {
    const data = {
      useCase: "Customer support chatbot",
      monthlyRequests: 50000,
      avgInputTokens: 1000,
      avgOutputTokens: 500,
    };

    expect(validateParsedWorkload(data)).toBe(true);
  });

  it("rejects an empty use case", () => {
    const data = {
      useCase: "   ",
      monthlyRequests: 50000,
      avgInputTokens: 1000,
      avgOutputTokens: 500,
    };

    expect(validateParsedWorkload(data)).toBe(false);
  });

  it("rejects negative numbers", () => {
    const data = {
      useCase: "Customer support chatbot",
      monthlyRequests: -50000,
      avgInputTokens: 1000,
      avgOutputTokens: 500,
    };

    expect(validateParsedWorkload(data)).toBe(false);
  });

  it("rejects decimal token counts", () => {
    const data = {
      useCase: "Customer support chatbot",
      monthlyRequests: 50000,
      avgInputTokens: 1000.5,
      avgOutputTokens: 500,
    };

    expect(validateParsedWorkload(data)).toBe(false);
  });

  it("rejects null or malformed responses", () => {
    expect(validateParsedWorkload(null)).toBe(false);
    expect(validateParsedWorkload("invalid response")).toBe(false);
    expect(validateParsedWorkload(undefined)).toBe(false);
  });
});
