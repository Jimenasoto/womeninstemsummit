import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // This is a mostly-static marketing site with no real dynamic data
  // fetching, so we skip Cache Components (PPR). It adds complexity
  // (required Suspense boundaries, "use cache" directives) this project
  // doesn't need.
  images: {
    // next/image needs to know which external hosts it's allowed to
    // optimize. Add a remotePattern here if you ever load a photo from a
    // URL instead of /public (e.g. a CMS or Google Drive link).
    remotePatterns: [],
    // A few sponsor/campus logos are local SVGs (sourced from Wikimedia
    // Commons for sponsor recognition). next/image blocks SVG by default
    // since an SVG can embed a <script>; this re-allows it but sandboxes
    // whatever renders, per Next's own recommended CSP for this setting.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
