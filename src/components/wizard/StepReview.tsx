"use client";

import type { ProductWizardValues } from "@/types/product";
import { useFormContext } from "react-hook-form";

interface StepReviewProps {
  onEditStep: (step: number) => void;
}

export function StepReview({ onEditStep }: StepReviewProps) {
  const { getValues } = useFormContext<ProductWizardValues>();
  const values = getValues();

  return (
    <div className="space-y-4">
      <Section title="Basic information" onEdit={() => onEditStep(0)}>
        <Row label="Title" value={values.title} />
        <Row label="Brand" value={values.brand} />
        <Row label="Category" value={values.category} />
        <Row label="Description" value={values.description} />
      </Section>
      <Section title="Pricing & variations" onEdit={() => onEditStep(1)}>
        <Row label="Price" value={`$${values.price}`} />
        <Row label="Stock" value={String(values.stock)} />
        <Row
          label="Discount"
          value={
            values.discountPercentage === undefined
              ? "None"
              : `${values.discountPercentage}%`
          }
        />
        <Row
          label="SKUs"
          value={
            values.variations.length === 0
              ? "None"
              : values.variations.map((item) => item.sku).join(", ")
          }
        />
      </Section>
      <Section title="Shipping" onEdit={() => onEditStep(2)}>
        <Row label="Weight" value={`${values.weight} kg`} />
        <Row
          label="Dimensions"
          value={`${values.width} × ${values.height} × ${values.depth}`}
        />
        <Row label="Fragile" value={values.fragile ? "Yes" : "No"} />
        {values.fragile ? (
          <>
            <Row
              label="Disclaimer"
              value={values.hazardousDisclaimer ? "Accepted" : "Missing"}
            />
            <Row label="Notes" value={values.specialShippingNotes} />
          </>
        ) : null}
      </Section>
    </div>
  );
}

function Section({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-xl">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="text-sm font-medium text-[#3d5a46] hover:underline"
        >
          Edit
        </button>
      </div>
      <dl className="space-y-2">{children}</dl>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[8rem_1fr] gap-3 text-sm">
      <dt className="text-stone-500">{label}</dt>
      <dd className="text-stone-800">{value}</dd>
    </div>
  );
}
