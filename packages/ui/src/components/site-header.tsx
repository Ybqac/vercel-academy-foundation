'use client';

import { cn } from '@repo/ui/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type SiteNavLink = {
  href: string;
  label: string;
  external?: boolean;
};

export function SiteHeader({
  brand,
  links,
}: {
  brand: string;
  links: SiteNavLink[];
}) {
  const pathname = usePathname();

  return (
    <header className="border-b">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link className="font-semibold tracking-tight" href="/">
          {brand}
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-1">
          {links.map((link) => (
            <NavItem currentPath={pathname} key={link.href} link={link} />
          ))}
        </nav>
      </div>
    </header>
  );
}

function NavItem({
  link,
  currentPath,
}: {
  link: SiteNavLink;
  currentPath: string;
}) {
  const active =
    !link.external &&
    (link.href === '/'
      ? currentPath === '/'
      : currentPath === link.href || currentPath.startsWith(`${link.href}/`));
  const className = cn(
    'rounded-md px-2 py-1 text-muted-foreground text-sm hover:text-foreground',
    active && 'font-medium text-foreground'
  );

  if (link.external) {
    return (
      <a className={className} href={link.href}>
        {link.label}
      </a>
    );
  }

  return (
    <Link
      aria-current={active ? 'page' : undefined}
      className={className}
      href={link.href}
    >
      {link.label}
    </Link>
  );
}
