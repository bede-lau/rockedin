import type { NextConfig } from "next";

const versionedSample = "/sample-images/:version([a-f0-9]{16})/:file";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async headers() {
    return [
      {
        source: versionedSample,
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, immutable" },
        ],
      },
    ];
  },
  async rewrites() {
    return [{ source: versionedSample, destination: "/sample-images/:file" }];
  },
};

export default nextConfig;
