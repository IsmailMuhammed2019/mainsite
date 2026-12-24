import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Addresses that existed on the previous site.
  redirects: async () => [
    { source: "/mainpage", destination: "/", permanent: true },
    { source: "/verifyng/components/:path*", destination: "/verifyng", permanent: true },
  ],
};

export default nextConfig;
