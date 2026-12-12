import { SiteFooter } from '@repo/ui/components/site-footer';
import { SiteHeader } from '@repo/ui/components/site-header';
import { getPublicSiteUrls } from '@repo/ui/lib/site-urls';
import type { ReactNode } from 'react';

export default function SiteLayout({ children }: { children: ReactNode }) {
  const { blogUrl } = getPublicSiteUrls();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        brand="ACME"
        links={[
          { href: '/', label: 'Home' },
          { href: '/gallery', label: 'Gallery' },
          { href: '/about', label: 'About' },
          { href: '/contact', label: 'Contact' },
          { href: blogUrl, label: 'Blog', external: true },
        ]}
      />
      <div className="container mx-auto flex-1 px-4 py-8">{children}</div>
      <SiteFooter brand="ACME Corporation" />
    </div>
  );
}
