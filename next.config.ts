import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The two widths the photography is served at (see components/ui/photo.tsx).
    deviceSizes: [1200, 2400],
  },
};

export default nextConfig;
