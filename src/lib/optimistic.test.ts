import { describe, expect, it } from "vitest";
import {
  applyOptimisticOverlay,
  commitOperation,
  rollbackOperation,
  type OptimisticOperation,
} from "@/lib/optimistic";
import type { Product } from "@/types/product";

const sample: Product = {
  id: 7,
  title: "Lamp",
  description: "Warm lamp",
  category: "lighting",
  price: 20,
  discountPercentage: 0,
  rating: 5,
  stock: 4,
  brand: "Indonesia Finance Group",
  sku: "SKU-LAM-1001",
  weight: 1,
  dimensions: { width: 1, height: 1, depth: 1 },
  thumbnail: "",
  images: [],
};

describe("optimistic overlay", () => {
  it("removes deleted products", () => {
    const ops: OptimisticOperation[] = [
      { id: "a", productId: 7, kind: "delete", previous: sample },
    ];
    expect(applyOptimisticOverlay([sample], ops)).toEqual([]);
  });

  it("applies pending updates", () => {
    const ops: OptimisticOperation[] = [
      {
        id: "b",
        productId: 7,
        kind: "update",
        previous: sample,
        next: { price: 25, title: "Desk Lamp" },
      },
    ];
    expect(applyOptimisticOverlay([sample], ops)[0]).toMatchObject({
      price: 25,
      title: "Desk Lamp",
    });
  });

  it("rolls back and commits by operation id", () => {
    const ops: OptimisticOperation[] = [
      { id: "a", productId: 7, kind: "delete", previous: sample },
      {
        id: "b",
        productId: 8,
        kind: "update",
        previous: { ...sample, id: 8 },
        next: { stock: 1 },
      },
    ];
    expect(rollbackOperation(ops, "a")).toHaveLength(1);
    expect(commitOperation(ops, "b")[0].id).toBe("a");
  });
});
