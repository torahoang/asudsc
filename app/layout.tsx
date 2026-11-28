import type { Metadata } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import { inter, productSans } from '@/lib/fonts';
import { site } from '@/content/site';
import { overlayBootScript } from '@/components/layout/PageLoadOverlay/bootScript';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.shortName,
  // Only what every page shares. Each page's og:title / og:description fall back to its own title
  // and description, and the share image comes from app/opengraph-image.jpg (Twitter reuses it).
  // A page that sets openGraph.images itself (event pages: the poster) keeps its own image.
  openGraph: {
    type: 'website',
    siteName: site.name,
  },
  twitter: {
    card: 'summary_large_image',
  },
};

// GA4 only on the production deployment, so local runs and Vercel previews don't count as visits.
const loadAnalytics = process.env.VERCEL_ENV === 'production';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the boot script adds data-* attributes to <html> before React hydrates.
    <html lang="en" className={`${productSans.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before the first paint: decides whether the loading curtain shows (plan/08). */}
        <script dangerouslySetInnerHTML={{ __html: overlayBootScript(site.loadingOverlay) }} />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen pt-[79px]">{children}</main>
        <Footer />
      </body>
      {loadAnalytics && <GoogleAnalytics gaId={site.gaId} />}
    </html>
  );
}
