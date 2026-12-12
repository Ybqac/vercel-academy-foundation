const SKELETONS = ['a', 'b', 'c', 'd', 'e', 'f'] as const;

export default function Loading() {
  return (
    <div aria-busy="true" className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="h-12 w-72 animate-pulse rounded-md bg-muted" />
        <div className="h-5 w-full max-w-xl animate-pulse rounded-md bg-muted" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKELETONS.map((id) => (
          <div className="h-40 animate-pulse rounded-lg bg-muted" key={id} />
        ))}
      </div>
    </div>
  );
}
