import { describe, expect, it } from "vitest";
import { validateLeadInput } from "./lead-validation";

const validLead = {
  email: "Person@Example.com",
  company: "Example Inc",
  role: "Engineering",
  spendBand: "100-1000",
  consent: true,
};

describe("validateLeadInput", () => {
  it("normalizes a valid email address", () => {
    const result = validateLeadInput(validLead);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("person@example.com");
  });

  it("accepts an omitted optional company", () => {
    const result = validateLeadInput({ ...validLead, company: "" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.company).toBeUndefined();
  });

  it("rejects an invalid email", () => {
    expect(validateLeadInput({ ...validLead, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects an unsupported spend band", () => {
    expect(validateLeadInput({ ...validLead, spendBand: "a-lot" }).success).toBe(false);
  });

  it("requires explicit consent", () => {
    expect(validateLeadInput({ ...validLead, consent: false }).success).toBe(false);
  });

  it("rejects an overlong company name", () => {
    expect(validateLeadInput({ ...validLead, company: "x".repeat(101) }).success).toBe(false);
  });

  it("accepts a production report link on the TokenWise domain", () => {
    const result = validateLeadInput({ ...validLead, reportUrl: "https://credex-cost-optimizer.vercel.app/report/abc?data=%7B%7D" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.reportUrl).toContain("/report/abc");
  });

  it("accepts a report link from a TokenWise Vercel preview deployment", () => {
    const result = validateLeadInput({ ...validLead, reportUrl: "https://credex-cost-optimizer-git-feature-branch-team.vercel.app/report/abc?data=%7B%7D" });
    expect(result.success).toBe(true);
  });

  it("rejects external and lookalike report links", () => {
    expect(validateLeadInput({ ...validLead, reportUrl: "https://example.com/report/abc" }).success).toBe(false);
    expect(validateLeadInput({ ...validLead, reportUrl: "https://credex-cost-optimizer.vercel.app.evil.com/report/abc" }).success).toBe(false);
  });

  it("rejects non-object payloads", () => {
    expect(validateLeadInput(null).success).toBe(false);
  });
});
