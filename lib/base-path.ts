/**
 * Public files (`public/assets`, `public/app-screenshots`) are not rewritten by
 * Next.js `basePath`. Prefix root-relative URLs when the site is built for
 * GitHub Pages (`NEXT_PUBLIC_BASE_PATH=/yuttle-website`).
 */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
  if (!base) return path;
  if (path === base || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}
