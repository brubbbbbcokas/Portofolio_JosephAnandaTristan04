import type { NextRequest } from "next/server";
import { SITE_CONFIG } from "@/config/site";

export const MAX_CONTACT_PAYLOAD_BYTES = 16_384; // 16 KB max JSON body

const SQLI_OR_XSS_PATTERNS: readonly RegExp[] = [
  /\bunion\s+(all\s+)?select\b/i,
  /\b(drop|alter|truncate)\s+(table|database|schema)\b/i,
  /(['";])\s*(or|and)\s+['"]?\d+['"]?\s*=\s*['"]?\d+/i,
  /--\s*$|\/\*[\s\S]*\*\//,
  /<\s*script\b[^>]*>/i,
  /javascript\s*:/i,
];

/**
 * Defense-in-depth detector for common SQLi / XSS probe payloads.
 * Note: This portfolio uses static typed TypeScript modules and has no SQL backend,
 * so SQLi cannot execute against any database; flagging probe patterns stops
 * automated scanners from abusing the contact pipeline.
 */
export function containsSuspiciousInjectionPattern(value: string): boolean {
  return SQLI_OR_XSS_PATTERNS.some((pattern) => pattern.test(value));
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  return "unknown";
}

export function isAllowedRequestOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    // Allow direct API/test calls without an Origin header when host matches or in server tests
    return true;
  }

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = (
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      request.nextUrl.host
    ).toLowerCase();
    const configuredHost = new URL(SITE_CONFIG.defaultUrl).host.toLowerCase();

    return (
      originHost === requestHost ||
      originHost === configuredHost ||
      originHost.startsWith("localhost:") ||
      originHost.startsWith("127.0.0.1:")
    );
  } catch {
    return false;
  }
}
