import { describe, expect, it } from "vitest";
import { emptyWizardValues } from "@/lib/schemas/productWizard";
import { makeStore } from "@/store";
import {
  acceptDraftPrompt,
  discardDraft,
  hydrateDraft,
  saveDraft,
  setWizardStep,
} from "@/store/slices/draftSlice";
import {
  resetFilters,
  setCategory,
  setFilters,
  setPage,
  setSearch,
  setSort,
} from "@/store/slices/filtersSlice";
import {
  applyOptimisticDelete,
  applyOptimisticUpdate,
  commitOptimistic,
  rollbackOptimistic,
} from "@/store/slices/optimisticSlice";
import {
  closeEditProduct,
  dismissToast,
  openEditProduct,
  pushToast,
  setFilterDrawerOpen,
  setView,
} from "@/store/slices/uiSlice";
import { DEFAULT_FILTERS } from "@/lib/filters";
import type { Product } from "@/types/product";

const product: Product = {
  id: 3,
  title: "Chair",
  description: "Oak chair",
  category: "furniture",
  price: 80,
  discountPercentage: 0,
  rating: 4,
  stock: 6,
  brand: "Alder",
  sku: "SKU-CHR-2001",
  weight: 8,
  dimensions: { width: 40, height: 90, depth: 40 },
  thumbnail: "",
  images: [],
};

describe("filtersSlice", () => {
  it("updates search and resets page", () => {
    const store = makeStore();
    store.dispatch(setPage(4));
    store.dispatch(setSearch("phone"));
    expect(store.getState().filters).toMatchObject({ search: "phone", page: 1 });
    store.dispatch(setCategory("smartphones"));
    store.dispatch(setSort("price_desc"));
    expect(store.getState().filters.category).toBe("smartphones");
    store.dispatch(resetFilters());
    expect(store.getState().filters.page).toBe(1);
    store.dispatch(setFilters({ ...DEFAULT_FILTERS, page: 3 }));
    expect(store.getState().filters.page).toBe(3);
  });
});

describe("draftSlice", () => {
  it("saves, hydrates, and discards wizard drafts", () => {
    const store = makeStore();
    store.dispatch(
      saveDraft({
        values: { ...emptyWizardValues, title: "Lamp" },
        step: 1,
      }),
    );
    expect(store.getState().draft.step).toBe(1);
    store.dispatch(setWizardStep(2));
    store.dispatch(
      hydrateDraft({
        values: { ...emptyWizardValues, brand: "Indonesia Finance Group" },
        step: 0,
        savedAt: "now",
      }),
    );
    expect(store.getState().draft.promptVisible).toBe(true);
    expect(store.getState().draft.values.brand).toBe("Indonesia Finance Group");
    store.dispatch(acceptDraftPrompt());
    expect(store.getState().draft.promptVisible).toBe(false);
    store.dispatch(discardDraft());
    expect(store.getState().draft.savedAt).toBeNull();
  });
});

describe("optimisticSlice", () => {
  it("applies then rolls back a delete", () => {
    const store = makeStore();
    store.dispatch(applyOptimisticDelete({ id: "op-1", previous: product }));
    expect(store.getState().optimistic.operations).toHaveLength(1);
    store.dispatch(rollbackOptimistic("op-1"));
    expect(store.getState().optimistic.operations).toHaveLength(0);
  });

  it("commits an optimistic update", () => {
    const store = makeStore();
    store.dispatch(
      applyOptimisticUpdate({
        id: "op-2",
        previous: product,
        next: { price: 90 },
      }),
    );
    store.dispatch(commitOptimistic("op-2"));
    expect(store.getState().optimistic.operations).toHaveLength(0);
  });
});

describe("uiSlice", () => {
  it("toggles view, drawer, toasts, and the edit modal", () => {
    const store = makeStore();
    store.dispatch(setView("cards"));
    store.dispatch(setFilterDrawerOpen(true));
    store.dispatch(openEditProduct(product));
    store.dispatch(
      pushToast({ id: "t1", message: "Failed", retry: { kind: "delete", productId: 3, previous: product } }),
    );
    expect(store.getState().ui.view).toBe("cards");
    expect(store.getState().ui.filterDrawerOpen).toBe(true);
    expect(store.getState().ui.editingProduct?.id).toBe(3);
    expect(store.getState().ui.toasts).toHaveLength(1);
    store.dispatch(dismissToast("t1"));
    store.dispatch(closeEditProduct());
    expect(store.getState().ui.toasts).toHaveLength(0);
    expect(store.getState().ui.editingProduct).toBeNull();
  });
});
