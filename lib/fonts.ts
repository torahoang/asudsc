import localFont from 'next/font/local';
import { Inter } from 'next/font/google';

// Product Sans: the site font. Same latin woff2 files Google Fonts served to the
// old CSS @import, now self-hosted so they no longer block rendering.
export const productSans = localFont({
  src: [
    { path: '../assets/fonts/ProductSans-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/ProductSans-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-product-sans',
  display: 'swap',
});

// Inter: available as the `font-body` utility. Not preloaded because no
// component uses it yet, so it costs nothing until something does.
export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-inter',
  display: 'swap',
  preload: false,
});
