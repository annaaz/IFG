import { describe, expect, it } from "vitest";
import {
  DEFAULT_FILTERS,
  filtersEqual,
  filtersToQueryString,
  isSortOption,
  parseFiltersFromSearchParams,
  parseSort,
} from "@/lib/filters";

describe("filters helpers", () => {
  it("parses URL search params into directory filters", () => {
    const params = new URLSearchParams(
      "search=phone&category=smartphones&sort=price_desc&page=2",
    );
    expect(parseFiltersFromSearchParams(params)).toEqual({
      search: "phone",
      category: "smartphones",
      sort: "price_desc",
      page: 2,
    });
  });

  it("falls back to defaults for invalid page and sort", () => {
    const params = new URLSearchParams("sort=nope&page=-3");
    expect(parseFiltersFromSearchParams(params)).toEqual({
      search: "",
      category: "",
      sort: "",
      page: 1,
    });
  });

  it("serializes only non-default filters", () => {
    expect(filtersToQueryString(DEFAULT_FILTERS)).toBe("");
    expect(
      filtersToQueryString({
        search: "phone",
        category: "smartphones",
        sort: "price_desc",
        page: 2,
      }),
    ).toBe("search=phone&category=smartphones&sort=price_desc&page=2");
  });

  it("compares filters and parses sort tuples", () => {
    expect(filtersEqual(DEFAULT_FILTERS, { ...DEFAULT_FILTERS })).toBe(true);
    expect(isSortOption("price_asc")).toBe(true);
    expect(isSortOption("rating")).toBe(false);
    expect(parseSort("price_desc")).toEqual({ sortBy: "price", order: "desc" });
    expect(parseSort("")).toEqual({});
  });
});
