"use client";

import { SEARCH_DEBOUNCE_MS } from "@/lib/constants";
import { debounce } from "@/lib/debounce";
import { useGetCategoriesQuery } from "@/store/api/productsApi";
import { setFilterDrawerOpen, setView } from "@/store/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { DirectoryFilters, SortOption } from "@/types/product";
import { useEffect, useMemo, useState } from "react";

interface FilterControlsProps {
  filters: DirectoryFilters;
  onChange: (partial: Partial<DirectoryFilters>) => void;
  compact?: boolean;
}

export function FilterControls({
  filters,
  onChange,
  compact = false,
}: FilterControlsProps) {
  const { data: categories = [] } = useGetCategoriesQuery();
  const [searchInput, setSearchInput] = useState(filters.search);
  const [prevSearch, setPrevSearch] = useState(filters.search);
  const dispatch = useAppDispatch();
  const view = useAppSelector((state) => state.ui.view);

  if (filters.search !== prevSearch) {
    setPrevSearch(filters.search);
    setSearchInput(filters.search);
  }

  const emitSearch = useMemo(
    () =>
      debounce((value: string) => {
        onChange({ search: value, page: 1 });
      }, SEARCH_DEBOUNCE_MS),
    [onChange],
  );

  useEffect(() => () => emitSearch.cancel(), [emitSearch]);

  return (
    <div className={compact ? "space-y-4" : "flex flex-col gap-3 lg:flex-row lg:items-end"}>
      <label className="block flex-1 text-sm">
        <span className="mb-1 block text-stone-500">Search</span>
        <input
          value={searchInput}
          onChange={(event) => {
            setSearchInput(event.target.value);
            emitSearch(event.target.value);
          }}
          placeholder="Search products…"
          className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5 outline-none ring-[#c5b48a] focus:ring-2"
        />
      </label>
      <label className="block text-sm lg:w-56">
        <span className="mb-1 block text-stone-500">Category</span>
        <select
          value={filters.category}
          onChange={(event) =>
            onChange({ category: event.target.value, page: 1 })
          }
          className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm lg:w-48">
        <span className="mb-1 block text-stone-500">Sort</span>
        <select
          value={filters.sort}
          onChange={(event) =>
            onChange({ sort: event.target.value as SortOption, page: 1 })
          }
          className="w-full rounded-2xl border border-stone-300 bg-white px-3 py-2.5"
        >
          <option value="">Default</option>
          <option value="price_asc">Price · low to high</option>
          <option value="price_desc">Price · high to low</option>
          <option value="title_asc">Title · A–Z</option>
          <option value="title_desc">Title · Z–A</option>
        </select>
      </label>
      {!compact ? (
        <div className="flex items-center gap-2">
          <div className="hidden rounded-full border border-stone-300 p-1 sm:flex">
            <button
              type="button"
              onClick={() => dispatch(setView("table"))}
              className={`rounded-full px-3 py-1.5 text-sm ${view === "table" ? "bg-[#1f2a24] text-white" : "text-stone-600"}`}
            >
              Table
            </button>
            <button
              type="button"
              onClick={() => dispatch(setView("cards"))}
              className={`rounded-full px-3 py-1.5 text-sm ${view === "cards" ? "bg-[#1f2a24] text-white" : "text-stone-600"}`}
            >
              Cards
            </button>
          </div>
          <button
            type="button"
            className="rounded-full border border-stone-300 px-3 py-2 text-sm lg:hidden"
            onClick={() => dispatch(setFilterDrawerOpen(true))}
          >
            Filters
          </button>
        </div>
      ) : null}
    </div>
  );
}
