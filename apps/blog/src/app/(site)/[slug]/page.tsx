import { fetchPostBySlug, fetchPostCount, fetchPosts } from '@repo/api/blog';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';

const getPost = cache(async (slug: string) => fetchPostBySlug(slug));

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const total = await fetchPostCount();
  const posts = await fetchPosts(total, 0);

  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: 'Post' };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, alt: post.title }],
      publishedTime: post.publishedAt.toISOString(),
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content.split('\n\n');

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-6">
      <Link className="text-muted-foreground text-sm underline" href="/">
        All posts
      </Link>
      <p className="text-muted-foreground text-sm">{post.category}</p>
      <h1 className="font-bold text-4xl tracking-tight">{post.title}</h1>
      <div className="flex items-center gap-3 text-sm">
        <Image
          alt=""
          className="size-10 rounded-full object-cover"
          height={40}
          src={post.author.avatar}
          width={40}
        />
        <p>
          {post.author.name}
          <span className="text-muted-foreground">
            {' '}
            · {post.readingTime} min ·{' '}
            {post.publishedAt.toLocaleDateString('en-US', {
              dateStyle: 'medium',
            })}
          </span>
        </p>
      </div>
      <div className="relative aspect-[1200/630] overflow-hidden rounded-lg">
        <Image
          alt={post.title}
          className="object-cover"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          src={post.coverImage}
        />
      </div>
      <div className="flex flex-col gap-4 text-base leading-7">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
