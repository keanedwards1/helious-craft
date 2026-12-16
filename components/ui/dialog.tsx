"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { lockScroll } from "@/lib/scroll";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  className: "drawer" | "sheet";
  labelledBy: string;
  children: ReactNode;
};

/** Native modal dialog that plays its closing animation before it actually closes. */
export function Dialog({ open, onClose, className, labelledBy, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const unlock = useRef<(() => void) | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open) {
      dialog.classList.remove("closing");
      if (!dialog.open) dialog.showModal();
      unlock.current ??= lockScroll();
      return;
    }
    if (!dialog.open) return;
    if (reduced) {
      dialog.close();
      return;
    }
    dialog.classList.add("closing");
    const finish = (event: AnimationEvent) => {
      if (event.target !== dialog) return;
      dialog.classList.remove("closing");
      dialog.close();
    };
    dialog.addEventListener("animationend", finish);
    return () => dialog.removeEventListener("animationend", finish);
  }, [open, reduced]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onClose={() => {
        unlock.current?.();
        unlock.current = null;
        onClose(); // The browser can also close the dialog itself, so keep `open` in step.
      }}
    >
      {children}
    </dialog>
  );
}
