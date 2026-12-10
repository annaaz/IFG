import { describe, expect, it } from "vitest";
import { emptyWizardValues } from "@/lib/schemas/productWizard";
import {
  parsePersistedDraft,
  readDraftFromStorage,
  writeDraftToStorage,
  clearDraftStorage,
} from "@/lib/wizardDraft";

describe("wizardDraft", () => {
  it("returns null for invalid JSON", () => {
    expect(parsePersistedDraft("{")).toBeNull();
    expect(parsePersistedDraft(null)).toBeNull();
  });

  it("round-trips through a storage stub", () => {
    const memory: Record<string, string> = {};
    const storage = {
      getItem: (key: string) => memory[key] ?? null,
      setItem: (key: string, value: string) => {
        memory[key] = value;
      },
      removeItem: (key: string) => {
        delete memory[key];
      },
    };
    writeDraftToStorage(
      { values: emptyWizardValues, step: 2, savedAt: "2026-01-01" },
      storage,
    );
    expect(readDraftFromStorage(storage)?.step).toBe(2);
    clearDraftStorage(storage);
    expect(readDraftFromStorage(storage)).toBeNull();
  });
});
