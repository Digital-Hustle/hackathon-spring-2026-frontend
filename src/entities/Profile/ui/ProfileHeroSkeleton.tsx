export function ProfileHeroSkeleton() {
  return (
    <section className="border-border/70 bg-card overflow-hidden rounded-[32px] border">
      <div className="px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-4">
            <div className="bg-muted h-28 w-28 animate-pulse rounded-[30px]" />

            <div className="min-w-0 flex-1 pt-1">
              <div className="bg-muted mb-3 h-4 w-24 animate-pulse rounded" />
              <div className="bg-muted mb-3 h-8 w-56 animate-pulse rounded" />
              <div className="bg-muted mb-5 h-4 w-32 animate-pulse rounded" />
              <div className="bg-muted h-4 w-64 animate-pulse rounded" />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="bg-muted h-9 w-24 animate-pulse rounded-full" />
            <div className="bg-muted h-9 w-28 animate-pulse rounded-full" />
            <div className="bg-muted h-9 w-24 animate-pulse rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
