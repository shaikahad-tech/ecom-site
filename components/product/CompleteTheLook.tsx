"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { CAPSULE_LOOKS } from "@/data/capsules";
import { formatINR } from "@/lib/format";
import { useStore } from "@/context/store-context";

export function CompleteTheLook({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const pairedIds = CAPSULE_LOOKS[product.id] ?? [];
  const pairedProducts = pairedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    pairedProducts
      .filter((p) => p.stockStatus !== "out_of_stock")
      .map((p) => p.id),
  );
  const [sizeById, setSizeById] = useState<Record<string, string>>(() =>
    Object.fromEntries(pairedProducts.map((p) => [p.id, p.sizes[0] ?? "M"])),
  );

  if (pairedProducts.length === 0) return null;

  const chosen = pairedProducts.filter(
    (p) => selectedIds.includes(p.id) && p.stockStatus !== "out_of_stock",
  );
  const bundleTotal = chosen.reduce((sum, p) => sum + p.price, 0);

  const toggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleAddBundle = () => {
    for (const p of chosen) {
      addToCart(
        {
          productId: p.id,
          name: p.name,
          slug: p.slug,
          price: p.price,
          image: p.images[0],
          size: sizeById[p.id] ?? p.sizes[0] ?? "M",
          colour: p.colours[0]?.name ?? "Signature",
        },
        1,
      );
    }
  };

  return (
    <section className="mt-16 border-t border-[var(--lk-grey-200)] pt-12">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
            Complete the Capsule
          </p>
          <h2 className="mt-1 font-serif text-3xl text-[var(--lk-black)]">
            Pair It With
          </h2>
        </div>

        <button
          type="button"
          disabled={chosen.length === 0}
          onClick={handleAddBundle}
          className="inline-flex min-h-11 items-center gap-2 bg-[var(--lk-maroon)] px-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)] disabled:bg-[var(--lk-grey-200)] disabled:text-[var(--lk-grey-500)]"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            Add Selected ({chosen.length}) · {formatINR(bundleTotal)}
          </span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {pairedProducts.map((item) => {
          const out = item.stockStatus === "out_of_stock";
          const checked = selectedIds.includes(item.id) && !out;
          return (
            <div
              key={item.id}
              className={`flex gap-4 border p-3.5 transition-colors ${
                checked
                  ? "border-[var(--lk-maroon)] bg-[var(--lk-grey-100)]"
                  : "border-[var(--lk-grey-200)] bg-[var(--lk-white)]"
              }`}
            >
              <Link
                href={`/product/${item.slug}`}
                className="relative h-24 w-20 shrink-0 overflow-hidden bg-[var(--lk-grey-100)]"
              >
                <Image
                  src={item.images[0]}
                  alt={item.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <label className="flex cursor-pointer items-start gap-2">
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={out}
                      onChange={() => toggle(item.id)}
                      className="mt-0.5 h-4 w-4 accent-[var(--lk-maroon)]"
                    />
                    <span className="line-clamp-2 font-serif text-base leading-snug text-[var(--lk-black)]">
                      {item.name}
                    </span>
                  </label>
                  <p className="mt-1 text-xs font-medium text-[var(--lk-grey-700)]">
                    {formatINR(item.price)}
                    {out ? " · Sold Out" : ""}
                  </p>
                </div>

                {!out && (
                  <select
                    aria-label={`Size for ${item.name}`}
                    value={sizeById[item.id] ?? item.sizes[0]}
                    onChange={(e) =>
                      setSizeById((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    className="mt-2 h-8 w-fit border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-2 text-xs"
                  >
                    {item.sizes.map((s) => (
                      <option key={s} value={s}>
                        Size {s}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
