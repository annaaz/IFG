import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { emptyWizardValues } from "@/lib/schemas/productWizard";
import type { ProductWizardValues } from "@/types/product";

export interface DraftState {
  values: ProductWizardValues;
  step: number;
  savedAt: string | null;
  promptVisible: boolean;
}

const initialState: DraftState = {
  values: emptyWizardValues,
  step: 0,
  savedAt: null,
  promptVisible: false,
};

const draftSlice = createSlice({
  name: "draft",
  initialState,
  reducers: {
    saveDraft(
      state,
      action: PayloadAction<{ values: ProductWizardValues; step: number }>,
    ) {
      state.values = action.payload.values;
      state.step = action.payload.step;
      state.savedAt = new Date().toISOString();
    },
    setWizardStep(state, action: PayloadAction<number>) {
      state.step = action.payload;
    },
    hydrateDraft(
      state,
      action: PayloadAction<{
        values: ProductWizardValues;
        step: number;
        savedAt: string;
      }>,
    ) {
      state.values = action.payload.values;
      state.step = action.payload.step;
      state.savedAt = action.payload.savedAt;
      state.promptVisible = true;
    },
    acceptDraftPrompt(state) {
      state.promptVisible = false;
    },
    discardDraft() {
      return initialState;
    },
  },
});

export const {
  saveDraft,
  setWizardStep,
  hydrateDraft,
  acceptDraftPrompt,
  discardDraft,
} = draftSlice.actions;

export const draftReducer = draftSlice.reducer;
