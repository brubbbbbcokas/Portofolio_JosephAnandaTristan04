import { getServerEnv } from "@/config/env";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAtMs: number;
}

const SUSTAINED_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const SUSTAINED_MAX_REQUESTS = 5;

const BURST_WINDOW_MS = 60 * 1000; // 60 seconds
const BURST_MAX_REQUESTS = 15;

const memoryStore = new Map<string, number[]>();

function checkMemoryWindow(
  key: string,
  windowMs: number,
  maxRequests: number,
  now: number
): RateLimitResult {
  const recent = (memoryStore.get(key) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    return {
      allowed: false,
      remaining: 0,
      resetAtMs: oldest + windowMs,
    };
  }
  recent.push(now);
  memoryStore.set(key, recent);

  if (memoryStore.size > 500) {
    for (const [entryKey, timestamps] of memoryStore.entries()) {
      const valid = timestamps.filter((ts) => now - ts < SUSTAINED_WINDOW_MS);
      if (valid.length === 0) {
        memoryStore.delete(entryKey);
      } else {
        memoryStore.set(entryKey, valid);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - recent.length),
    resetAtMs: now + windowMs,
  };
}

/**
 * Fast per-IP burst limiter used at the Next.js Proxy boundary for DDoS mitigation.
 */
export function checkBurstRateLimit(ip: string): RateLimitResult {
  return checkMemoryWindow(
    `burst:${ip || "anonymous"}`,
    BURST_WINDOW_MS,
    BURST_MAX_REQUESTS,
    Date.now()
  );
}

/**
 * Sustained per-IP limiter backed by Upstash Redis REST when configured,
 * with automatic in-memory fallback.
 */
export async function checkContactRateLimit(ip: string): Promise<RateLimitResult> {
  const now = Date.now();
  const key = `contact:${ip || "anonymous"}`;
  const { upstashRedisRestUrl, upstashRedisRestToken } = getServerEnv();

  if (!upstashRedisRestUrl || !upstashRedisRestToken) {
    return checkMemoryWindow(key, SUSTAINED_WINDOW_MS, SUSTAINED_MAX_REQUESTS, now);
  }

  try {
    const windowKey = `${key}:${Math.floor(now / SUSTAINED_WINDOW_MS)}`;
    const response = await fetch(`${upstashRedisRestUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstashRedisRestToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", windowKey],
        ["PEXPIRE", windowKey, SUSTAINED_WINDOW_MS, "NX"],
      ]),
      cache: "no-store",
    });

    if (!response.ok) {
      return checkMemoryWindow(key, SUSTAINED_WINDOW_MS, SUSTAINED_MAX_REQUESTS, now);
    }

    const data = (await response.json()) as Array<{ result?: number }>;
    const count = Number(data[0]?.result ?? 1);
    return {
      allowed: count <= SUSTAINED_MAX_REQUESTS,
      remaining: Math.max(0, SUSTAINED_MAX_REQUESTS - count),
      resetAtMs: (Math.floor(now / SUSTAINED_WINDOW_MS) + 1) * SUSTAINED_WINDOW_MS,
    };
  } catch {
    return checkMemoryWindow(key, SUSTAINED_WINDOW_MS, SUSTAINED_MAX_REQUESTS, now);
  }
}
