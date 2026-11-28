import type { Metadata } from 'next';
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
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: '/',
    images: [{ url: site.ogImage.src, width: site.ogImage.width, height: site.ogImage.height, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
    images: [site.ogImage.src],
  },
};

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
    </html>
  );
}
