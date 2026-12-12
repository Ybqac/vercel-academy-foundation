import { fetchPostCount, fetchPosts } from '@repo/api/blog';
import { PageHeader } from '@repo/ui/components/page-header';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PostCard } from '../../components/post-card';

const PAGE_SIZE = 9;

export const metadata: Metadata = {
  description: 'Notes from ACME on product, engineering, and design.',
  alternates: { canonical: '/' },
};

type BlogPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const query = await searchParams;
  const page = readPage(query.page);
  const [posts, total] = await Promise.all([
    fetchPosts(PAGE_SIZE, (page - 1) * PAGE_SIZE),
    fetchPostCount(),
  ]);
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  if (page > pageCount) {
    notFound();
  }

  return (
    <main className="flex flex-col gap-8">
      <PageHeader
        description="Writing from the ACME team on how we design, build, and run products."
        title="Blog"
      />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <li key={post.id}>
            <PostCard post={post} priority={index === 0} />
          </li>
        ))}
      </ul>
      <Pagination page={page} pageCount={pageCount} />
    </main>
  );
}

function Pagination({ page, pageCount }: { page: number; pageCount: number }) {
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className="flex flex-wrap gap-2">
      {pages.map((item) =>
        item === page ? (
          <span
            aria-current="page"
            className="inline-flex h-9 min-w-9 items-center justify-center rounded-md bg-primary px-3 text-primary-foreground text-sm"
            key={item}
          >
            {item}
          </span>
        ) : (
          <Link
            className="inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm"
            href={item === 1 ? '/' : `/?page=${item}`}
            key={item}
          >
            {item}
          </Link>
        ),
      )}
    </nav>
  );
}

function readPage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number(raw);

  if (!(raw && Number.isInteger(page)) || page < 1) {
    return 1;
  }

  return page;
}
