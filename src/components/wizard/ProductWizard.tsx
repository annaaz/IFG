"use client";

import { StepBasic } from "@/components/wizard/StepBasic";
import { StepPricing } from "@/components/wizard/StepPricing";
import { StepReview } from "@/components/wizard/StepReview";
import { StepShipping } from "@/components/wizard/StepShipping";
import {
  clearDraftStorage,
  readDraftFromStorage,
  writeDraftToStorage,
} from "@/lib/wizardDraft";
import {
  emptyWizardValues,
  productWizardSchema,
  STEP_FIELDS,
  wizardToCreatePayload,
} from "@/lib/schemas/productWizard";
import { useCreateProductMutation } from "@/store/api/productsApi";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  acceptDraftPrompt,
  discardDraft,
  hydrateDraft,
  saveDraft,
} from "@/store/slices/draftSlice";
import type { ProductWizardValues } from "@/types/product";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FormProvider, useForm, type Resolver } from "react-hook-form";

const STEP_TITLES = [
  "Basic information",
  "Pricing & SKUs",
  "Shipping",
  "Review",
];

export function ProductWizard() {
  const dispatch = useAppDispatch();
  const draft = useAppSelector((state) => state.draft);
  const router = useRouter();
  const [createProduct, { isLoading }] = useCreateProductMutation();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const methods = useForm<ProductWizardValues>({
    resolver: yupResolver(productWizardSchema) as Resolver<ProductWizardValues>,
    defaultValues: emptyWizardValues,
    mode: "onBlur",
  });

  useEffect(() => {
    const stored = readDraftFromStorage();
    if (stored) {
      dispatch(hydrateDraft(stored));
    }
  }, [dispatch]);

  useEffect(() => {
    const subscription = methods.watch((values) => {
      const payload = {
        values: values as ProductWizardValues,
        step: draft.step,
      };
      dispatch(saveDraft(payload));
      writeDraftToStorage({
        ...payload,
        savedAt: new Date().toISOString(),
      });
    });
    return () => subscription.unsubscribe();
  }, [dispatch, draft.step, methods]);

  const goToStep = (step: number): void => {
    dispatch(saveDraft({ values: methods.getValues(), step }));
  };

  const handleNext = async (): Promise<void> => {
    if (draft.step >= 3) return;
    const fields = STEP_FIELDS[draft.step];
    const valid = await methods.trigger(fields);
    if (valid) goToStep(draft.step + 1);
  };

  const handleBack = (): void => {
    if (draft.step === 0) return;
    goToStep(draft.step - 1);
  };

  const onSubmit = methods.handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const created = await createProduct(wizardToCreatePayload(values)).unwrap();
      clearDraftStorage();
      dispatch(discardDraft());
      methods.reset(emptyWizardValues);
      setSubmitSuccess(
        `Draft submitted. DummyJSON assigned mock id ${created.id}.`,
      );
      window.setTimeout(() => router.push("/products"), 1200);
    } catch {
      setSubmitError("Could not create the product. Try again.");
    }
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-[#8a7344]">
          Onboarding
        </p>
        <h1 className="font-serif text-4xl text-stone-900">New product wizard</h1>
      </div>

      {draft.promptVisible ? (
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-medium text-stone-800">Resume saved product draft?</p>
          <p className="mt-1 text-sm text-stone-600">
            A previous session was restored from local storage.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className="rounded-full bg-[#1f2a24] px-4 py-1.5 text-sm text-white"
              onClick={() => {
                methods.reset(draft.values);
                dispatch(acceptDraftPrompt());
              }}
            >
              Resume draft
            </button>
            <button
              type="button"
              className="rounded-full px-4 py-1.5 text-sm"
              onClick={() => {
                clearDraftStorage();
                dispatch(discardDraft());
                methods.reset(emptyWizardValues);
              }}
            >
              Start fresh
            </button>
          </div>
        </div>
      ) : null}

      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STEP_TITLES.map((title, index) => (
          <li
            key={title}
            className={`rounded-2xl px-3 py-2 text-sm ${
              index === draft.step
                ? "bg-[#1f2a24] text-white"
                : index < draft.step
                  ? "bg-[#c5b48a]/40 text-stone-800"
                  : "bg-white text-stone-500"
            }`}
          >
            <span className="block text-[10px] uppercase tracking-wide opacity-70">
              Step {index + 1}
            </span>
            {title}
          </li>
        ))}
      </ol>

      <FormProvider {...methods}>
        <form
          onSubmit={onSubmit}
          className="rounded-3xl border border-stone-200 bg-white/80 p-5"
        >
          {draft.step === 0 ? <StepBasic /> : null}
          {draft.step === 1 ? <StepPricing /> : null}
          {draft.step === 2 ? <StepShipping /> : null}
          {draft.step === 3 ? <StepReview onEditStep={goToStep} /> : null}

          {submitError ? (
            <p className="mt-4 text-sm text-red-700">{submitError}</p>
          ) : null}
          {submitSuccess ? (
            <p className="mt-4 text-sm text-emerald-800">{submitSuccess}</p>
          ) : null}

          <div className="mt-6 flex justify-between">
            <button
              type="button"
              onClick={handleBack}
              disabled={draft.step === 0}
              className="rounded-full border border-stone-300 px-4 py-2 text-sm disabled:opacity-40"
            >
              Back
            </button>
            {draft.step < 3 ? (
              <button
                type="button"
                onClick={() => void handleNext()}
                className="rounded-full bg-[#1f2a24] px-4 py-2 text-sm text-white"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={isLoading}
                className="rounded-full bg-[#1f2a24] px-4 py-2 text-sm text-white disabled:opacity-50"
              >
                {isLoading ? "Submitting…" : "Create product"}
              </button>
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
