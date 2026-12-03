"use client";

import { create } from "zustand";

export type ToastVariant = "success" | "neutral" | "error";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  action?: ToastAction;
}

interface ToastStoreState {
  toasts: ToastMessage[];
  showToast: (toast: Omit<ToastMessage, "id">, durationMs?: number) => string;
  dismissToast: (id: string) => void;
}

let toastSequence = 0;
const toastTimers = new Map<string, ReturnType<typeof setTimeout>>();

export const useToastStore = create<ToastStoreState>((set) => ({
  toasts: [],

  showToast: (toast, durationMs = 3600) => {
    toastSequence += 1;
    const id = `toast-${toastSequence}`;

    set((state) => ({
      toasts: [...state.toasts.slice(-2), { ...toast, id }],
    }));

    if (durationMs > 0) {
      const timer = setTimeout(() => {
        toastTimers.delete(id);
        set((state) => ({
          toasts: state.toasts.filter((item) => item.id !== id),
        }));
      }, durationMs);
      toastTimers.set(id, timer);
    }

    return id;
  },

  dismissToast: (id: string) => {
    const activeTimer = toastTimers.get(id);
    if (activeTimer) {
      clearTimeout(activeTimer);
      toastTimers.delete(id);
    }

    set((state) => ({
      toasts: state.toasts.filter((item) => item.id !== id),
    }));
  },
}));
