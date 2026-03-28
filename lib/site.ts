/**
 * Base path URL của repo trên GitHub Pages (project site).
 * Giữ đồng bộ khi đổi tên repo — cập nhật cả workflow `.github/workflows/pages.yml`.
 */
export const GITHUB_PAGES_REPOSITORY_BASE =
  "/-Thanh-Ambrosio-Va-Bi-Quyet-Chinh-Phuc-Long-Nguoi";

/** Tiền tố đường dẫn `public/` khi build GitHub Pages (DEPLOY_TARGET=github-pages). */
export function publicAsset(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (process.env.DEPLOY_TARGET === "github-pages") {
    return `${GITHUB_PAGES_REPOSITORY_BASE}${normalized}`;
  }
  return normalized;
}

/**
 * Canonical site URL for metadata, sitemap, robots, and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://example.com).
 */
export function getSiteUrl(): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (env) {
    return env.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  }
  return "http://localhost:3000";
}
