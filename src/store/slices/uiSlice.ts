import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product, UpdateProductPayload } from "@/types/product";

export type DirectoryView = "table" | "cards";

export interface ToastRetry {
  kind: "delete" | "update";
  productId: number;
  previous: Product;
  next?: UpdateProductPayload;
}

export interface ToastMessage {
  id: string;
  message: string;
  retry?: ToastRetry;
}

export interface UiState {
  view: DirectoryView;
  filterDrawerOpen: boolean;
  toasts: ToastMessage[];
  editingProduct: Product | null;
}

const initialState: UiState = {
  view: "table",
  filterDrawerOpen: false,
  toasts: [],
  editingProduct: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setView(state, action: PayloadAction<DirectoryView>) {
      state.view = action.payload;
    },
    setFilterDrawerOpen(state, action: PayloadAction<boolean>) {
      state.filterDrawerOpen = action.payload;
    },
    pushToast(state, action: PayloadAction<ToastMessage>) {
      state.toasts.push(action.payload);
    },
    dismissToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    },
    openEditProduct(state, action: PayloadAction<Product>) {
      state.editingProduct = action.payload;
    },
    closeEditProduct(state) {
      state.editingProduct = null;
    },
  },
});

export const {
  setView,
  setFilterDrawerOpen,
  pushToast,
  dismissToast,
  openEditProduct,
  closeEditProduct,
} = uiSlice.actions;

export const uiReducer = uiSlice.reducer;
