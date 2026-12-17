import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { leadStatusMessage } from "@/lib/confirmation-email";
import { POST } from "./route";

const API_KEY = "re_test_secret123";
const SUPABASE_SECRET = "sb_secret_test_key";
const EMAIL = "person@example.com";
const lead = { email: EMAIL, role: "Engineering", spendBand: "100-1000", consent: true };

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const redisAllowed = () => json([{ result: [1, "allowed"] }]);
const supabaseStored = () => json([{ id: "lead-uuid-123" }]);
const fetchMock = vi.fn<typeof fetch>();
let log: ReturnType<typeof vi.spyOn>;

const submit = (body: object = lead) =>
  POST(new Request("http://localhost/api/leads", { method: "POST", body: JSON.stringify(body) }));
const logged = () => JSON.stringify(log.mock.calls);

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.test");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "redis-token");
  vi.stubEnv("SUPABASE_URL", "https://project.supabase.co");
  vi.stubEnv("SUPABASE_SECRET_KEY", SUPABASE_SECRET);
  vi.stubEnv("RESEND_API_KEY", API_KEY);
  vi.stubEnv("RESEND_FROM_EMAIL", "TokenWise <hello@example.com>");
  log = vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/leads", () => {
  it("stores lead data in Supabase and sends confirmation email", async () => {
    fetchMock.mockResolvedValueOnce(redisAllowed()).mockResolvedValueOnce(supabaseStored()).mockResolvedValueOnce(json({ id: "email-1" }));
    const body = await (await submit()).json();
    expect(body).toMatchObject({ success: true, emailSent: true, leadId: "lead-uuid-123" });
    expect(body.emailError).toBeUndefined();
    expect(fetchMock).toHaveBeenCalledTimes(3);

    const [supabaseUrl, supabaseOptions] = fetchMock.mock.calls[1];
    expect(supabaseUrl).toBe("https://project.supabase.co/rest/v1/leads?select=id");
    expect(supabaseOptions?.headers).toMatchObject({
      apikey: SUPABASE_SECRET,
      Authorization: `Bearer ${SUPABASE_SECRET}`,
      Prefer: "return=representation",
    });
    expect(JSON.parse(String(supabaseOptions?.body))).toEqual({
      email: EMAIL,
      company: null,
      role: "Engineering",
      spend_band: "100-1000",
      consent: true,
      report_url: null,
    });
    expect(log).not.toHaveBeenCalled();
  });

  it.each(["RESEND_API_KEY", "RESEND_FROM_EMAIL"])("stores the lead when %s is missing", async (name) => {
    vi.stubEnv(name, "");
    fetchMock.mockResolvedValueOnce(redisAllowed()).mockResolvedValueOnce(supabaseStored());
    const body = await (await submit()).json();
    expect(body).toMatchObject({ success: true, emailSent: false, emailError: "not_configured" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(logged()).toContain(name);
  });

  it.each([401, 403, 422, 429, 500])("logs a redacted Resend %i error", async (status) => {
    fetchMock.mockResolvedValueOnce(redisAllowed()).mockResolvedValueOnce(supabaseStored()).mockResolvedValueOnce(
      json({ name: "validation_error", message: `Bad ${API_KEY} for ${EMAIL} (owner@example.org)` }, status),
    );
    const body = await (await submit()).json();
    expect(body).toMatchObject({ success: true, emailSent: false, emailError: "rejected", leadId: "lead-uuid-123" });
    expect(logged()).toContain(String(status));
    expect(logged()).toContain("validation_error");
    for (const secret of [API_KEY, EMAIL, "owner@example.org", SUPABASE_SECRET]) {
      expect(logged()).not.toContain(secret);
      expect(JSON.stringify(body)).not.toContain(secret);
    }
  });

  it("handles a Resend error without a JSON body", async () => {
    fetchMock.mockResolvedValueOnce(redisAllowed()).mockResolvedValueOnce(supabaseStored()).mockResolvedValueOnce(new Response("oops", { status: 502 }));
    expect(await (await submit()).json()).toMatchObject({ emailSent: false, emailError: "rejected" });
    expect(logged()).toContain("502");
  });

  it("handles a failed Resend request", async () => {
    fetchMock.mockResolvedValueOnce(redisAllowed()).mockResolvedValueOnce(supabaseStored()).mockRejectedValueOnce(new TypeError(API_KEY));
    expect(await (await submit()).json()).toMatchObject({ emailSent: false, emailError: "request_failed" });
    expect(logged()).not.toContain(API_KEY);
  });

  it("returns 503 when Supabase lead storage fails", async () => {
    fetchMock.mockResolvedValueOnce(redisAllowed()).mockResolvedValueOnce(json({ message: "insert failed" }, 500));
    const response = await submit();
    expect(response.status).toBe(503);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("sends no email when rate limited", async () => {
    fetchMock.mockResolvedValueOnce(json([{ result: [0, "rate_limit"] }]));
    expect((await submit()).status).toBe(429);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("ignores honeypot submissions", async () => {
    const body = await (await submit({ ...lead, website: "spam" })).json();
    expect(body).toEqual({ success: true, emailSent: false });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("leadStatusMessage", () => {
  it("claims an email is on its way only when it was sent", () => {
    expect(leadStatusMessage({ emailSent: true })).toContain("on its way");
    expect(leadStatusMessage({ emailSent: false, emailError: "not_configured" })).toContain("not configured");
    for (const emailError of ["rejected", "request_failed"] as const) {
      expect(leadStatusMessage({ emailSent: false, emailError })).toContain("couldn't send");
    }
  });
});
