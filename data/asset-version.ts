// Next.js caches optimized images "immutable" at their exact URL (see
// node_modules/next/dist/docs .../image.md#minimumcachettl) and browsers
// honor that even through a hard refresh for images that load lazily.
// Bump this whenever you replace an image file at an existing path so
// visitors (and your own browser) actually see the new version.
export const ASSET_VERSION = "3";

export function withVersion(url: string): string {
  return `${url}?v=${ASSET_VERSION}`;
}
