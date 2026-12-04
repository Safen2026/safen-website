const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/g;

/**
 * Strips ASCII control characters (including CR/LF) and collapses whitespace
 * so single-line inputs and mailto headers cannot be injected.
 */
export function sanitizeSingleLine(value: string, maxLength: number): string {
  return value.replace(CONTROL_CHARS_REGEX, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

/**
 * Preserves intentional line breaks for multi-line messages while removing dangerous control bytes.
 */
export function sanitizeMessage(value: string, maxLength: number): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates that a configured external URL only uses safe web or email protocols.
 */
export function getSafeHref(rawUrl: string, fallback = '#'): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;

  try {
    const parsed = new URL(trimmed, 'https://safen.ng');
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:') {
      return trimmed;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}
