"use client";

import { errorClass, inputClass, labelClass } from "@/components/wizard/fieldStyles";
import { emptyVariation } from "@/lib/schemas/productWizard";
import type { ProductWizardValues } from "@/types/product";
import { useFieldArray, useFormContext } from "react-hook-form";

export function StepPricing() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProductWizardValues>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "variations",
  });

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className={labelClass}>
          Base price
          <input
            type="number"
            step="0.01"
            className={inputClass}
            {...register("price", { valueAsNumber: true })}
          />
          {errors.price ? <p className={errorClass}>{errors.price.message}</p> : null}
        </label>
        <label className={labelClass}>
          Stock quantity
          <input
            type="number"
            className={inputClass}
            {...register("stock", { valueAsNumber: true })}
          />
          {errors.stock ? <p className={errorClass}>{errors.stock.message}</p> : null}
        </label>
        <label className={labelClass}>
          Discount % (optional)
          <input
            type="number"
            className={inputClass}
            {...register("discountPercentage", {
              setValueAs: (value: string) =>
                value === "" ? undefined : Number(value),
            })}
          />
          {errors.discountPercentage ? (
            <p className={errorClass}>{errors.discountPercentage.message}</p>
          ) : null}
        </label>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-serif text-xl">SKU variations</h3>
          <button
            type="button"
            className="rounded-full bg-[#1f2a24] px-3 py-1.5 text-xs text-white"
            onClick={() => append(emptyVariation())}
          >
            Add variation
          </button>
        </div>
        {typeof errors.variations?.message === "string" ? (
          <p className={`${errorClass} mb-2`}>{errors.variations.message}</p>
        ) : null}
        <div className="space-y-3">
          {fields.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-stone-300 px-4 py-6 text-sm text-stone-500">
              Optional SKU rows. Codes must look like SKU-RED-1001 and stay unique.
            </p>
          ) : (
            fields.map((field, index) => (
              <div
                key={field.id}
                className="grid gap-3 rounded-2xl border border-stone-200 bg-white p-3 sm:grid-cols-5"
              >
                <label className={labelClass}>
                  Color
                  <input
                    className={inputClass}
                    {...register(`variations.${index}.color`)}
                  />
                  {errors.variations?.[index]?.color ? (
                    <p className={errorClass}>
                      {errors.variations[index]?.color?.message}
                    </p>
                  ) : null}
                </label>
                <label className={labelClass}>
                  Size
                  <input
                    className={inputClass}
                    {...register(`variations.${index}.size`)}
                  />
                  {errors.variations?.[index]?.size ? (
                    <p className={errorClass}>
                      {errors.variations[index]?.size?.message}
                    </p>
                  ) : null}
                </label>
                <label className={labelClass}>
                  SKU code
                  <input
                    className={inputClass}
                    placeholder="SKU-RED-1001"
                    {...register(`variations.${index}.sku`)}
                  />
                  {errors.variations?.[index]?.sku ? (
                    <p className={errorClass}>
                      {errors.variations[index]?.sku?.message}
                    </p>
                  ) : null}
                </label>
                <label className={labelClass}>
                  Extra price
                  <input
                    type="number"
                    step="0.01"
                    className={inputClass}
                    {...register(`variations.${index}.extraPrice`, {
                      valueAsNumber: true,
                    })}
                  />
                  {errors.variations?.[index]?.extraPrice ? (
                    <p className={errorClass}>
                      {errors.variations[index]?.extraPrice?.message}
                    </p>
                  ) : null}
                </label>
                <div className="flex items-end">
                  <button
                    type="button"
                    className="w-full rounded-2xl border border-red-200 py-2.5 text-sm text-red-800"
                    onClick={() => remove(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
