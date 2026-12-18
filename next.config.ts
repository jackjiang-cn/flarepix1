import type { NextConfig } from "next";
import { cdnUrl } from "./src/config/cdn";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/media/quick-n-body/v2/quiikbody-fitness-commercial-4k-hls-v1.mp4",
        destination: cdnUrl("/works/brand-film/quiikbody-fitness-commercial-4k-hls-v1.mp4"),
      },
    ];
  },
  async headers() {
    return [
      // Do not mark missing or failed R2 objects immutable.
      ...[
        "master.m3u8", "index-480p.m3u8", "index-720p.m3u8", "index-1080p.m3u8",
        "init-480p.mp4", "init-720p.mp4", "init-1080p.mp4",
      ].map((file) => ({
        source: "/media/quick-n-body/v1/" + file,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      })),
    ];
  },
  async redirects() {
    return [
      {
        source: "/privacy",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/services/video-others",
        destination: "/work?videocategory=video-others#category-archive",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.flarepix.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
