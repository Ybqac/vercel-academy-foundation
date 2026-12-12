import { getPublicSiteUrls } from '@repo/ui/lib/site-urls';
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const { webUrl } = getPublicSiteUrls();

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', webUrl).href,
  };
}
