import { describe, expect, it } from "vitest";
import { isWriteMethod, shouldSimulateFailure } from "@/lib/simulateFailure";

describe("simulateFailure", () => {
  it("fails when random is below the rate", () => {
    expect(shouldSimulateFailure(() => 0.1, 0.2)).toBe(true);
    expect(shouldSimulateFailure(() => 0.5, 0.2)).toBe(false);
  });

  it("treats PUT PATCH DELETE as write methods", () => {
    expect(isWriteMethod("PUT")).toBe(true);
    expect(isWriteMethod("delete")).toBe(true);
    expect(isWriteMethod("GET")).toBe(false);
    expect(isWriteMethod("POST")).toBe(false);
  });
});
