# Security Architecture & Threat Model

## 1. Threat Model & Attack Surface
This portfolio is predominantly static with a single dynamic endpoint (`POST /api/contact`).

Primary attack surfaces:
1. **Contact Endpoint Abuse / Email Spam**: Automated bots flooding `/api/contact` to exhaust Resend quotas or spam Joseph's inbox.
2. **Cross-Site Scripting (XSS) & Email HTML Injection**: Malicious payloads submitted into contact fields or rendered in email templates.
3. **CRLF / Header Injection**: Newlines injected into `subject` or `name` fields to spoof email headers.
4. **Secret Exposure**: Accidental leakage of `RESEND_API_KEY` or `UPSTASH_REDIS_REST_TOKEN` in client bundles.
5. **Clickjacking & MIME Sniffing**: Embedding the site in unauthorized third-party frames.

## 2. Implemented Security Controls
- **Server-Side Validation (`src/lib/validation.ts`)**: Strict `zod` schema validating string lengths, email format, and control characters before any action.
- **Sanitization (`src/lib/sanitize.ts`)**:
  - `sanitizeSingleLine()` strips `\r`, `\n`, `\t`, and ASCII control chars to block header injection.
  - `escapeHtml()` escapes `&`, `<`, `>`, `"`, `'` before embedding text in Resend HTML emails.
  - `isSafeExternalUrl()` permits only `http:` / `https:` URLs for optional project links.
- **Anti-Spam Protections**:
  - Invisible honeypot field (`website`, `tabIndex={-1}`, `aria-hidden="true"`) silently drops bot submissions without revealing rejection.
  - Sliding-window rate limiting (`src/lib/rate-limit.ts`): 5 requests per 10 minutes per client IP, backed by Upstash Redis REST when configured or per-instance memory otherwise, returning HTTP `429` with `Retry-After`.
- **Environment Isolation (`src/config/env.ts`)**: All secrets are read exclusively on the server (`RESEND_API_KEY`, `UPSTASH_REDIS_REST_TOKEN`); zero `NEXT_PUBLIC_*` prefixes on credentials.
- **HTTP Security Headers (`next.config.ts`)**:
  - `Content-Security-Policy` restricting script, style, img, font, connect, worker, frame, object, and form-action origins (allowing `blob:`/`data:` for Three.js WebGL and `https://vercel.live` for Vercel preview toolbar).
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN` (permits local `/assets/Joseph_Ananda_Tristan_CV.pdf` iframe preview while blocking external framing via `frame-ancestors 'self'`)
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- **Safe External Links**: All `target="_blank"` links include `rel="noopener noreferrer"`.

## 3. Deployment Security Checklist
- [ ] Verify `.env` and `.env*.local` are excluded by `.gitignore` and never committed.
- [ ] Configure `RESEND_API_KEY` and `UPSTASH_REDIS_REST_*` only in Vercel Project Settings → Environment Variables (marked Sensitive).
- [ ] Enable Vercel Deployment Protection for Preview deployments if restricting pre-release review.
- [ ] Keep dependencies updated via `pnpm update` and GitHub CI checks.