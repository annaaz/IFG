"use client";

import { errorClass, inputClass, labelClass } from "@/components/wizard/fieldStyles";
import { useGetCategoriesQuery } from "@/store/api/productsApi";
import type { ProductWizardValues } from "@/types/product";
import { useFormContext } from "react-hook-form";

export function StepBasic() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductWizardValues>();
  const { data: categories = [] } = useGetCategoriesQuery();

  return (
    <div className="space-y-4">
      <label className={labelClass}>
        Product title
        <input className={inputClass} {...register("title")} />
        {errors.title ? <p className={errorClass}>{errors.title.message}</p> : null}
      </label>
      <label className={labelClass}>
        Brand
        <input className={inputClass} {...register("brand")} />
        {errors.brand ? <p className={errorClass}>{errors.brand.message}</p> : null}
      </label>
      <label className={labelClass}>
        Category
        <select className={inputClass} {...register("category")}>
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.category ? (
          <p className={errorClass}>{errors.category.message}</p>
        ) : null}
      </label>
      <label className={labelClass}>
        Description
        <textarea className={`${inputClass} h-28`} {...register("description")} />
        {errors.description ? (
          <p className={errorClass}>{errors.description.message}</p>
        ) : null}
      </label>
    </div>
  );
}
