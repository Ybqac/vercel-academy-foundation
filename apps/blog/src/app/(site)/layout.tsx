import { SiteFooter } from '@repo/ui/components/site-footer';
import { SiteHeader } from '@repo/ui/components/site-header';
import { getPublicSiteUrls } from '@repo/ui/lib/site-urls';
import type { ReactNode } from 'react';

export default function SiteLayout({ children }: { children: ReactNode }) {
  const { webUrl } = getPublicSiteUrls();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        brand="ACME Blog"
        links={[
          { href: '/', label: 'Posts' },
          { href: webUrl, label: 'ACME', external: true },
        ]}
      />
      <div className="container mx-auto flex-1 px-4 py-8">{children}</div>
      <SiteFooter brand="ACME Blog" />
    </div>
  );
}
