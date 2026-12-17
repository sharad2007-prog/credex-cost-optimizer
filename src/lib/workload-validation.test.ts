import { describe, it, expect } from "vitest";
import { validateParsedWorkload } from "./workload-validation";

const validLine = {
  name: "Support chatbot",
  useCase: "Customer support chatbot",
  monthlyRequests: 50000,
  avgInputTokens: 1000,
  avgOutputTokens: 500,
  taskType: "chatbot",
  qualityRequirement: "balanced",
  modelHint: "",
  repeatedPrefixShare: 20,
  batchEligibleShare: 10,
  inferredFields: ["qualityRequirement"]
};

describe("validateParsedWorkload", () => {
  it("accepts a valid single workload response", () => {
    expect(validateParsedWorkload({ workloads: [validLine] })).toBe(true);
  });

  it("accepts multiple workload lines", () => {
    expect(validateParsedWorkload({ workloads: [validLine, { ...validLine, name: "RAG", taskType: "rag" }] })).toBe(true);
  });

  it("rejects an empty workload list", () => {
    expect(validateParsedWorkload({ workloads: [] })).toBe(false);
  });

  it("rejects more than ten workload lines", () => {
    expect(validateParsedWorkload({ workloads: Array.from({ length: 11 }, (_, i) => ({ ...validLine, name: String(i) })) })).toBe(false);
  });

  it("rejects empty names or use cases", () => {
    expect(validateParsedWorkload({ workloads: [{ ...validLine, name: " " }] })).toBe(false);
    expect(validateParsedWorkload({ workloads: [{ ...validLine, useCase: "" }] })).toBe(false);
  });

  it("rejects negative or fractional token counts", () => {
    expect(validateParsedWorkload({ workloads: [{ ...validLine, monthlyRequests: -1 }] })).toBe(false);
    expect(validateParsedWorkload({ workloads: [{ ...validLine, avgInputTokens: 12.5 }] })).toBe(false);
  });

  it("rejects unsupported task and quality values", () => {
    expect(validateParsedWorkload({ workloads: [{ ...validLine, taskType: "unknown" }] })).toBe(false);
    expect(validateParsedWorkload({ workloads: [{ ...validLine, qualityRequirement: "premium" }] })).toBe(false);
  });

  it("rejects shares outside zero to one hundred", () => {
    expect(validateParsedWorkload({ workloads: [{ ...validLine, repeatedPrefixShare: 101 }] })).toBe(false);
    expect(validateParsedWorkload({ workloads: [{ ...validLine, batchEligibleShare: -1 }] })).toBe(false);
  });

  it("rejects missing provenance and malformed responses", () => {
    const { inferredFields: _ignored, ...withoutProvenance } = validLine;
    expect(validateParsedWorkload({ workloads: [withoutProvenance] })).toBe(false);
    expect(validateParsedWorkload(null)).toBe(false);
    expect(validateParsedWorkload("invalid")).toBe(false);
  });
});
