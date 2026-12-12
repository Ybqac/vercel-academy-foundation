export function getPublicSiteUrls() {
  const webUrl = process.env.NEXT_PUBLIC_WEB_URL;
  const blogUrl = process.env.NEXT_PUBLIC_BLOG_URL;

  if (!(webUrl && blogUrl)) {
    throw new Error('NEXT_PUBLIC_WEB_URL and NEXT_PUBLIC_BLOG_URL must be set');
  }

  return { webUrl, blogUrl };
}
