import * as yup from "yup";
import { SKU_PATTERN } from "@/lib/constants";
import type { ProductVariation, ProductWizardValues } from "@/types/product";

export const emptyVariation = (): ProductVariation => ({
  color: "",
  size: "",
  sku: "",
  extraPrice: 0,
});

export const emptyWizardValues: ProductWizardValues = {
  title: "",
  brand: "",
  category: "",
  description: "",
  price: 0,
  stock: 0,
  discountPercentage: undefined,
  variations: [],
  weight: 0,
  width: 0,
  height: 0,
  depth: 0,
  fragile: false,
  hazardousDisclaimer: false,
  specialShippingNotes: "",
};

export const variationSchema = yup.object({
  color: yup.string().trim().required("Color is required"),
  size: yup.string().trim().required("Size is required"),
  sku: yup
    .string()
    .trim()
    .required("SKU code is required")
    .matches(SKU_PATTERN, "SKU must match SKU-XXX-0000 (e.g. SKU-RED-1001)"),
  extraPrice: yup
    .number()
    .typeError("Extra price must be a number")
    .min(0, "Extra price cannot be negative")
    .required("Extra price is required"),
});

export const stepBasicSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Product title is required")
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be at most 100 characters"),
  brand: yup.string().trim().required("Brand is required"),
  category: yup.string().trim().required("Category is required"),
  description: yup
    .string()
    .trim()
    .required("Description is required")
    .min(20, "Description must be at least 20 characters"),
});

export const stepPricingSchema = yup.object({
  price: yup
    .number()
    .typeError("Price must be a number")
    .required("Base price is required")
    .moreThan(0, "Price must be greater than 0"),
  stock: yup
    .number()
    .typeError("Stock must be a number")
    .required("Stock quantity is required")
    .integer("Stock must be an integer")
    .min(0, "Stock cannot be negative"),
  discountPercentage: yup
    .number()
    .transform((value: unknown, originalValue: unknown) =>
      originalValue === "" || originalValue === null || originalValue === undefined
        ? undefined
        : value,
    )
    .optional()
    .min(0, "Discount cannot be negative")
    .max(99, "Discount must be between 0 and 99"),
  variations: yup
    .array()
    .of(variationSchema)
    .default([])
    .test(
      "unique-sku",
      "SKU codes must be unique within this product",
      (variations) => {
        if (!variations) return true;
        const skus = variations
          .map((item) => item.sku)
          .filter((sku): sku is string => Boolean(sku));
        return new Set(skus).size === skus.length;
      },
    ),
});

export const stepShippingSchema = yup.object({
  weight: yup
    .number()
    .typeError("Weight must be a number")
    .required("Weight is required")
    .moreThan(0, "Weight must be greater than 0"),
  width: yup
    .number()
    .typeError("Width must be a number")
    .required("Width is required")
    .moreThan(0, "Width must be greater than 0"),
  height: yup
    .number()
    .typeError("Height must be a number")
    .required("Height is required")
    .moreThan(0, "Height must be greater than 0"),
  depth: yup
    .number()
    .typeError("Depth must be a number")
    .required("Depth is required")
    .moreThan(0, "Depth must be greater than 0"),
  fragile: yup.boolean().required(),
  hazardousDisclaimer: yup.boolean().when("fragile", {
    is: true,
    then: (schema) =>
      schema.oneOf(
        [true],
        "Hazardous material disclaimer is required for fragile items",
      ),
    otherwise: (schema) => schema.optional(),
  }),
  specialShippingNotes: yup.string().when("fragile", {
    is: true,
    then: (schema) =>
      schema
        .trim()
        .required("Special shipping notes are required for fragile items")
        .min(10, "Special shipping notes must be at least 10 characters"),
    otherwise: (schema) => schema.optional(),
  }),
});

export const productWizardSchema = stepBasicSchema
  .concat(stepPricingSchema)
  .concat(stepShippingSchema);

export const STEP_SCHEMAS = [
  stepBasicSchema,
  stepPricingSchema,
  stepShippingSchema,
] as const;

export const STEP_FIELDS: ReadonlyArray<ReadonlyArray<keyof ProductWizardValues>> =
  [
    ["title", "brand", "category", "description"],
    ["price", "stock", "discountPercentage", "variations"],
    [
      "weight",
      "width",
      "height",
      "depth",
      "fragile",
      "hazardousDisclaimer",
      "specialShippingNotes",
    ],
  ];

export function wizardToCreatePayload(
  values: ProductWizardValues,
): import("@/types/product").CreateProductPayload {
  return {
    title: values.title,
    brand: values.brand,
    category: values.category,
    description: values.description,
    price: values.price,
    stock: values.stock,
    discountPercentage: values.discountPercentage,
    weight: values.weight,
    dimensions: {
      width: values.width,
      height: values.height,
      depth: values.depth,
    },
  };
}
