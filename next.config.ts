import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Production runs on cPanel Node.js hosting (CloudLinux Node.js Selector,
// Passenger) at registerdomain.co.za. "standalone" builds a self-contained
// server (server.js plus only the modules it needs), so the host never has to
// install packages or build. See DEPLOYMENT.md.
const site: NextConfig = {
  output: "standalone",
  pageExtensions: ["ts", "tsx", "mdx"],
  poweredByHeader: false,
  agentRules: false,
  // The site is served from the root of its domain. The page curtain reads this.
  env: { NEXT_PUBLIC_BASE_PATH: "" },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

/*
  The static preview bundle (npm run preview:bundle) is a review copy of the
  built pages that runs without a server. It is not a deployment target: the
  enquiry action is swapped for a stand-in that sends nothing, and images are
  served as they are. scripts/preview-bundle.mjs rewrites the placeholder base
  path afterwards so the copy works from any folder.
*/
const previewBundle: NextConfig = {
  pageExtensions: site.pageExtensions,
  poweredByHeader: false,
  agentRules: false,
  output: "export",
  distDir: ".next-preview",
  trailingSlash: true,
  basePath: "/__preview_root__",
  env: { NEXT_PUBLIC_BASE_PATH: "/__preview_root__" },
  images: { unoptimized: true },
  turbopack: { resolveAlias: { "@/app/contact/actions": "./lib/enquiry/preview-action.ts" } },
};

const nextConfig = process.env.PREVIEW_BUNDLE === "1" ? previewBundle : site;

const withMDX = createMDX({});

export default withMDX(nextConfig);
