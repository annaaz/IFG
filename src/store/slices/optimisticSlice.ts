import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  commitOperation,
  rollbackOperation,
  type OptimisticOperation,
} from "@/lib/optimistic";
import type { Product, UpdateProductPayload } from "@/types/product";

export interface OptimisticState {
  operations: OptimisticOperation[];
}

const initialState: OptimisticState = {
  operations: [],
};

const optimisticSlice = createSlice({
  name: "optimistic",
  initialState,
  reducers: {
    applyOptimisticDelete(
      state,
      action: PayloadAction<{ id: string; previous: Product }>,
    ) {
      state.operations.push({
        id: action.payload.id,
        productId: action.payload.previous.id,
        kind: "delete",
        previous: action.payload.previous,
      });
    },
    applyOptimisticUpdate(
      state,
      action: PayloadAction<{
        id: string;
        previous: Product;
        next: UpdateProductPayload;
      }>,
    ) {
      state.operations.push({
        id: action.payload.id,
        productId: action.payload.previous.id,
        kind: "update",
        previous: action.payload.previous,
        next: action.payload.next,
      });
    },
    commitOptimistic(state, action: PayloadAction<string>) {
      state.operations = commitOperation(state.operations, action.payload);
    },
    rollbackOptimistic(state, action: PayloadAction<string>) {
      state.operations = rollbackOperation(state.operations, action.payload);
    },
  },
});

export const {
  applyOptimisticDelete,
  applyOptimisticUpdate,
  commitOptimistic,
  rollbackOptimistic,
} = optimisticSlice.actions;

export const optimisticReducer = optimisticSlice.reducer;
