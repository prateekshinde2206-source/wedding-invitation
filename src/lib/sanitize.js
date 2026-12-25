// Client-side XSS / injection sanitization & length guard for guest inputs
export function sanitizeInput(raw, maxLen = 180) {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[<>]/g, '') // Strip HTML tag brackets
    .replace(/javascript:/gi, '') // Strip JS URI schemes
    .replace(/on\w+=/gi, '') // Strip inline event handler patterns
    .replace(/[\u0000-\u001F\u007F]/g, ' ') // Strip control characters
    .trim()
    .slice(0, maxLen);
}
