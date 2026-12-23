import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      { source: '/v/1.0.0/:path*', destination: '/v1/:path*', permanent: false },
      { source: '/v/1.0.2/:path*', destination: '/v2/:path*', permanent: false },
      { source: '/v/3.0.0/:path*', destination: '/v3/:path*', permanent: false },
    ];
  },
};

export default nextConfig;
