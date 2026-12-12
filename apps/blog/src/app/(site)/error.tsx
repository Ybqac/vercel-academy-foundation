'use client';

import { Button } from '@repo/ui/components/button';

export default function BlogError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex max-w-xl flex-col gap-4" role="alert">
      <h1 className="font-bold text-3xl tracking-tight">Something went wrong</h1>
      <p className="text-muted-foreground">{error.message}</p>
      <Button className="w-fit" onClick={reset} type="button">
        Try again
      </Button>
    </div>
  );
}
