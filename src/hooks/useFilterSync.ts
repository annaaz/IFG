"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import {
  filtersEqual,
  filtersToQueryString,
  parseFiltersFromSearchParams,
} from "@/lib/filters";
import { setFilters } from "@/store/slices/filtersSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { DirectoryFilters } from "@/types/product";

export function useFilterSync() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const skipNextUrlWrite = useRef(false);

  useEffect(() => {
    const fromUrl = parseFiltersFromSearchParams(searchParams);
    if (!filtersEqual(fromUrl, filters)) {
      skipNextUrlWrite.current = true;
      dispatch(setFilters(fromUrl));
    }
    // Hydrate from the URL on first paint and when the query string changes
    // (refresh, shared links, back/forward).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    if (skipNextUrlWrite.current) {
      skipNextUrlWrite.current = false;
      return;
    }
    const next = filtersToQueryString(filters);
    const current = searchParams.toString();
    if (next !== current) {
      router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
    }
  }, [filters, pathname, router, searchParams]);

  const updateFilters = useCallback(
    (partial: Partial<DirectoryFilters>): void => {
      dispatch(setFilters({ ...filters, ...partial }));
    },
    [dispatch, filters],
  );

  return { filters, updateFilters };
}
