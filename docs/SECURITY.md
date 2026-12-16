# Security Architecture & Threat Model

## 1. Threat Model & Attack Surface
This portfolio uses typed static TypeScript modules (`src/data/*.ts`) with **no SQL database** and a single dynamic endpoint (`POST /api/contact`).

Primary threat vectors addressed:
1. **DDoS / Burst Endpoint Flooding**: High-frequency requests targeting `/api/contact` or oversized payloads exhausting memory.
2. **SQL Injection & Probe Scanners**: Automated `UNION SELECT`, tautology (`' OR 1=1`), and comment-injection probes. Because no SQL database is attached, SQL injection cannot execute; probe payloads are additionally detected and rejected cleanly.
3. **Cross-Site Scripting (XSS) & Email HTML Injection**: Malicious `<script>` or HTML tags submitted through form fields.
4. **Cross-Site Request Forgery (CSRF) / Origin Spoofing**: Cross-origin POST submissions from external domains.
5. **CRLF / Header Injection**: Newline sequences injected into single-line fields.
6. **Secret Exposure & Clickjacking**: Leakage of `RESEND_API_KEY` / `UPSTASH_REDIS_REST_TOKEN` or unauthorized iframe embedding.

## 2. Defense-in-Depth Controls
- **Edge/Proxy Guard (`src/proxy.ts`, Next.js 16 Proxy convention)**:
  - Scoped to `/api/:path*` so static portfolio pages remain CDN-cacheable.
  - Enforces HTTP `POST` (`405` otherwise), `application/json` (`415`), `Content-Length <= 16 KB` (`413`), origin verification (`403`), and a burst rate limit of **15 requests / 60 seconds** per IP (`429` + `Retry-After`).
- **Route Handler Protection (`src/app/api/contact/route.ts`)**:
  - Sustained per-IP sliding-window rate limiting (**5 requests / 10 minutes**) backed by Upstash Redis REST when configured or per-instance memory otherwise (`src/lib/rate-limit.ts`).
  - Raw byte-size cap (`16,384` bytes), strict `zod` schema validation (`src/lib/validation.ts`), HTML-tag stripping (`stripHtmlTags`), CRLF control-char stripping (`sanitizeSingleLine`), SQLi/XSS probe rejection (`containsSuspiciousInjectionPattern`), and HTML entity escaping (`escapeHtml`).
  - Invisible honeypot trap (`website`) silently neutralizing automated bots.
- **Platform & HTTP Security Headers (`next.config.ts`)**:
  - `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `X-DNS-Prefetch-Control: off`, and `X-Permitted-Cross-Domain-Policies: none`.
  - Pair with **Vercel Automatic DDoS Mitigation** and **Vercel WAF** in production for L3/L4/L7 network-edge filtering.
- **Environment Isolation (`src/config/env.ts`)**: Server secrets are read strictly server-side; zero secrets use `NEXT_PUBLIC_*`.
