/**
 * Strips ASCII control characters (except standard newlines where allowed)
 * and prevents CR/LF header injection in email subjects/headers.
 */
export function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim();
}

export function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

/**
 * Strips raw HTML angle brackets/tags from text inputs as defense-in-depth
 * against reflected/stored XSS payloads in email templates or logs.
 */
export function stripHtmlTags(value: string): string {
  return value.replace(/<[^>]*>/g, "").trim();
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Validates external URLs to ensure only safe protocols are rendered.
 */
export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
