export function getServerEnv() {
  return {
    resendApiKey: process.env.RESEND_API_KEY?.trim() || "",
    contactFromEmail:
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Portfolio Contact <onboarding@resend.dev>",
    contactToEmail:
      process.env.CONTACT_TO_EMAIL?.trim() || "josephtristan221@gmail.com",
    upstashRedisRestUrl: process.env.UPSTASH_REDIS_REST_URL?.trim() || "",
    upstashRedisRestToken: process.env.UPSTASH_REDIS_REST_TOKEN?.trim() || "",
  };
}