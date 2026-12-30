"use client";

import Image from "next/image";
import type { Product } from "@/data/products";
import { formatINR } from "@/lib/format";

export function StickyPurchaseBar({
  visible,
  product,
  selectedColour,
  selectedSize,
  totalPrice,
  onChangeSize,
  onAddToBag,
}: {
  visible: boolean;
  product: Product;
  selectedColour: string;
  selectedSize: string;
  totalPrice: number;
  onChangeSize: (size: string) => void;
  onAddToBag: () => void;
}) {
  const isOut = product.stockStatus === "out_of_stock";

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 py-3 shadow-lg transition-transform duration-200 motion-reduce:transition-none ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 sm:px-2 lg:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-12 w-9 shrink-0 overflow-hidden bg-[var(--lk-grey-100)]">
            <Image
              src={product.images[0]}
              alt=""
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-serif text-base text-[var(--lk-black)]">
              {product.name}
            </p>
            <p className="truncate text-xs text-[var(--lk-grey-500)]">
              {selectedColour} · {formatINR(totalPrice)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <select
            aria-label="Select size"
            value={selectedSize}
            onChange={(e) => onChangeSize(e.target.value)}
            tabIndex={visible ? 0 : -1}
            className="hidden h-10 border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-2.5 text-xs sm:block"
          >
            {product.sizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={isOut}
            tabIndex={visible ? 0 : -1}
            onClick={onAddToBag}
            className="min-h-10 bg-[var(--lk-maroon)] px-5 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-ivory)] hover:bg-[var(--lk-maroon-dark)] disabled:bg-[var(--lk-grey-200)] disabled:text-[var(--lk-grey-500)]"
          >
            {isOut ? "Sold Out" : "Add to Bag"}
          </button>
        </div>
      </div>
    </div>
  );
}
