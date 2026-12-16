import { NextResponse, type NextRequest } from "next/server";
import { checkBurstRateLimit } from "@/lib/rate-limit";
import {
  extractClientIp,
  isAllowedRequestOrigin,
  MAX_CONTACT_PAYLOAD_BYTES,
} from "@/lib/security";

export const config = {
  matcher: ["/api/:path*"],
};

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/api/contact" && request.method !== "POST") {
    return NextResponse.json(
      { ok: false, code: "BAD_REQUEST", mode: "mailto-fallback", message: "Method not allowed." },
      { status: 405, headers: { Allow: "POST" } }
    );
  }

  if (!isAllowedRequestOrigin(request)) {
    return NextResponse.json(
      { ok: false, code: "FORBIDDEN_ORIGIN", mode: "mailto-fallback", message: "Origin not allowed." },
      { status: 403 }
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const length = Number(contentLengthHeader);
    if (!Number.isNaN(length) && length > MAX_CONTACT_PAYLOAD_BYTES) {
      return NextResponse.json(
        { ok: false, code: "PAYLOAD_TOO_LARGE", mode: "mailto-fallback", message: "Request payload too large." },
        { status: 413 }
      );
    }
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (request.method === "POST" && !contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, code: "BAD_REQUEST", mode: "mailto-fallback", message: "Content-Type must be application/json." },
      { status: 415 }
    );
  }

  const ip = extractClientIp(request.headers);
  const burst = checkBurstRateLimit(ip);
  if (!burst.allowed) {
    const retryAfterSec = Math.max(1, Math.ceil((burst.resetAtMs - Date.now()) / 1000));
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        mode: "mailto-fallback",
        message: "Too many requests detected. Please slow down and try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSec) },
      }
    );
  }

  const response = NextResponse.next();
  response.headers.set("X-RateLimit-Remaining", String(burst.remaining));
  return response;
}
