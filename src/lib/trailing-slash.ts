/**
 * Where an address with a trailing slash moves to, with its query kept; null when the
 * address has none (the homepage "/" stays as it is).
 */
export function withoutTrailingSlash(pathname: string, search = ""): string | null {
  if (pathname.length <= 1 || !pathname.endsWith("/")) return null;
  return `${pathname.replace(/\/+$/, "") || "/"}${search}`;
}
