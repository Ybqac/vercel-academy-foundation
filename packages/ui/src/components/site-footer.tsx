const COPYRIGHT_YEAR = 2026;

export function SiteFooter({ brand }: { brand: string }) {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col gap-2 px-4 py-8 text-muted-foreground text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          {brand} · {COPYRIGHT_YEAR}
        </p>
        <p>Company data on this site is fictional.</p>
      </div>
    </footer>
  );
}
