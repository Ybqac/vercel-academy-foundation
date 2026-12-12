import { fetchPostCount, fetchPosts } from '@repo/api/blog';
import { getPublicSiteUrls } from '@repo/ui/lib/site-urls';
import type { MetadataRoute } from 'next';

const PAGE_SIZE = 9;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { blogUrl } = getPublicSiteUrls();
  const total = await fetchPostCount();
  const posts = await fetchPosts(total, 0);
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pages = Array.from({ length: pageCount }, (_, index) =>
    index === 0 ? '/' : `/?page=${index + 1}`
  );

  return [
    ...pages.map((path) => ({ url: new URL(path, blogUrl).href })),
    ...posts.map((post) => ({
      url: new URL(`/${post.slug}`, blogUrl).href,
      lastModified: post.publishedAt,
    })),
  ];
}
