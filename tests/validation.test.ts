import { describe, expect, it } from "vitest";
import { buildMailtoUrl, contactSchema } from "@/lib/validation";
import { escapeHtml, isSafeExternalUrl, sanitizeSingleLine } from "@/lib/sanitize";

describe("Contact form schema & sanitization", () => {
  it("accepts a valid contact inquiry", () => {
    const parsed = contactSchema.safeParse({
      name: "Nadia Putri",
      email: "nadia@example.com",
      subject: "QA Internship Opportunity",
      message: "Hello Joseph, we would like to invite you for an interview.",
      website: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects short names, invalid emails, and short messages", () => {
    const parsed = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "Too short",
    });
    expect(parsed.success).toBe(false);
  });

  it("strips CRLF header-injection characters in single-line inputs", () => {
    const cleaned = sanitizeSingleLine("Subject\r\nBcc: attacker@evil.test");
    expect(cleaned).not.toContain("\r");
    expect(cleaned).not.toContain("\n");
    expect(cleaned).toBe("Subject Bcc: attacker@evil.test");
  });

  it("escapes HTML characters cleanly", () => {
    expect(escapeHtml(`<script>alert("xss")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
    );
  });

  it("validates external URLs safely", () => {
    expect(isSafeExternalUrl("https://wa.me/6285173294727")).toBe(true);
    expect(isSafeExternalUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeExternalUrl("data:text/html,hi")).toBe(false);
  });

  it("builds safe encoded mailto fallback URLs", () => {
    const url = buildMailtoUrl({
      recipient: "josephtristan221@gmail.com",
      name: "Hiring Lead",
      email: "hr@company.com",
      subject: "Interview Invitation",
      message: "Let us schedule a call this week.",
    });
    expect(url.startsWith("mailto:josephtristan221@gmail.com?")).toBe(true);
    expect(url).toContain("Interview%20Invitation");
  });
});