"use client";

import { closeEditProduct } from "@/store/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type { UpdateProductPayload } from "@/types/product";
import { useState } from "react";

interface EditProductModalProps {
  onSave: (id: number, body: UpdateProductPayload) => void;
}

export function EditProductModal({ onSave }: EditProductModalProps) {
  const product = useAppSelector((state) => state.ui.editingProduct);
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [prevProduct, setPrevProduct] = useState(product);

  if (product !== prevProduct) {
    setPrevProduct(product);
    if (product) {
      setTitle(product.title);
      setPrice(String(product.price));
      setStock(String(product.stock));
      setDescription(product.description);
    }
  }

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4">
      <form
        className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(product.id, {
            title,
            price: Number(price),
            stock: Number(stock),
            description,
          });
        }}
      >
        <h2 className="font-serif text-2xl">Update inventory</h2>
        <p className="mt-1 text-sm text-stone-500">{product.brand}</p>
        <div className="mt-5 space-y-3">
          <label className="block text-sm">
            Title
            <input
              className="mt-1 w-full rounded-2xl border border-stone-300 px-3 py-2"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm">
              Price
              <input
                type="number"
                step="0.01"
                className="mt-1 w-full rounded-2xl border border-stone-300 px-3 py-2"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
              />
            </label>
            <label className="block text-sm">
              Stock
              <input
                type="number"
                className="mt-1 w-full rounded-2xl border border-stone-300 px-3 py-2"
                value={stock}
                onChange={(event) => setStock(event.target.value)}
              />
            </label>
          </div>
          <label className="block text-sm">
            Description
            <textarea
              className="mt-1 h-24 w-full rounded-2xl border border-stone-300 px-3 py-2"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            className="rounded-full px-4 py-2 text-sm"
            onClick={() => dispatch(closeEditProduct())}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full bg-[#1f2a24] px-4 py-2 text-sm text-white"
          >
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
}
