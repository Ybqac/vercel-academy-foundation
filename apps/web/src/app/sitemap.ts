import { getPublicSiteUrls } from '@repo/ui/lib/site-urls';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const { webUrl } = getPublicSiteUrls();

  return ['/', '/gallery', '/about', '/contact'].map((path) => ({
    url: new URL(path, webUrl).href,
  }));
}
