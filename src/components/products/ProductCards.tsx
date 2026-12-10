"use client";

import type { Product } from "@/types/product";

interface ProductCardsProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductCards({ products, onEdit, onDelete }: ProductCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <article
          key={product.id}
          className="overflow-hidden rounded-3xl border border-stone-200 bg-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.thumbnail}
            alt=""
            className="h-40 w-full object-cover"
          />
          <div className="space-y-3 p-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-[#8a7344]">
                {product.category}
              </p>
              <h3 className="font-serif text-lg text-stone-900">{product.title}</h3>
            </div>
            <p className="line-clamp-2 text-sm text-stone-500">
              {product.description}
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="tabular-nums font-medium">${product.price}</span>
              <span className="text-stone-500">{product.stock} in stock</span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex-1 rounded-full border border-stone-300 py-1.5 text-sm"
                onClick={() => onEdit(product)}
              >
                Edit
              </button>
              <button
                type="button"
                className="flex-1 rounded-full bg-red-50 py-1.5 text-sm text-red-800"
                onClick={() => onDelete(product)}
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
