import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

// /robots.txt: everything may be crawled. Vercel already sends `X-Robots-Tag: noindex` on preview
// deployments, so only the production domain gets indexed.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
