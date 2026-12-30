"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_ITEM_QUANTITY } from "@/lib/config";

export function QuantityStepper({
  value,
  onChange,
  label,
  min = 0,
  max = MAX_ITEM_QUANTITY,
  size = "sm",
}: {
  value: number;
  onChange: (next: number) => void;
  label: string;
  min?: number;
  max?: number;
  size?: "sm" | "md";
}) {
  const btnClass = size === "md" ? "h-full w-10" : "h-9 w-9";
  const wrapperClass = size === "md" ? "h-12 sm:w-32 justify-between" : "";

  return (
    <div
      className={`inline-flex items-center border border-[var(--lk-grey-400)] bg-[var(--lk-white)] ${wrapperClass}`}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease quantity of ${label}`}
        className={`inline-flex items-center justify-center text-[var(--lk-grey-700)] transition-colors hover:bg-[var(--lk-grey-100)] disabled:opacity-40 ${btnClass}`}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <output
        aria-live="polite"
        className="min-w-8 px-1 text-center text-sm font-medium text-[var(--lk-black)]"
      >
        <span className="visually-hidden">Quantity: </span>
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase quantity of ${label}`}
        className={`inline-flex items-center justify-center text-[var(--lk-grey-700)] transition-colors hover:bg-[var(--lk-grey-100)] disabled:opacity-40 ${btnClass}`}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
