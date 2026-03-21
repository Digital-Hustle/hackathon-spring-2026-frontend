export function EditableProfileCardSkeleton() {
  return (
    <section className="border-border/70 bg-card flex h-full flex-col rounded-[32px] border">
      <div className="border-border/60 flex flex-col gap-4 border-b px-5 py-5 sm:px-6 lg:px-8">
        <div className="bg-muted h-8 w-56 animate-pulse rounded" />
        <div className="bg-muted h-4 w-80 animate-pulse rounded" />
      </div>

      <div className="p-5 sm:p-6 lg:p-8">
        <div className="grid gap-4 md:grid-cols-2 xl:max-w-4xl">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="space-y-2"
            >
              <div className="bg-muted h-4 w-28 animate-pulse rounded" />
              <div className="bg-muted h-12 w-full animate-pulse rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
