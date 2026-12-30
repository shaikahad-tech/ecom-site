"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Scale, X } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { MAX_COMPARE_ITEMS } from "@/lib/config";
import { useStore } from "@/context/store-context";

export function CompareBar() {
  const pathname = usePathname();
  const {
    compareIds,
    isHydrated,
    toggleCompare,
    clearCompare,
    openCompareDrawer,
  } = useStore();

  if (!isHydrated || compareIds.length === 0) return null;

  const isPdp = pathname.startsWith("/product/");
  const items = compareIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div
      role="region"
      aria-label="Product comparison bar"
      className={`on-maroon fixed left-1/2 z-40 flex w-[min(94vw,42rem)] -translate-x-1/2 items-center justify-between gap-2.5 border border-[var(--lk-ivory)]/25 bg-[var(--lk-maroon-dark)] px-3.5 py-2.5 text-[var(--lk-ivory)] shadow-2xl sm:gap-3 sm:px-4 sm:py-3 ${
        isPdp ? "bottom-20" : "bottom-4"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex items-center gap-1.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative h-10 w-8 shrink-0 overflow-hidden bg-[var(--lk-maroon)]"
            >
              <Image
                src={item.images[0]}
                alt={item.name}
                fill
                sizes="32px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => toggleCompare(item.id)}
                aria-label={`Remove ${item.name} from comparison`}
                className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity hover:opacity-100 focus:opacity-100"
              >
                <X className="h-3 w-3 text-white" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
        <p className="shrink-0 text-xs uppercase tracking-[0.14em]">
          <span className="hidden sm:inline">Compare </span>({items.length}/
          {MAX_COMPARE_ITEMS})
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={clearCompare}
          className="px-2.5 py-2 text-[11px] uppercase tracking-[0.14em] text-[var(--lk-ivory)]/75 hover:text-[var(--lk-ivory)]"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={openCompareDrawer}
          className="inline-flex min-h-9 items-center gap-1.5 bg-[var(--lk-ivory)] px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lk-maroon)] hover:bg-[var(--lk-white)]"
        >
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Compare</span>
        </button>
      </div>
    </div>
  );
}
