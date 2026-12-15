import { NextRequest, NextResponse } from "next/server";
import { getServerEnv } from "@/config/env";
import { PROFILE_DATA } from "@/data/profile";
import { checkContactRateLimit } from "@/lib/rate-limit";
import { escapeHtml } from "@/lib/sanitize";
import { buildMailtoUrl, contactSchema } from "@/lib/validation";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rateLimit = await checkContactRateLimit(ip);

  if (!rateLimit.allowed) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((rateLimit.resetAtMs - Date.now()) / 1000)
    );
    return NextResponse.json(
      {
        ok: false,
        mode: "mailto-fallback",
        message: "Too many contact requests. Please wait a few minutes or email directly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSec) },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        mode: "mailto-fallback",
        message: "Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        mode: "mailto-fallback",
        message: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot triggered: pretend success without dispatching email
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
      return NextResponse.json(
        {
          ok: true,
          mode: "mailto-fallback",
          message:
            "Email provider could not process the request right now. You can send via your email client below.",
          mailtoUrl,
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "resend",
      message: "Message delivered successfully. Joseph will respond as soon as possible.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: true,
        mode: "mailto-fallback",
        message:
          "Email delivery service is temporarily unreachable. Use your email client below to complete sending.",
        mailtoUrl,
      },
      { status: 200 }
    );
  }
}