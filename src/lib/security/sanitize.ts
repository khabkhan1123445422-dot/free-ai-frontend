/**
 * Frontend Input Sanitizer
 * Strips XSS payloads from any user-typed text before sending to the API
 */

const DANGEROUS = /<script|<iframe|javascript:|data:text\/html|vbscript:|onload\s*=|onerror\s*=/gi;

export function sanitizeText(value: string, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.replace(DANGEROUS, '').slice(0, maxLength).trim();
}

export function sanitizeFilename(name: string): string {
  return name
    .replace(/\.\./g, '.')            // no path traversal
    .replace(/[<>:"/\\|?*]/g, '_')   // no shell-dangerous chars
    .slice(0, 100);
}
