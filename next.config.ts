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
      {
        source: "/media/quick-n-body/v1/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/media/quick-n-body/v1/:segment(segment-[^/]+\\.m4s)",
        headers: [{ key: "Content-Type", value: "video/iso.segment" }],
      },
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
      new URL("https://www.flarepix.com/media/cases/gagaku-baby-carrier/gagaku-baby-carrier-kitchen-finished-v1.webp"),
      {
        protocol: "https",
        hostname: "media.flarepix.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
