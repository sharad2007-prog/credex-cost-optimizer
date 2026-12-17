import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { validateLeadInput } from "@/lib/lead-validation";
import type { EmailResult } from "@/lib/confirmation-email";


const leadSaveScript = `
local count = redis.call("INCR", KEYS[1])
if count == 1 then
  redis.call("EXPIRE", KEYS[1], 3600)
end
if count > 5 then
  return {0, "rate_limit"}
end
redis.call("SET", KEYS[2], ARGV[1], "EX", 31536000)
redis.call("LPUSH", KEYS[3], KEYS[2])
redis.call("LTRIM", KEYS[3], 0, 9999)
return {1, "stored"}
`;

async function saveLead(ipAddress: string, lead: Record<string, unknown>) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!redisUrl || !redisToken) return { success: false as const, reason: "unavailable" as const };

  const ipHash = createHash("sha256").update(ipAddress).digest("hex").slice(0, 24);
  const leadId = randomUUID();
  const rateKey = `tokenwise:lead:rate:${ipHash}`;
  const leadKey = `tokenwise:lead:${leadId}`;
  const indexKey = "tokenwise:leads";
  const storedLead = {
    ...lead,
    id: leadId,
    createdAt: new Date().toISOString(),
  };

  try {
    const response = await fetch(`${redisUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([[
        "EVAL",
        leadSaveScript,
        "3",
        rateKey,
        leadKey,
        indexKey,
        JSON.stringify(storedLead),
      ]]),
      cache: "no-store",
    });
    if (!response.ok) return { success: false as const, reason: "unavailable" as const };

    const payload: unknown = await response.json();
    if (!Array.isArray(payload) || !payload[0] || typeof payload[0] !== "object") {
      return { success: false as const, reason: "unavailable" as const };
    }
    const result = (payload[0] as { result?: unknown }).result;
    if (!Array.isArray(result) || result.length < 2) {
      return { success: false as const, reason: "unavailable" as const };
    }
    if (Number(result[0]) !== 1) {
      return { success: false as const, reason: "rate_limit" as const };
    }
    return { success: true as const, leadId };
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
    .replace(/[^\s<>()"'`]+@[^\s<>()"'`]+/g, "[email]")
    .replace(/\bre_[A-Za-z0-9_]+/g, "[key]")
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
        html: `<p>Thanks for sharing your AI workload details with TokenWise.</p><p>We have received your request.</p>${reportUrl ? `<p><a href="${reportUrl}">View your cost report</a></p>` : `<p><a href="https://credex-cost-optimizer.vercel.app">Visit TokenWise</a></p>`}`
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
