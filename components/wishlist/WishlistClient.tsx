"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/store-context";
import { ProductCard } from "@/components/product/ProductCard";

export function WishlistClient() {
  const { wishlist, isHydrated } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[var(--lk-grey-200)] pb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
          Saved Selection
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[var(--lk-black)] sm:text-5xl">
          Wishlist{isHydrated ? ` (${savedProducts.length})` : ""}
        </h1>
      </div>

      {!isHydrated ? (
        <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] animate-pulse bg-[var(--lk-grey-100)] motion-reduce:animate-none"
            />
          ))}
        </div>
      ) : savedProducts.length === 0 ? (
        <div className="mt-12 border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] px-6 py-20 text-center">
          <Heart
            className="mx-auto mb-4 h-8 w-8 stroke-[1.25] text-[var(--lk-grey-500)]"
            aria-hidden="true"
          />
          <h2 className="font-serif text-2xl text-[var(--lk-black)]">
            No saved pieces yet
          </h2>
          <p className="mt-2 text-sm text-[var(--lk-grey-700)]">
            Select the heart icon on any piece to curate your personal edit.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex bg-[var(--lk-maroon)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)]"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <section className="mt-10">
          <h2 className="visually-hidden">Saved Pieces</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
