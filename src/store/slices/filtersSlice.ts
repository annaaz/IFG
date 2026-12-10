import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_FILTERS } from "@/lib/filters";
import type { DirectoryFilters, SortOption } from "@/types/product";

const filtersSlice = createSlice({
  name: "filters",
  initialState: DEFAULT_FILTERS,
  reducers: {
    setFilters(_state, action: PayloadAction<DirectoryFilters>) {
      return action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.category = action.payload;
      state.page = 1;
    },
    setSort(state, action: PayloadAction<SortOption>) {
      state.sort = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    resetFilters() {
      return DEFAULT_FILTERS;
    },
  },
});

export const {
  setFilters,
  setSearch,
  setCategory,
  setSort,
  setPage,
  resetFilters,
} = filtersSlice.actions;

export const filtersReducer = filtersSlice.reducer;
