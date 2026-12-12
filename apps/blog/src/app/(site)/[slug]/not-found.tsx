import Link from 'next/link';

export default function PostNotFound() {
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <h1 className="font-bold text-3xl tracking-tight">Post not found</h1>
      <p className="text-muted-foreground">
        That article is not in the ACME blog.
      </p>
      <Link className="w-fit underline underline-offset-4" href="/">
        All posts
      </Link>
    </div>
  );
}
