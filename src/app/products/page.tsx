import { ProductDirectory } from "@/components/products/ProductDirectory";
import { Suspense } from "react";

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse rounded-3xl bg-stone-200/80 p-10 text-stone-500">
          Loading directory…
        </div>
      }
    >
      <ProductDirectory />
    </Suspense>
  );
}
