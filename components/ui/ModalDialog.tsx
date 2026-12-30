"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  variant?: "drawer-right" | "drawer-left" | "modal";
  children: ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  ariaLabelledBy,
  variant = "modal",
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Pointer-outside light-dismiss fallback for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const variantClasses =
    variant === "drawer-right"
      ? "lk-drawer m-0 ml-auto h-dvh max-h-dvh w-full max-w-md border-l border-[var(--lk-grey-200)] bg-[var(--lk-white)] p-0 text-[var(--lk-black)] shadow-2xl"
      : variant === "drawer-left"
        ? "lk-drawer-left m-0 mr-auto h-dvh max-h-dvh w-full max-w-sm border-r border-[var(--lk-maroon-dark)] bg-[var(--lk-maroon)] p-0 text-[var(--lk-ivory)] shadow-2xl"
        : "lk-modal m-auto w-[min(92vw,40rem)] max-h-[85dvh] border border-[var(--lk-grey-200)] bg-[var(--lk-white)] p-0 text-[var(--lk-black)] shadow-2xl";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={ariaLabelledBy}
      onClose={onClose}
      className={variantClasses}
    >
      {children}
    </dialog>
  );
}
