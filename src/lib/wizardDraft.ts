import { DRAFT_STORAGE_KEY } from "@/lib/constants";
import { emptyWizardValues } from "@/lib/schemas/productWizard";
import type { ProductWizardValues } from "@/types/product";

export interface PersistedWizardDraft {
  values: ProductWizardValues;
  step: number;
  savedAt: string;
}

export function isProductWizardValues(
  value: unknown,
): value is ProductWizardValues {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.title === "string" &&
    typeof record.brand === "string" &&
    typeof record.category === "string" &&
    typeof record.description === "string" &&
    typeof record.fragile === "boolean" &&
    Array.isArray(record.variations)
  );
}

export function parsePersistedDraft(
  raw: string | null,
): PersistedWizardDraft | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const record = parsed as Record<string, unknown>;
    if (!isProductWizardValues(record.values)) return null;
    const step = typeof record.step === "number" ? record.step : 0;
    const savedAt =
      typeof record.savedAt === "string"
        ? record.savedAt
        : new Date().toISOString();
    return {
      values: { ...emptyWizardValues, ...record.values },
      step,
      savedAt,
    };
  } catch {
    return null;
  }
}

export function readDraftFromStorage(
  storage: Pick<Storage, "getItem"> | null = typeof window === "undefined"
    ? null
    : window.localStorage,
): PersistedWizardDraft | null {
  if (!storage) return null;
  return parsePersistedDraft(storage.getItem(DRAFT_STORAGE_KEY));
}

export function writeDraftToStorage(
  draft: PersistedWizardDraft,
  storage: Pick<Storage, "setItem"> | null = typeof window === "undefined"
    ? null
    : window.localStorage,
): void {
  if (!storage) return;
  storage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
}

export function clearDraftStorage(
  storage: Pick<Storage, "removeItem"> | null = typeof window === "undefined"
    ? null
    : window.localStorage,
): void {
  if (!storage) return;
  storage.removeItem(DRAFT_STORAGE_KEY);
}
