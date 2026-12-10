interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-stone-300 bg-white/60 px-6 py-16 text-center">
      <p className="font-serif text-2xl text-stone-800">No matching stock</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
        Nothing in the catalog matches this search and filter combination. Try a
        broader query or clear the current filters.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-full bg-[#1f2a24] px-4 py-2 text-sm text-white"
      >
        Reset filters
      </button>
    </div>
  );
}
