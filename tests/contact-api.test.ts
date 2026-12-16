import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";
import { proxy } from "@/proxy";

describe("POST /api/contact & Proxy security guards", () => {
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
  });

  it("blocks SQLi probe payloads with 400", async () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.15",
      },
      body: JSON.stringify({
        name: "Tester",
        email: "tester@example.com",
        subject: "Inquiry",
        message: "SELECT * FROM users UNION SELECT username, password FROM accounts",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
  });

  it("rejects oversized payloads (> 16 KB) with 413", async () => {
    const huge = "A".repeat(20_000);
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.16",
      },
      body: JSON.stringify({
        name: "Tester",
        email: "tester@example.com",
        subject: "Oversized",
        message: huge,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(413);
  });

  it("blocks cross-origin POST requests with 403", async () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        origin: "https://evil-attacker.example",
        host: "localhost:3000",
        "x-forwarded-for": "198.51.100.17",
      },
      body: JSON.stringify({
        name: "Tester",
        email: "tester@example.com",
        subject: "CSRF Test",
        message: "Attempting a cross-origin contact submission.",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(403);
  });

  it("blocks GET requests to /api/contact via Next.js 16 proxy with 405", () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "GET",
    });
    const res = proxy(req);
    expect(res.status).toBe(405);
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
