/**
 * Validates a `next=` redirect target coming from untrusted URL input.
 *
 * Returns the input unchanged when it is a safe same-origin path
 * (starts with exactly one `/`, not `//`, no scheme, no backslashes).
 * Returns `null` for anything that could trigger an open-redirect.
 */
export function ensureSafePath(next: string | null | undefined): string | null {
  if (!next || typeof next !== "string") return null;
  const trimmed = next.trim();
  if (trimmed.length === 0) return null;
  // Must start with a single forward slash
  if (!trimmed.startsWith("/")) return null;
  // Reject protocol-relative URLs like //evil.com
  if (trimmed.startsWith("//")) return null;
  // Reject anything containing a backslash (Windows-style paths / IE quirks)
  if (trimmed.includes("\\")) return null;
  // Reject inline schemes hidden after the slash (e.g. /%2f%2f, /javascript:...)
  if (/^\/\s*(javascript|data|vbscript|file):/i.test(trimmed)) return null;
  // Reject %2F%2F (encoded //)
  if (/^\/%2[fF]/.test(trimmed)) return null;
  return trimmed;
}
