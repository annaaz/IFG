import type { DirectoryFilters, SortOption } from "@/types/product";

export const DEFAULT_FILTERS: DirectoryFilters = {
  search: "",
  category: "",
  sort: "",
  page: 1,
};

const SORT_OPTIONS: ReadonlyArray<SortOption> = [
  "",
  "price_asc",
  "price_desc",
  "title_asc",
  "title_desc",
];

export function isSortOption(value: string): value is SortOption {
  return (SORT_OPTIONS as ReadonlyArray<string>).includes(value);
}

export function parseFiltersFromSearchParams(
  params: URLSearchParams,
): DirectoryFilters {
  const search = params.get("search") ?? "";
  const category = params.get("category") ?? "";
  const sortRaw = params.get("sort") ?? "";
  const sort = isSortOption(sortRaw) ? sortRaw : "";
  const pageRaw = Number.parseInt(params.get("page") ?? "1", 10);
  const page = Number.isFinite(pageRaw) && pageRaw > 0 ? pageRaw : 1;

  return { search, category, sort, page };
}

export function filtersToQueryString(filters: DirectoryFilters): string {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.category) params.set("category", filters.category);
  if (filters.sort) params.set("sort", filters.sort);
  if (filters.page > 1) params.set("page", String(filters.page));
  return params.toString();
}

export function filtersEqual(
  a: DirectoryFilters,
  b: DirectoryFilters,
): boolean {
  return (
    a.search === b.search &&
    a.category === b.category &&
    a.sort === b.sort &&
    a.page === b.page
  );
}

export function parseSort(
  sort: SortOption,
): { sortBy?: string; order?: "asc" | "desc" } {
  if (!sort) return {};
  const [sortBy, order] = sort.split("_");
  if (order !== "asc" && order !== "desc") return {};
  return { sortBy, order };
}

export function filtersToApiArgs(filters: DirectoryFilters): DirectoryFilters {
  return {
    search: filters.search.trim(),
    category: filters.category,
    sort: filters.sort,
    page: filters.page,
  };
}
