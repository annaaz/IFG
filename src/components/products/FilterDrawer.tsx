"use client";

import { FilterControls } from "@/components/products/FilterControls";
import { setFilterDrawerOpen, setView } from "@/store/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { DirectoryFilters } from "@/types/product";

interface FilterDrawerProps {
  filters: DirectoryFilters;
  onChange: (partial: Partial<DirectoryFilters>) => void;
}

export function FilterDrawer({ filters, onChange }: FilterDrawerProps) {
  const open = useAppSelector((state) => state.ui.filterDrawerOpen);
  const view = useAppSelector((state) => state.ui.view);
  const dispatch = useAppDispatch();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-stone-900/40 transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => dispatch(setFilterDrawerOpen(false))}
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[min(22rem,100%)] bg-[#f6f1e8] p-5 shadow-2xl transition-transform lg:hidden ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-xl">Filters</h2>
          <button
            type="button"
            onClick={() => dispatch(setFilterDrawerOpen(false))}
            className="rounded-full px-3 py-1 text-sm text-stone-500"
          >
            Close
          </button>
        </div>
        <FilterControls filters={filters} onChange={onChange} compact />
        <div className="mt-6">
          <p className="mb-2 text-sm text-stone-500">Layout</p>
          <div className="flex rounded-full border border-stone-300 p-1">
            <button
              type="button"
              onClick={() => dispatch(setView("table"))}
              className={`flex-1 rounded-full py-1.5 text-sm ${view === "table" ? "bg-[#1f2a24] text-white" : ""}`}
            >
              Table
            </button>
            <button
              type="button"
              onClick={() => dispatch(setView("cards"))}
              className={`flex-1 rounded-full py-1.5 text-sm ${view === "cards" ? "bg-[#1f2a24] text-white" : ""}`}
            >
              Cards
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
