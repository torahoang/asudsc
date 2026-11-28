import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Migration only: lets next/image load files still hosted on Webflow's CDN.
    // Remove before launch, once every asset lives in public/ (plan/07-launch.md).
    remotePatterns: [{ protocol: "https", hostname: "cdn.prod.website-files.com" }],
  },

  async redirects() {
    return [
      // Existing Webflow 301. Copy any others from Webflow → Site settings → 301 Redirects.
      { source: "/officer-hiring", destination: "https://forms.gle/WwdZLZ11ssMs8GTx7", permanent: true },
      // The events page used to live at /Events_page during development.
      { source: "/Events_page", destination: "/events", permanent: true },
    ];
  },
};

export default nextConfig;
