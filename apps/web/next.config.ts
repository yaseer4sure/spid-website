import type { NextConfig } from "next";
import {
  frameAncestors,
  studioOriginForBuild,
} from "./src/lib/contentSecurityPolicy";
import {
  legacyRedirects,
  trailingSlashRedirect,
} from "./src/lib/redirects/legacy-redirects";

const trustedFrameAncestors = frameAncestors(
  studioOriginForBuild(
    process.env.NEXT_PUBLIC_SANITY_STUDIO_URL,
    process.env.VERCEL === "1",
  ),
);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
  async redirects() {
    return [...legacyRedirects, trailingSlashRedirect];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: `frame-ancestors ${trustedFrameAncestors}`,
          },
        ],
      },
      {
        source: "/insights/:slug/read/edition",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "sandbox allow-scripts allow-downloads allow-modals; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
          },
          { key: "X-Robots-Tag", value: "noindex, follow" },
        ],
      },
      {
        source: "/research/voices-from-the-ward/report.html",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
    ];
  },
};
export default nextConfig;
