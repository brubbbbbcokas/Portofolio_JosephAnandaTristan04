import { z } from "zod";
import {
  sanitizeMultiline,
  sanitizeSingleLine,
  stripHtmlTags,
} from "@/lib/sanitize";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer.")
    .transform((v) => stripHtmlTags(sanitizeSingleLine(v))),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer.")
    .transform(sanitizeSingleLine),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(150, "Subject must be 150 characters or fewer.")
    .transform((v) => stripHtmlTags(sanitizeSingleLine(v))),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2,000 characters or fewer.")
    .transform((v) => stripHtmlTags(sanitizeMultiline(v))),
  // Honeypot trap field: legitimate users leave this empty
  website: z.string().max(200).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ValidatedContact = z.output<typeof contactSchema>;

export function buildMailtoUrl(params: {
  recipient: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const cleanSubject = sanitizeSingleLine(params.subject);
  const body = [
    `From: ${sanitizeSingleLine(params.name)} (${sanitizeSingleLine(params.email)})`,
    "",
    sanitizeMultiline(params.message),
  ].join("\n");

  const query = new URLSearchParams({
    subject: `[Portfolio] ${cleanSubject}`,
    body,
  });

  return `mailto:${params.recipient}?${query.toString().replace(/\+/g, "%20")}`;
}
