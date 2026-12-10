"use client";

import { dismissToast } from "@/store/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

interface ToastViewportProps {
  onRetry?: (toastId: string) => void;
}

export function ToastViewport({ onRetry }: ToastViewportProps) {
  const toasts = useAppSelector((state) => state.ui.toasts);
  const dispatch = useAppDispatch();

  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto rounded-2xl border border-red-200 bg-white p-4 shadow-xl shadow-stone-900/10"
          role="alert"
        >
          <p className="text-sm text-stone-800">{toast.message}</p>
          <div className="mt-3 flex gap-2">
            {toast.retry && onRetry ? (
              <button
                type="button"
                className="rounded-full bg-[#1f2a24] px-3 py-1 text-xs font-medium text-white"
                onClick={() => onRetry(toast.id)}
              >
                Retry
              </button>
            ) : null}
            <button
              type="button"
              className="rounded-full px-3 py-1 text-xs text-stone-500 hover:bg-stone-100"
              onClick={() => dispatch(dismissToast(toast.id))}
            >
              Dismiss
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
