"use client";

import { AlertCircle, Check, Info, X } from "lucide-react";
import { cn } from "@/lib";
import { useToastStore, type ToastVariant } from "@/store";

const VARIANT_ICON: Record<ToastVariant, React.ReactNode> = {
  success: <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />,
  neutral: <Info className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />,
  error: <AlertCircle className="h-3.5 w-3.5 text-red-700" strokeWidth={1.5} />,
};

/**
 * Accessible editorial toast notification stack mounted at the root layout.
 */
export function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2.5 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-full sm:max-w-sm"
    >
      {toasts.map((toast) => {
        const variant = toast.variant ?? "success";

        return (
          <div
            key={toast.id}
            role="status"
            className={cn(
              "pointer-events-auto flex items-start justify-between gap-3 border bg-background/95 p-4 shadow-sm backdrop-blur-md transition-all",
              variant === "error" ? "border-red-300" : "border-border",
            )}
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 shrink-0">{VARIANT_ICON[variant]}</span>
              <div className="space-y-1">
                <p className="text-xs font-medium text-primary">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-[11px] leading-relaxed text-secondary">
                    {toast.description}
                  </p>
                )}
                {toast.action && (
                  <button
                    type="button"
                    onClick={() => {
                      toast.action?.onClick();
                      dismissToast(toast.id);
                    }}
                    className="pt-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-primary underline underline-offset-4 transition-colors hover:text-accent cursor-pointer"
                  >
                    {toast.action.label}
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-secondary transition-colors hover:text-primary cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
