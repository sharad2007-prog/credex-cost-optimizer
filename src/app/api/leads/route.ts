import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { validateLeadInput } from "@/lib/lead-validation";
import type { EmailResult } from "@/lib/confirmation-email";

const leadRateLimitScript = `
local count = redis.call("INCR", KEYS[1])
if count == 1 then
  redis.call("EXPIRE", KEYS[1], 3600)
end
if count > 5 then
  return {0, "rate_limit"}
end
return {1, "allowed"}
`;

async function saveLead(ipAddress: string, lead: {
  email: string;
  company?: string;
  role: string;
  spendBand: string;
  consent: true;
  reportUrl?: string;
}) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

  if (!redisUrl || !redisToken || !supabaseUrl || !supabaseSecretKey) {
    return { success: false as const, reason: "unavailable" as const };
  }

  const ipHash = createHash("sha256").update(ipAddress).digest("hex").slice(0, 24);
  const rateKey = `tokenwise:lead:rate:${ipHash}`;

  try {
    const rateResponse = await fetch(`${(redisUrl.endsWith("/") ? redisUrl.slice(0, -1) : redisUrl)}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([[
        "EVAL",
        leadRateLimitScript,
        "1",
        rateKey,
      ]]),
      cache: "no-store",
    });

    if (!rateResponse.ok) return { success: false as const, reason: "unavailable" as const };

    const ratePayload: unknown = await rateResponse.json();
    if (!Array.isArray(ratePayload) || !ratePayload[0] || typeof ratePayload[0] !== "object") {
      return { success: false as const, reason: "unavailable" as const };
    }
    const rateResult = (ratePayload[0] as { result?: unknown }).result;
    if (!Array.isArray(rateResult) || rateResult.length < 2) {
      return { success: false as const, reason: "unavailable" as const };
    }
    if (Number(rateResult[0]) !== 1) {
      return { success: false as const, reason: "rate_limit" as const };
    }

    const response = await fetch(
      `${(supabaseUrl.endsWith("/") ? supabaseUrl.slice(0, -1) : supabaseUrl)}/rest/v1/leads?select=id`,
      {
        method: "POST",
        headers: {
          apikey: supabaseSecretKey,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          email: lead.email,
          company: lead.company ?? null,
          role: lead.role,
          spend_band: lead.spendBand,
          consent: lead.consent,
          report_url: lead.reportUrl ?? null,
        }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      console.error("[leads] Supabase rejected lead insert", { status: response.status });
      return { success: false as const, reason: "unavailable" as const };
    }

    const rows: unknown = await response.json();
    if (!Array.isArray(rows) || !rows[0] || typeof rows[0] !== "object" ||
        typeof (rows[0] as { id?: unknown }).id !== "string") {
      return { success: false as const, reason: "unavailable" as const };
    }

    return { success: true as const, leadId: (rows[0] as { id: string }).id };
  } catch {
    return { success: false as const, reason: "unavailable" as const };
  }
}

// Resend error messages can quote addresses or keys, so scrub them before logging.
function redact(value: unknown, secrets: string[]): string {
  if (typeof value !== "string") return "unknown";
  return secrets
    .filter(Boolean)
    .reduce((text, secret) => text.split(secret).join("[redacted]"), value)
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email]")
    .replace(/\bre_[A-Za-z0-9_]+\b/g, "[key]")
    .slice(0, 300);
}

async function sendConfirmationEmail(email: string, reportUrl?: string): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    const missing = [!apiKey && "RESEND_API_KEY", !from && "RESEND_FROM_EMAIL"].filter(Boolean);
    console.error(`[leads] Confirmation email not configured. Missing: ${missing.join(", ")}`);
    return { emailSent: false, emailError: "not_configured" };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "Your TokenWise cost analysis request",
        text: `Thanks for sharing your AI workload details with TokenWise. We have received your request. ${reportUrl ? `View your cost report: ${reportUrl}` : "You can revisit TokenWise at https://credex-cost-optimizer.vercel.app."}`,
        html: `<p>Thanks for sharing your AI workload details with TokenWise.</p><p>We have received your request.</p>${reportUrl ? `<p><a href="${reportUrl}">View your cost report</a></p>` : `<p><a href="https://credex-cost-optimizer.vercel.app">Visit TokenWise</a></p>`}`,
      }),
      cache: "no-store",
    });
    if (response.ok) return { emailSent: true };

    const details = (await response.json().catch(() => null)) as
      { name?: unknown; message?: unknown } | null;
    const secrets = [apiKey, email];
    console.error("[leads] Resend rejected the confirmation email", {
      status: response.status,
      name: redact(details?.name, secrets),
      message: redact(details?.message, secrets),
    });
    return { emailSent: false, emailError: "rejected" };
  } catch (error) {
    console.error("[leads] Resend request failed", {
      name: error instanceof Error ? error.name : "unknown",
    });
    return { emailSent: false, emailError: "request_failed" };
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 4096) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 });
  }

  if (body && typeof body === "object" && !Array.isArray(body) &&
      typeof (body as Record<string, unknown>).website === "string" &&
      (body as Record<string, unknown>).website) {
    return NextResponse.json({ success: true, emailSent: false });
  }

  const validation = validateLeadInput(body);
  if (!validation.success) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const ipAddress = request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const saved = await saveLead(ipAddress, validation.data);

  if (!saved.success) {
    const status = saved.reason === "rate_limit" ? 429 : 503;
    return NextResponse.json({
      error: saved.reason === "rate_limit"
        ? "Too many submissions. Please try again later."
        : "Lead storage is temporarily unavailable. Please try again later.",
    }, { status });
  }

  const emailResult = await sendConfirmationEmail(validation.data.email, validation.data.reportUrl);
  return NextResponse.json({ success: true, ...emailResult, leadId: saved.leadId });
}
