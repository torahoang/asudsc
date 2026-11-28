import type { NextConfig } from "next";
import { recruiting } from "./content/recruiting";
import { shortLinks } from "./content/redirects";

const nextConfig: NextConfig = {
  // Every image and video is self-hosted in public/ (Phase 1), so no remote image hosts are allowed.

  poweredByHeader: false,

  async redirects() {
    return [
      // Pages that moved for good: permanent (308).
      // The events page used to live at /Events_page during development.
      { source: "/Events_page", destination: "/events", permanent: true },
      // Webflow had this rule too (its SEO title for /core-team was "Members").
      { source: "/members", destination: "/core-team", permanent: true },

      // Officer application: Webflow sent both to the Google Form. The form changes each recruiting
      // cycle, so they follow content/recruiting.ts → applyUrl and are temporary (307).
      { source: "/officer-hiring", destination: recruiting.applyUrl, permanent: false },
      { source: "/officer", destination: recruiting.applyUrl, permanent: false },

      // The 15 short links from Webflow, temporary (307): see content/redirects.ts.
      ...shortLinks.map((link) => ({ ...link, permanent: false })),
    ];
  },

  async headers() {
    return [
      {
        // Same protections the Webflow site sent ("secure frame headers"). Vercel adds HSTS itself.
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
