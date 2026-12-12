import Link from 'next/link';

export default function SiteNotFound() {
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <h1 className="font-bold text-3xl tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">That page is not on the ACME blog.</p>
      <Link className="w-fit underline underline-offset-4" href="/">
        All posts
      </Link>
    </div>
  );
}
