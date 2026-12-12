export default function LoadingPost() {
  return (
    <div aria-busy="true" className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="h-4 w-24 animate-pulse rounded-md bg-muted" />
      <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
      <div className="aspect-[1200/630] animate-pulse rounded-lg bg-muted" />
      <div className="flex flex-col gap-3">
        <div className="h-4 w-full animate-pulse rounded-md bg-muted" />
        <div className="h-4 w-full animate-pulse rounded-md bg-muted" />
        <div className="h-4 w-2/3 animate-pulse rounded-md bg-muted" />
      </div>
    </div>
  );
}
