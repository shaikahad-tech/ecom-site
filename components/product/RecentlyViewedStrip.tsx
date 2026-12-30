"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, type Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import { useStore } from "@/context/store-context";

export function RecentlyViewedStrip({
  excludeId,
}: {
  excludeId?: string;
}) {
  const { recentIds, isHydrated } = useStore();
  if (!isHydrated) return null;

  const items = recentIds
    .filter((id) => id !== excludeId)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  if (items.length === 0) return null;

  return (
    <section className="mt-16 border-t border-[var(--lk-grey-200)] pt-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-grey-500)]">
            History
          </p>
          <h2 className="mt-1 font-serif text-2xl text-[var(--lk-black)]">
            Recently Viewed
          </h2>
        </div>
      </div>

      <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-2">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.slug}`}
            className="group flex w-40 shrink-0 snap-start flex-col border border-[var(--lk-grey-200)] bg-[var(--lk-white)] sm:w-44"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--lk-grey-100)]">
              <Image
                src={item.images[0]}
                alt={item.name}
                fill
                sizes="176px"
                className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-3">
              <p className="line-clamp-1 font-serif text-sm text-[var(--lk-black)]">
                {item.name}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--lk-grey-700)]">
                {formatINR(item.price)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
