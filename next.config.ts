import type { NextConfig } from "next";
import { recruiting } from "./content/recruiting";

const nextConfig: NextConfig = {
  // Every image and video is self-hosted in public/ (Phase 1), so no remote image hosts are allowed.

  async redirects() {
    return [
      // Webflow had this as a 301 to the Google Form. The form changes each recruiting cycle, so it
      // is a temporary redirect to content/recruiting.ts → applyUrl (browsers don't cache it forever).
      // Copy any other rules from Webflow → Site settings → 301 Redirects.
      { source: "/officer-hiring", destination: recruiting.applyUrl, permanent: false },
      // The events page used to live at /Events_page during development.
      { source: "/Events_page", destination: "/events", permanent: true },
      // Webflow's SEO title for /core-team was "Members".
      { source: "/members", destination: "/core-team", permanent: true },
    ];
  },
};

export default nextConfig;
