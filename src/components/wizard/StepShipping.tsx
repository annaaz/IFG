"use client";

import { errorClass, inputClass, labelClass } from "@/components/wizard/fieldStyles";
import type { ProductWizardValues } from "@/types/product";
import { useFormContext, useWatch } from "react-hook-form";

export function StepShipping() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProductWizardValues>();
  const fragile = useWatch({ control, name: "fragile" });

  return (
    <div className="space-y-4">
      <label className={labelClass}>
        Weight (kg)
        <input
          type="number"
          step="0.01"
          className={inputClass}
          {...register("weight", { valueAsNumber: true })}
        />
        {errors.weight ? <p className={errorClass}>{errors.weight.message}</p> : null}
      </label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className={labelClass}>
          Width
          <input
            type="number"
            step="0.01"
            className={inputClass}
            {...register("width", { valueAsNumber: true })}
          />
          {errors.width ? <p className={errorClass}>{errors.width.message}</p> : null}
        </label>
        <label className={labelClass}>
          Height
          <input
            type="number"
            step="0.01"
            className={inputClass}
            {...register("height", { valueAsNumber: true })}
          />
          {errors.height ? (
            <p className={errorClass}>{errors.height.message}</p>
          ) : null}
        </label>
        <label className={labelClass}>
          Depth
          <input
            type="number"
            step="0.01"
            className={inputClass}
            {...register("depth", { valueAsNumber: true })}
          />
          {errors.depth ? <p className={errorClass}>{errors.depth.message}</p> : null}
        </label>
      </div>
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" {...register("fragile")} />
        Requires special fragile handling
      </label>
      {fragile ? (
        <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <label className="flex items-start gap-3 text-sm">
            <input className="mt-1" type="checkbox" {...register("hazardousDisclaimer")} />
            <span>
              I confirm hazardous-material handling rules for this fragile shipment.
            </span>
          </label>
          {errors.hazardousDisclaimer ? (
            <p className={errorClass}>{errors.hazardousDisclaimer.message}</p>
          ) : null}
          <label className={labelClass}>
            Special shipping notes
            <textarea
              className={`${inputClass} h-24`}
              {...register("specialShippingNotes")}
            />
            {errors.specialShippingNotes ? (
              <p className={errorClass}>{errors.specialShippingNotes.message}</p>
            ) : null}
          </label>
        </div>
      ) : null}
    </div>
  );
}
