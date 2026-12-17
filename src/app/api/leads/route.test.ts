import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { leadStatusMessage } from "@/lib/confirmation-email";
import { POST } from "./route";

const API_KEY = "re_test_secret123";
const EMAIL = "person@example.com";
const lead = { email: EMAIL, role: "Engineering", spendBand: "100-1000", consent: true };

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const redisStored = () => json([{ result: [1, "stored"] }]);
const fetchMock = vi.fn<typeof fetch>();
let log: ReturnType<typeof vi.spyOn>;

const submit = (body: object = lead) =>
  POST(new Request("http://localhost/api/leads", { method: "POST", body: JSON.stringify(body) }));
const logged = () => JSON.stringify(log.mock.calls);

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.test");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "redis-token");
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
  it("reports emailSent true when Resend accepts the email", async () => {
    fetchMock.mockResolvedValueOnce(redisStored()).mockResolvedValueOnce(json({ id: "1" }));
    const body = await (await submit()).json();
    expect(body).toMatchObject({ success: true, emailSent: true });
    expect(body.emailError).toBeUndefined();
    expect(log).not.toHaveBeenCalled();
  });

  it.each(["RESEND_API_KEY", "RESEND_FROM_EMAIL"])("stores the lead when %s is missing", async (name) => {
    vi.stubEnv(name, "");
    fetchMock.mockResolvedValueOnce(redisStored());
    const body = await (await submit()).json();
    expect(body).toMatchObject({ success: true, emailSent: false, emailError: "not_configured" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(logged()).toContain(name);
  });

  it.each([401, 403, 422, 429, 500])("logs a redacted Resend %i error", async (status) => {
    fetchMock.mockResolvedValueOnce(redisStored()).mockResolvedValueOnce(
      json({ name: "validation_error", message: `Bad ${API_KEY} for ${EMAIL} (owner@example.org)` }, status),
    );
    const body = await (await submit()).json();
    expect(body).toMatchObject({ success: true, emailSent: false, emailError: "rejected" });
    expect(body.leadId).toBeDefined();
    expect(logged()).toContain(String(status));
    expect(logged()).toContain("validation_error");
    for (const secret of [API_KEY, EMAIL, "owner@example.org"]) {
      expect(logged()).not.toContain(secret);
      expect(JSON.stringify(body)).not.toContain(secret);
    }
  });

  it("handles a Resend error without a JSON body", async () => {
    fetchMock.mockResolvedValueOnce(redisStored()).mockResolvedValueOnce(new Response("oops", { status: 502 }));
    expect(await (await submit()).json()).toMatchObject({ emailSent: false, emailError: "rejected" });
    expect(logged()).toContain("502");
  });

  it("handles a failed Resend request", async () => {
    fetchMock.mockResolvedValueOnce(redisStored()).mockRejectedValueOnce(new TypeError(API_KEY));
    expect(await (await submit()).json()).toMatchObject({ emailSent: false, emailError: "request_failed" });
    expect(logged()).not.toContain(API_KEY);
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
