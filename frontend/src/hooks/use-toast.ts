"use client";

import { toast as toastManager } from "@/components/ui/toast";

export function useToast() {
  return {
    toast: (props: {
      title?: string;
      description?: React.ReactNode;
      variant?: "default" | "destructive" | null;
    }) => {
      const type = props.variant === "destructive" ? "error" : "info";

      // toastManager is the toast manager instance from shadcn/ui
      // It may have a 'create' method or be directly callable as a function.
      type ToastManager = {
        create?: (options: {
          title?: string;
          description?: React.ReactNode;
          type: string;
        }) => void;
        (options: {
          title?: string;
          description?: React.ReactNode;
          type: string;
        }): void;
      };

      const manager = toastManager as unknown as ToastManager;

      if (manager && typeof manager.create === "function") {
        return manager.create({ ...props, type });
      }

      if (typeof manager === "function") {
        return manager({ ...props, type });
      }
    }
  };
}
