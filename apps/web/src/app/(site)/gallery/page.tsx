import { fetchGalleryCategories, fetchGalleryItems } from '@repo/api/brand';
import { PageHeader } from '@repo/ui/components/page-header';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos from ACME products, teams, offices, and events.',
  alternates: { canonical: '/gallery' },
};

type GalleryPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const query = await searchParams;
  const category = readCategory(query.category);
  const [categories, items] = await Promise.all([
    fetchGalleryCategories(),
    fetchGalleryItems(12, category),
  ]);

  return (
    <main className="flex flex-col gap-8">
      <PageHeader
        description="A look at products, offices, events, and the people who build them."
        title="Gallery"
      />
      <CategoryNav active={category} categories={categories} />
      {items.length === 0 ? (
        <p className="text-muted-foreground">No images in this category.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <li className="overflow-hidden rounded-lg border" key={item.id}>
              <div className="relative aspect-[4/3]">
                <Image
                  alt={item.title}
                  className="object-cover"
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  src={item.imageUrl}
                />
              </div>
              <div className="flex flex-col gap-2 p-4">
                <p className="text-muted-foreground text-xs">{item.category}</p>
                <h2 className="font-medium">{item.title}</h2>
                <p className="line-clamp-3 text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function CategoryNav({
  categories,
  active,
}: {
  categories: string[];
  active?: string;
}) {
  const links = [
    { href: '/gallery', label: 'All', selected: !active },
    ...categories.map((item) => ({
      href: `/gallery?category=${encodeURIComponent(item)}`,
      label: item,
      selected: active === item,
    })),
  ];

  return (
    <nav aria-label="Gallery categories" className="flex flex-wrap gap-2">
      {links.map((link) => (
        <Link
          aria-current={link.selected ? 'page' : undefined}
          className={
            link.selected
              ? 'rounded-full bg-primary px-3 py-1 text-primary-foreground text-sm'
              : 'rounded-full border px-3 py-1 text-sm'
          }
          href={link.href}
          key={link.label}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function readCategory(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}
