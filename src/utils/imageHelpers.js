/**
 * Whether next/image may resize and convert this image (to WebP at the
 * displayed size). Must match images.remotePatterns in next.config.js.
 * Anything else (SVGs, links admins paste from other sites) is served as-is,
 * because next/image throws on hosts it is not configured for.
 */
export function shouldOptimizeImage(src) {
  if (!src || typeof src !== "string") return false;
  if (src.split("?")[0].toLowerCase().endsWith(".svg")) return false;
  if (src.startsWith("/")) return true;

  try {
    const url = new URL(src);
    if (url.protocol !== "https:") return false;
    if (url.hostname === "assets.academically.com") return true;
    return (
      url.hostname === "s3.ap-south-1.amazonaws.com" &&
      url.pathname.startsWith("/assets.academically.com/")
    );
  } catch {
    return false;
  }
}
