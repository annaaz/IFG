import { describe, expect, it } from "vitest";
import {
  emptyWizardValues,
  productWizardSchema,
  stepPricingSchema,
  wizardToCreatePayload,
} from "@/lib/schemas/productWizard";

const validBase = {
  ...emptyWizardValues,
  title: "Cedar Desk Lamp",
  brand: "Indonesia Finance Group",
  category: "lighting",
  description: "A compact lamp with a warm brass finish for workbenches.",
  price: 48,
  stock: 12,
  discountPercentage: 10,
  weight: 1.4,
  width: 12,
  height: 40,
  depth: 12,
};

describe("productWizardSchema", () => {
  it("accepts a complete valid product", async () => {
    await expect(productWizardSchema.validate(validBase)).resolves.toMatchObject({
      title: "Cedar Desk Lamp",
      price: 48,
    });
  });

  it("rejects SKU codes that do not match SKU-XXX-0000", async () => {
    await expect(
      stepPricingSchema.validate({
        price: 10,
        stock: 1,
        variations: [
          { color: "Red", size: "M", sku: "red-1", extraPrice: 0 },
        ],
      }),
    ).rejects.toThrow(/SKU must match/);
  });

  it("accepts a correctly formatted SKU", async () => {
    await expect(
      stepPricingSchema.validate({
        price: 10,
        stock: 1,
        variations: [
          { color: "Red", size: "M", sku: "SKU-RED-1001", extraPrice: 2 },
        ],
      }),
    ).resolves.toBeTruthy();
  });

  it("rejects duplicate SKU codes", async () => {
    await expect(
      stepPricingSchema.validate({
        price: 10,
        stock: 1,
        variations: [
          { color: "Red", size: "M", sku: "SKU-RED-1001", extraPrice: 0 },
          { color: "Blue", size: "L", sku: "SKU-RED-1001", extraPrice: 1 },
        ],
      }),
    ).rejects.toThrow(/unique/);
  });

  it("rejects a price of 0", async () => {
    await expect(
      productWizardSchema.validate({ ...validBase, price: 0 }),
    ).rejects.toThrow(/greater than 0/);
  });

  it("rejects discount values at 100", async () => {
    await expect(
      productWizardSchema.validate({ ...validBase, discountPercentage: 100 }),
    ).rejects.toThrow(/between 0 and 99/);
  });

  it("does not require fragile extras when unchecked", async () => {
    await expect(
      productWizardSchema.validate({
        ...validBase,
        fragile: false,
        hazardousDisclaimer: false,
        specialShippingNotes: "",
      }),
    ).resolves.toBeTruthy();
  });

  it("requires disclaimer and notes when fragile is checked", async () => {
    await expect(
      productWizardSchema.validate({
        ...validBase,
        fragile: true,
        hazardousDisclaimer: false,
        specialShippingNotes: "short",
      }),
    ).rejects.toThrow();
  });

  it("accepts fragile products with disclaimer and long notes", async () => {
    await expect(
      productWizardSchema.validate({
        ...validBase,
        fragile: true,
        hazardousDisclaimer: true,
        specialShippingNotes: "Pack with foam corners.",
      }),
    ).resolves.toBeTruthy();
  });

  it("maps wizard values to a create payload", () => {
    expect(wizardToCreatePayload(validBase)).toEqual({
      title: "Cedar Desk Lamp",
      brand: "Indonesia Finance Group",
      category: "lighting",
      description: "A compact lamp with a warm brass finish for workbenches.",
      price: 48,
      stock: 12,
      discountPercentage: 10,
      weight: 1.4,
      dimensions: { width: 12, height: 40, depth: 12 },
    });
  });
});
