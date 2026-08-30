import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow the `?v=` cache-busting query used on local screenshots/gallery
    // images (see data/asset-version.ts) so replacing a file at the same
    // path actually shows up instead of serving Next's immutable image cache.
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
