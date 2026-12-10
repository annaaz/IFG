"use client";

import { CardSkeleton, DirectorySkeleton } from "@/components/products/DirectorySkeleton";
import { EditProductModal } from "@/components/products/EditProductModal";
import { EmptyState } from "@/components/products/EmptyState";
import { FilterControls } from "@/components/products/FilterControls";
import { FilterDrawer } from "@/components/products/FilterDrawer";
import { Pagination } from "@/components/products/Pagination";
import { ProductCards } from "@/components/products/ProductCards";
import { ProductTable } from "@/components/products/ProductTable";
import { ToastViewport } from "@/components/toast/ToastViewport";
import { useFilterSync } from "@/hooks/useFilterSync";
import { DEFAULT_FILTERS } from "@/lib/filters";
import { applyOptimisticOverlay } from "@/lib/optimistic";
import {
  useDeleteProductMutation,
  useGetProductsQuery,
  useUpdateProductMutation,
} from "@/store/api/productsApi";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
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
} from "@/store/slices/uiSlice";
import type { ToastRetry } from "@/store/slices/uiSlice";
import type { Product, UpdateProductPayload } from "@/types/product";
import { useCallback } from "react";

function nextOpId(): string {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function ProductDirectory() {
  const { filters, updateFilters } = useFilterSync();
  const view = useAppSelector((state) => state.ui.view);
  const operations = useAppSelector((state) => state.optimistic.operations);
  const toasts = useAppSelector((state) => state.ui.toasts);
  const dispatch = useAppDispatch();
  const { data, isFetching, isError, refetch } = useGetProductsQuery(filters);
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const products = applyOptimisticOverlay(data?.products ?? [], operations);
  const total = data
    ? data.total - operations.filter((op) => op.kind === "delete").length
    : 0;

  const failWithRetry = useCallback(
    (message: string, retry: ToastRetry, operationId: string) => {
      dispatch(rollbackOptimistic(operationId));
      dispatch(
        pushToast({
          id: operationId,
          message,
          retry,
        }),
      );
    },
    [dispatch],
  );

  const runDelete = useCallback(
    async (product: Product, operationId = nextOpId()) => {
      dispatch(applyOptimisticDelete({ id: operationId, previous: product }));
      try {
        await deleteProduct(product.id).unwrap();
        dispatch(commitOptimistic(operationId));
      } catch {
        failWithRetry(
          "Delete failed. Inventory was restored. Retry to try again.",
          { kind: "delete", productId: product.id, previous: product },
          operationId,
        );
      }
    },
    [deleteProduct, dispatch, failWithRetry],
  );

  const runUpdate = useCallback(
    async (
      product: Product,
      body: UpdateProductPayload,
      operationId = nextOpId(),
    ) => {
      dispatch(
        applyOptimisticUpdate({ id: operationId, previous: product, next: body }),
      );
      dispatch(closeEditProduct());
      try {
        await updateProduct({ id: product.id, body }).unwrap();
        dispatch(commitOptimistic(operationId));
      } catch {
        failWithRetry(
          "Update failed. The previous values were restored. Retry to try again.",
          { kind: "update", productId: product.id, previous: product, next: body },
          operationId,
        );
      }
    },
    [dispatch, failWithRetry, updateProduct],
  );

  const handleRetry = (toastId: string): void => {
    const toast = toasts.find((item) => item.id === toastId);
    dispatch(dismissToast(toastId));
    if (!toast?.retry) return;
    if (toast.retry.kind === "delete") {
      void runDelete(toast.retry.previous);
      return;
    }
    if (toast.retry.next) {
      void runUpdate(toast.retry.previous, toast.retry.next);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-stone-200/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#8a7344]">
            <span className="h-px w-6 bg-[#c5b48a]" aria-hidden />
            Live catalog
          </p>
          <h1 className="mt-2 font-serif text-4xl tracking-tight text-stone-900 sm:text-5xl">
            Inventory{" "}
            <em className="text-[#3d5a46] not-italic">directory</em>
          </h1>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-stone-500">
          Search, category, sort, and page stay in the URL, Redux, and API cache
          so a refresh or shared link restores this exact view.
        </p>
      </div>

      <div className="rounded-3xl border border-stone-200 bg-white/70 p-4">
        <FilterControls filters={filters} onChange={updateFilters} />
      </div>
      <FilterDrawer filters={filters} onChange={updateFilters} />

      {isError ? (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
          <p className="text-sm text-red-800">Could not load products.</p>
          <button
            type="button"
            className="mt-3 rounded-full bg-[#1f2a24] px-4 py-2 text-sm text-white"
            onClick={() => void refetch()}
          >
            Retry fetch
          </button>
        </div>
      ) : null}

      {isFetching && !data ? (
        view === "cards" ? <CardSkeleton /> : <DirectorySkeleton />
      ) : products.length === 0 ? (
        <EmptyState onReset={() => updateFilters(DEFAULT_FILTERS)} />
      ) : view === "cards" ? (
        <ProductCards
          products={products}
          onEdit={(product) => dispatch(openEditProduct(product))}
          onDelete={(product) => void runDelete(product)}
        />
      ) : (
        <ProductTable
          products={products}
          onEdit={(product) => dispatch(openEditProduct(product))}
          onDelete={(product) => void runDelete(product)}
        />
      )}

      {data ? (
        <Pagination
          page={filters.page}
          total={Math.max(0, total)}
          onPageChange={(page) => updateFilters({ page })}
        />
      ) : null}

      <EditProductModal
        onSave={(id, body) => {
          const product = products.find((item) => item.id === id);
          if (product) void runUpdate(product, body);
        }}
      />
      <ToastViewport onRetry={handleRetry} />
    </div>
  );
}
