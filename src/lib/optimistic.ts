import type { Product, UpdateProductPayload } from "@/types/product";

export type OptimisticKind = "delete" | "update";

export interface OptimisticOperation {
  id: string;
  productId: number;
  kind: OptimisticKind;
  previous: Product;
  next?: UpdateProductPayload;
}

export function applyOptimisticOverlay(
  products: Product[],
  operations: OptimisticOperation[],
): Product[] {
  return operations.reduce((acc, op) => {
    if (op.kind === "delete") {
      return acc.filter((product) => product.id !== op.productId);
    }
    return acc.map((product) =>
      product.id === op.productId && op.next
        ? { ...product, ...op.next }
        : product,
    );
  }, products);
}

export function rollbackOperation(
  operations: OptimisticOperation[],
  operationId: string,
): OptimisticOperation[] {
  return operations.filter((op) => op.id !== operationId);
}

export function commitOperation(
  operations: OptimisticOperation[],
  operationId: string,
): OptimisticOperation[] {
  return rollbackOperation(operations, operationId);
}
