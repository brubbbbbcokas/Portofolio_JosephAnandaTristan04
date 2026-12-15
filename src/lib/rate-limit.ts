import { getServerEnv } from "@/config/env";

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAtMs: number;
}

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const memoryStore = new Map<string, number[]>();

function checkMemoryRateLimit(key: string, now: number): RateLimitResult {
  const recent = (memoryStore.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    return {
      allowed: false,
      remaining: 0,
      resetAtMs: oldest + WINDOW_MS,
    };
  }
  recent.push(now);
  memoryStore.set(key, recent);

  // Prevent unbounded growth on long-lived processes
  if (memoryStore.size > 500) {
    for (const [entryKey, timestamps] of memoryStore.entries()) {
      const valid = timestamps.filter((ts) => now - ts < WINDOW_MS);
      if (valid.length === 0) {
        memoryStore.delete(entryKey);
      } else {
        memoryStore.set(entryKey, valid);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS - recent.length),
    resetAtMs: now + WINDOW_MS,
  };
}

export async function checkContactRateLimit(ip: string): Promise<RateLimitResult> {
  const now = Date.now();
  const key = `contact:${ip || "anonymous"}`;
  const { upstashRedisRestUrl, upstashRedisRestToken } = getServerEnv();

  if (!upstashRedisRestUrl || !upstashRedisRestToken) {
    return checkMemoryRateLimit(key, now);
  }

  try {
    const windowKey = `${key}:${Math.floor(now / WINDOW_MS)}`;
    const response = await fetch(`${upstashRedisRestUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstashRedisRestToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", windowKey],
        ["PEXPIRE", windowKey, WINDOW_MS, "NX"],
      ]),
      cache: "no-store",
    });

    if (!response.ok) {
      return checkMemoryRateLimit(key, now);
    }

    const data = (await response.json()) as Array<{ result?: number }>;
    const count = Number(data[0]?.result ?? 1);
    return {
      allowed: count <= MAX_REQUESTS,
      remaining: Math.max(0, MAX_REQUESTS - count),
      resetAtMs: (Math.floor(now / WINDOW_MS) + 1) * WINDOW_MS,
    };
  } catch {
    return checkMemoryRateLimit(key, now);
  }
}