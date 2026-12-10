import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { debounce } from "@/lib/debounce";

describe("debounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("waits 300ms before invoking", () => {
    const spy = vi.fn();
    const debounced = debounce(spy, 300);
    debounced("phone");
    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(299);
    expect(spy).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(spy).toHaveBeenCalledWith("phone");
  });

  it("cancels a pending call", () => {
    const spy = vi.fn();
    const debounced = debounce(spy, 300);
    debounced("x");
    debounced.cancel();
    vi.advanceTimersByTime(400);
    expect(spy).not.toHaveBeenCalled();
  });
});
