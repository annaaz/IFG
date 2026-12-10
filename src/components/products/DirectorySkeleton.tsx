export function DirectorySkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-16 rounded-2xl bg-stone-200/80"
        />
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="grid animate-pulse grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="h-64 rounded-3xl bg-stone-200/80" />
      ))}
    </div>
  );
}
