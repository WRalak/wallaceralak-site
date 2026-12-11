import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  // Send the bare domain to www so Google sees one address, not two.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "wallaceralak.co.ke" }],
        destination: "https://www.wallaceralak.co.ke/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
