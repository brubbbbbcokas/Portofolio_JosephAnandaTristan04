import { NextRequest, NextResponse } from "next/server";
import { getServerEnv } from "@/config/env";
import { PROFILE_DATA } from "@/data/profile";
import { checkContactRateLimit } from "@/lib/rate-limit";
import { escapeHtml } from "@/lib/sanitize";
import {
  containsSuspiciousInjectionPattern,
  extractClientIp,
  isAllowedRequestOrigin,
  MAX_CONTACT_PAYLOAD_BYTES,
} from "@/lib/security";
import { buildMailtoUrl, contactSchema } from "@/lib/validation";
import type { ContactField, ContactSubmissionResult } from "@/types/portfolio";

export async function POST(
  request: NextRequest
): Promise<NextResponse<ContactSubmissionResult>> {
  if (!isAllowedRequestOrigin(request)) {
    return NextResponse.json(
      {
        ok: false,
        code: "FORBIDDEN_ORIGIN",
        mode: "mailto-fallback",
        message: "Cross-origin contact submissions are blocked.",
      },
      { status: 403 }
    );
  }

  const ip = extractClientIp(request.headers);
  const rateLimit = await checkContactRateLimit(ip);

  if (!rateLimit.allowed) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((rateLimit.resetAtMs - Date.now()) / 1000)
    );
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        mode: "mailto-fallback",
        message: "Too many contact requests. Please wait a few minutes or email directly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSec) },
      }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "BAD_REQUEST",
        mode: "mailto-fallback",
        message: "Unable to read request body.",
      },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_CONTACT_PAYLOAD_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        code: "PAYLOAD_TOO_LARGE",
        mode: "mailto-fallback",
        message: "Request payload exceeds the 16 KB safety limit.",
      },
      { status: 413 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "BAD_REQUEST",
        mode: "mailto-fallback",
        message: "Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        mode: "mailto-fallback",
        message: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Defense-in-depth inspection against SQLi / XSS probe payloads
  if (
    containsSuspiciousInjectionPattern(data.name) ||
    containsSuspiciousInjectionPattern(data.subject) ||
    containsSuspiciousInjectionPattern(data.message)
  ) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        mode: "mailto-fallback",
        message: "Input contains disallowed script or injection syntax.",
      },
      { status: 400 }
    );
  }

  // Honeypot triggered: silently neutralize bot without dispatching email
  if (data.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      mode: "resend",
      message: "Thank you. Your inquiry has been received.",
    });
  }

  const env = getServerEnv();
  const recipient = env.contactToEmail || PROFILE_DATA.contact.email;
  const mailtoUrl = buildMailtoUrl({
    recipient,
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
  });

  if (!env.resendApiKey) {
    return NextResponse.json({
      ok: true,
      mode: "mailto-fallback",
      message:
        "Server email delivery is not configured on this environment. Opening your email client with the pre-filled message.",
      mailtoUrl,
    });
  }

  try {
    const htmlBody = `
      <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#111827;">
        <h2 style="margin:0 0 12px;">New Portfolio Contact Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
        <p style="white-space:pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.contactFromEmail,
        to: [recipient],
        reply_to: data.email,
        subject: `[Portfolio] ${data.subject}`,
        html: htmlBody,
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json({
        ok: true,
        mode: "mailto-fallback",
        message:
          "Email provider could not process the request right now. You can send via your email client below.",
        mailtoUrl,
      });
    }

    return NextResponse.json({
      ok: true,
      mode: "resend",
      message: "Message delivered successfully. Joseph will respond as soon as possible.",
    });
  } catch {
    return NextResponse.json({
      ok: true,
      mode: "mailto-fallback",
      message:
        "Email delivery service is temporarily unreachable. Use your email client below to complete sending.",
      mailtoUrl,
    });
  }
}
