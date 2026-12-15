import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";

describe("POST /api/contact", () => {
  it("returns 400 with fieldErrors on invalid input", async () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.10",
      },
      body: JSON.stringify({
        name: "J",
        email: "invalid",
        subject: "a",
        message: "short",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.fieldErrors).toBeDefined();
  });

  it("returns mailto-fallback when RESEND_API_KEY is unset", async () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.11",
      },
      body: JSON.stringify({
        name: "HR Reviewer",
        email: "hr@example.com",
        subject: "QA Role",
        message: "We would like to discuss a QA internship opportunity with you.",
        website: "",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.mode).toBe("mailto-fallback");
    expect(json.mailtoUrl).toContain("mailto:josephtristan221@gmail.com");
  });

  it("silently neutralizes honeypot submissions", async () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.12",
      },
      body: JSON.stringify({
        name: "Bot Name",
        email: "bot@example.com",
        subject: "Spam Subject",
        message: "Automated spam message with more than ten characters.",
        website: "https://spam.example",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.mailtoUrl).toBeUndefined();
  });
});