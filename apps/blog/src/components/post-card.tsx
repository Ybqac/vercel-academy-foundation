import type { BlogPost } from '@repo/api/blog';
import Image from 'next/image';
import Link from 'next/link';

export function PostCard({
  post,
  priority = false,
}: {
  post: BlogPost;
  priority?: boolean;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border">
      <Link className="relative aspect-[1200/630]" href={`/${post.slug}`}>
        <Image
          alt=""
          className="object-cover"
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          src={post.coverImage}
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-muted-foreground text-xs">{post.category}</p>
        <h2 className="font-medium text-lg">
          <Link href={`/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="line-clamp-3 text-muted-foreground text-sm">
          {post.excerpt}
        </p>
        <p className="mt-auto text-muted-foreground text-xs">
          {post.author.name} · {post.readingTime} min ·{' '}
          {post.publishedAt.toLocaleDateString('en-US', {
            dateStyle: 'medium',
          })}
        </p>
      </div>
    </article>
  );
}
