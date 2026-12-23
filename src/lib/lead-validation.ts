export const LEAD_SPEND_BANDS = [
  "under-100",
  "100-1000",
  "1000-10000",
  "10000-50000",
  "over-50000",
  "unsure",
] as const;

export type LeadSpendBand = (typeof LEAD_SPEND_BANDS)[number];

export type ValidLeadInput = {
  email: string;
  company?: string;
  role: string;
  spendBand: LeadSpendBand;
  consent: true;
  reportUrl?: string;
};

export function validateLeadInput(value: unknown):
  | { success: true; data: ValidLeadInput }
  | { success: false; error: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { success: false, error: "Invalid request body." };
  }

  const input = value as Record<string, unknown>;
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const company = typeof input.company === "string" ? input.company.trim() : "";
  const role = typeof input.role === "string" ? input.role.trim() : "";
  const spendBand = input.spendBand;
  let reportUrl: string | undefined;
  if (input.reportUrl !== undefined) {
    if (typeof input.reportUrl !== "string" || input.reportUrl.length > 4096) return { success: false, error: "Invalid report link." };
    try {
      const parsed = new URL(input.reportUrl);
      if (parsed.protocol !== "https:" || !/^credex-cost-optimizer(?:-[a-z0-9-]+)?\.vercel\.app$/i.test(parsed.hostname) || parsed.pathname.split("/").filter(Boolean)[0] !== "report") return { success: false, error: "Invalid report link." };
      reportUrl = parsed.toString();
    } catch { return { success: false, error: "Invalid report link." }; }
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.length > 254 || !emailPattern.test(email)) {
    return { success: false, error: "Enter a valid work email address." };
  }
  if (company.length > 100) {
    return { success: false, error: "Company name must be 100 characters or fewer." };
  }
  if (!role || role.length > 80) {
    return { success: false, error: "Choose a valid role." };
  }
  if (typeof spendBand !== "string" || !LEAD_SPEND_BANDS.includes(spendBand as LeadSpendBand)) {
    return { success: false, error: "Choose a valid monthly spend range." };
  }
  if (input.consent !== true) {
    return { success: false, error: "Consent is required to receive a follow-up email." };
  }

  return {
    success: true,
    data: {
      email,
      ...(company ? { company } : {}),
      role,
      spendBand: spendBand as LeadSpendBand,
      consent: true,
      ...(reportUrl ? { reportUrl } : {}),
    },
  };
}
