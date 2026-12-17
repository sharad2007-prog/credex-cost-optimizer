import { createHash } from "node:crypto";

const WINDOW_SECONDS = 60 * 60;
const REQUESTS_PER_IP_PER_WINDOW = 10;
const RESERVATION_CENTS_PER_CALL = 5;
const DAILY_BUDGET_CENTS = 500;

const reservationScript = `
local ipCount = redis.call("INCR", KEYS[1])
if ipCount == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end
if ipCount > tonumber(ARGV[2]) then
  return {0, "rate"}
end

local reserved = tonumber(redis.call("GET", KEYS[2]) or "0")
local nextReserved = reserved + tonumber(ARGV[3])
if nextReserved > tonumber(ARGV[4]) then
  return {0, "daily_cap"}
end

redis.call("SET", KEYS[2], nextReserved, "EX", 172800)
return {1, tostring(nextReserved)}
`;

type GuardResult =
  | { allowed: true; reservedCents: number }
  | { allowed: false; reason: "rate_limit" | "daily_cap" | "not_configured" | "unavailable" };

export async function reserveLlmRequest(ipAddress: string): Promise<GuardResult> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Fail closed: AI intake stays disabled until a shared, durable limiter is configured.
  if (!redisUrl || !redisToken) {
    return { allowed: false, reason: "not_configured" };
  }

  const ipHash = createHash("sha256").update(ipAddress).digest("hex").slice(0, 24);
  const utcDay = new Date().toISOString().slice(0, 10);
  const rateKey = `tokenwise:llm:ip:${ipHash}`;
  const budgetKey = `tokenwise:llm:budget:${utcDay}`;

  try {
    const response = await fetch(`${redisUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        [
          "EVAL",
          reservationScript,
          "2",
          rateKey,
          budgetKey,
          String(WINDOW_SECONDS),
          String(REQUESTS_PER_IP_PER_WINDOW),
          String(RESERVATION_CENTS_PER_CALL),
          String(DAILY_BUDGET_CENTS),
        ],
      ]),
      cache: "no-store",
    });

    if (!response.ok) return { allowed: false, reason: "unavailable" };

    const payload: unknown = await response.json();
    if (!Array.isArray(payload) || !payload[0] || typeof payload[0] !== "object") {
      return { allowed: false, reason: "unavailable" };
    }

    const result = (payload[0] as { result?: unknown }).result;
    if (!Array.isArray(result) || result.length < 2) {
      return { allowed: false, reason: "unavailable" };
    }

    if (Number(result[0]) !== 1) {
      return {
        allowed: false,
        reason: result[1] === "rate" ? "rate_limit" : "daily_cap",
      };
    }

    return {
      allowed: true,
      reservedCents: Number(result[1]),
    };
  } catch {
    return { allowed: false, reason: "unavailable" };
  }
}

export const LLM_GUARD_LIMITS = {
  requestsPerIpPerHour: REQUESTS_PER_IP_PER_WINDOW,
  dailyReservedBudgetUsd: DAILY_BUDGET_CENTS / 100,
  reservationPerRequestUsd: RESERVATION_CENTS_PER_CALL / 100,
} as const;
