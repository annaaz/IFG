import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { productsApi } from "@/store/api/productsApi";
import { draftReducer } from "@/store/slices/draftSlice";
import { filtersReducer } from "@/store/slices/filtersSlice";
import { optimisticReducer } from "@/store/slices/optimisticSlice";
import { uiReducer } from "@/store/slices/uiSlice";

export const rootReducer = combineReducers({
  filters: filtersReducer,
  draft: draftReducer,
  optimistic: optimisticReducer,
  ui: uiReducer,
  [productsApi.reducerPath]: productsApi.reducer,
});

export function makeStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(productsApi.middleware),
  });
}

export const store = makeStore();

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
