"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, type Category } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

type TabKey = "All" | Category;

const TABS: TabKey[] = ["All", ...CATEGORIES];

export function CatalogShowcase() {
  const [activeTab, setActiveTab] = useState<TabKey>("All");

  const items =
    activeTab === "All"
      ? PRODUCTS.filter((p) => !p.isNewArrival && !p.isBestseller).slice(0, 8)
      : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section className="bg-[var(--lk-white)] py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div
          data-lk-reveal=""
          className="flex flex-col items-start justify-between gap-4 pb-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
              Browse the Archive
            </p>
            <h2
              data-lk-reveal="mask"
              data-lk-delay="1"
              className="mt-1 font-serif text-3xl text-[var(--lk-black)] sm:text-4xl"
            >
              <span className="lk-mask-inner">Curated Catalog</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter showcase by category"
            className="flex flex-wrap gap-2"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-9 border px-4 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                      : "border-[var(--lk-grey-400)] bg-[var(--lk-white)]/80 text-[var(--lk-black)] hover:border-[var(--lk-black)] hover:bg-[var(--lk-white)]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
        <div
          aria-hidden="true"
          data-lk-reveal="rule"
          className="h-px w-full bg-[var(--lk-charcoal)]/15"
        />

        <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {items.map((product, idx) => (
            <div
              key={product.id}
              data-lk-reveal=""
              data-lk-delay={String((idx % 4) + 1)}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center" data-lk-reveal="">
          <Link
            href={activeTab === "All" ? "/shop" : `/shop?category=${activeTab}`}
            className="inline-flex border border-[var(--lk-black)] bg-[var(--lk-white)]/70 px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)] transition-colors hover:bg-[var(--lk-black)] hover:text-[var(--lk-white)]"
          >
            {activeTab === "All"
              ? `View All ${PRODUCTS.length} Pieces`
              : `View All ${activeTab}`}
          </Link>
        </div>
      </div>
    </section>
  );
}
