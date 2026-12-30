"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  SUBCATEGORIES_BY_CATEGORY,
  type Category,
} from "@/data/products";
import {
  filterAndSortProducts,
  getAvailableColours,
  getAvailableSizes,
  parseCatalogFilterFromParams,
  type SortOption,
} from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { ProductCard } from "@/components/product/ProductCard";
import { TailoringHub } from "@/components/shop/TailoringHub";
import { RecentlyViewedStrip } from "@/components/product/RecentlyViewedStrip";
import { ModalDialog } from "@/components/ui/ModalDialog";

const PRICE_CEILINGS = [
  { label: "All Prices", value: undefined },
  { label: "Under ₹15,000", value: 15000 },
  { label: "Under ₹25,000", value: 25000 },
  { label: "Under ₹40,000", value: 40000 },
];

export function ShopClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filter = useMemo(
    () => parseCatalogFilterFromParams(searchParams),
    [searchParams],
  );

  const availableSizes = useMemo(() => getAvailableSizes(PRODUCTS), []);
  const availableColours = useMemo(() => getAvailableColours(PRODUCTS), []);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(filter, PRODUCTS),
    [filter],
  );

  const updateParam = (key: string, value?: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value && value.length > 0) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    if (key === "category") {
      next.delete("sub");
      next.delete("warmth");
      next.delete("weather");
      next.delete("monogram");
    }
    const qs = next.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const clearAllFilters = () => {
    router.replace("/shop", { scroll: false });
  };

  const hasActiveFilters = Boolean(
    filter.category ||
      filter.sub ||
      filter.size ||
      filter.colour ||
      filter.maxPrice ||
      filter.warmth ||
      filter.waterRepellent ||
      filter.monogrammable ||
      filter.query,
  );

  const subCategories = filter.category
    ? SUBCATEGORIES_BY_CATEGORY[filter.category]
    : [];

  const countLabel = `${filteredProducts.length} ${
    filteredProducts.length === 1 ? "Piece" : "Pieces"
  }`;

  const filterControls = (
    <div className="space-y-8">
      <div>
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)]">
          Category
        </h2>
        <div className="mt-3 flex flex-col items-start gap-2">
          <button
            type="button"
            aria-pressed={!filter.category}
            onClick={() => updateParam("category", undefined)}
            className={`text-sm transition-colors ${
              !filter.category
                ? "font-medium text-[var(--lk-maroon)] underline underline-offset-4"
                : "text-[var(--lk-grey-700)] hover:text-[var(--lk-black)]"
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat: Category) => {
            const active = filter.category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  updateParam("category", active ? undefined : cat)
                }
                className={`text-sm transition-colors ${
                  active
                    ? "font-medium text-[var(--lk-maroon)] underline underline-offset-4"
                    : "text-[var(--lk-grey-700)] hover:text-[var(--lk-black)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[var(--lk-grey-200)] pt-6">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)]">
          Size
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {availableSizes.map((size) => {
            const active = filter.size === size;
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => updateParam("size", active ? undefined : size)}
                className={`min-h-9 min-w-10 border px-3 text-xs tracking-wider transition-colors ${
                  active
                    ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                    : "border-[var(--lk-grey-400)] text-[var(--lk-black)] hover:border-[var(--lk-black)]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[var(--lk-grey-200)] pt-6">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)]">
          Colour
        </h2>
        <div className="mt-3 flex flex-col gap-2.5">
          {availableColours.map((c) => {
            const active =
              filter.colour?.toLowerCase() === c.name.toLowerCase();
            return (
              <button
                key={c.name}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  updateParam("colour", active ? undefined : c.name)
                }
                className={`flex items-center gap-2.5 text-left text-sm ${
                  active
                    ? "font-medium text-[var(--lk-maroon)]"
                    : "text-[var(--lk-grey-700)] hover:text-[var(--lk-black)]"
                }`}
              >
                <span
                  className={`h-3.5 w-3.5 border ${
                    active
                      ? "border-[var(--lk-maroon)] ring-2 ring-[var(--lk-maroon)] ring-offset-1"
                      : "border-[var(--lk-grey-400)]"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[var(--lk-grey-200)] pt-6">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)]">
          Price
        </h2>
        <div className="mt-3 flex flex-col items-start gap-2">
          {PRICE_CEILINGS.map((p) => {
            const active = filter.maxPrice === p.value;
            return (
              <button
                key={p.label}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  updateParam(
                    "maxPrice",
                    p.value ? String(p.value) : undefined,
                  )
                }
                className={`text-sm transition-colors ${
                  active
                    ? "font-medium text-[var(--lk-maroon)] underline underline-offset-4"
                    : "text-[var(--lk-grey-700)] hover:text-[var(--lk-black)]"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full border border-[var(--lk-black)] py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-black)] transition-colors hover:bg-[var(--lk-black)] hover:text-[var(--lk-white)]"
        >
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-[var(--lk-grey-200)] pb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
          Collection
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[var(--lk-black)] sm:text-5xl">
          {filter.query
            ? `Search: “${filter.query}”`
            : (filter.category ?? "All Pieces")}
        </h1>
        <p className="mt-3 max-w-xl text-sm text-[var(--lk-grey-700)]">
          Small-batch outerwear, tailored suiting, Mongolian cashmere, and
          architectural leather goods.
        </p>
      </div>

      {/* Subcategory & Category-Specific Utility Strip */}
      {filter.category && (
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--lk-grey-200)] py-3.5">
          <button
            type="button"
            aria-pressed={!filter.sub}
            onClick={() => updateParam("sub", undefined)}
            className={`min-h-8 border px-3 text-xs uppercase tracking-[0.14em] transition-colors ${
              !filter.sub
                ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                : "border-[var(--lk-grey-400)] text-[var(--lk-black)] hover:border-[var(--lk-black)]"
            }`}
          >
            All {filter.category}
          </button>
          {subCategories.map((sub) => {
            const active = filter.sub?.toLowerCase() === sub.toLowerCase();
            return (
              <button
                key={sub}
                type="button"
                aria-pressed={active}
                onClick={() => updateParam("sub", active ? undefined : sub)}
                className={`min-h-8 border px-3 text-xs uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                    : "border-[var(--lk-grey-400)] text-[var(--lk-black)] hover:border-[var(--lk-black)]"
                }`}
              >
                {sub}
              </button>
            );
          })}

          {filter.category === "Accessories" && (
            <button
              type="button"
              aria-pressed={Boolean(filter.monogrammable)}
              onClick={() =>
                updateParam("monogram", filter.monogrammable ? undefined : "1")
              }
              className={`ml-auto min-h-8 border px-3 text-xs uppercase tracking-[0.14em] transition-colors ${
                filter.monogrammable
                  ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                  : "border-[var(--lk-maroon)] text-[var(--lk-maroon)]"
              }`}
            >
              Monogrammable
            </button>
          )}

          {filter.category === "Outerwear" && (
            <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
              {[1, 2, 3, 4].map((w) => {
                const active = filter.warmth === w;
                return (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      updateParam("warmth", active ? undefined : String(w))
                    }
                    className={`min-h-8 border px-2.5 text-[11px] uppercase tracking-[0.1em] ${
                      active
                        ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                        : "border-[var(--lk-grey-400)] text-[var(--lk-black)]"
                    }`}
                  >
                    Warmth {w}
                  </button>
                );
              })}
              <button
                type="button"
                aria-pressed={Boolean(filter.waterRepellent)}
                onClick={() =>
                  updateParam(
                    "weather",
                    filter.waterRepellent ? undefined : "repellent",
                  )
                }
                className={`min-h-8 border px-2.5 text-[11px] uppercase tracking-[0.1em] ${
                  filter.waterRepellent
                    ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                    : "border-[var(--lk-grey-400)] text-[var(--lk-black)]"
                }`}
              >
                Water-Repellent
              </button>
            </div>
          )}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--lk-grey-200)] py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex min-h-10 items-center gap-2 border border-[var(--lk-grey-400)] px-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-black)] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filters</span>
          </button>
          <p
            aria-live="polite"
            className="text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-500)]"
          >
            {countLabel}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="shop-sort"
            className="text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-500)]"
          >
            Sort
          </label>
          <select
            id="shop-sort"
            value={filter.sort ?? "featured"}
            onChange={(e) => updateParam("sort", e.target.value as SortOption)}
            className="h-10 border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-3 py-0 text-base uppercase leading-10 tracking-[0.12em] text-[var(--lk-black)] sm:text-xs"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-4">
          {filter.query && (
            <button
              type="button"
              onClick={() => updateParam("q", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>Search: {filter.query}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {filter.category && (
            <button
              type="button"
              onClick={() => updateParam("category", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>{filter.category}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {filter.sub && (
            <button
              type="button"
              onClick={() => updateParam("sub", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>{filter.sub}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {filter.warmth && (
            <button
              type="button"
              onClick={() => updateParam("warmth", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>Warmth {filter.warmth}/4</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {filter.waterRepellent && (
            <button
              type="button"
              onClick={() => updateParam("weather", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>Water-Repellent</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {filter.monogrammable && (
            <button
              type="button"
              onClick={() => updateParam("monogram", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>Monogrammable</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {filter.size && (
            <button
              type="button"
              onClick={() => updateParam("size", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>Size: {filter.size}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {filter.colour && (
            <button
              type="button"
              onClick={() => updateParam("colour", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>Colour: {filter.colour}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          {filter.maxPrice && (
            <button
              type="button"
              onClick={() => updateParam("maxPrice", undefined)}
              className="inline-flex items-center gap-1.5 bg-[var(--lk-grey-100)] px-3 py-1.5 text-xs text-[var(--lk-black)]"
            >
              <span>Under {formatINR(filter.maxPrice)}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <aside
          aria-label="Product filters"
          className="hidden lg:col-span-3 lg:block"
        >
          {filterControls}
        </aside>

        <section className="lg:col-span-9">
          <h2 className="visually-hidden">Collection Results</h2>

          {filter.category === "Tailoring" && !filter.sub && <TailoringHub />}

          {filter.category === "Accessories" && !filter.sub && (
            <div className="on-maroon mb-8 flex flex-col justify-between gap-4 bg-[var(--lk-maroon)] p-6 text-[var(--lk-ivory)] sm:flex-row sm:items-center">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--lk-ivory)]/80">
                  Complimentary Atelier Service
                </p>
                <h3 className="mt-1 font-serif text-2xl">
                  Hot-Stamp Monogramming & Signature Gift Box
                </h3>
                <p className="mt-1 text-xs text-[var(--lk-ivory)]/85">
                  Personalise eligible calfskin goods in blind deboss, gold, or
                  ivory foil with a handwritten cotton-rag enclosure card.
                </p>
              </div>
              <button
                type="button"
                onClick={() => updateParam("monogram", "1")}
                className="shrink-0 bg-[var(--lk-ivory)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lk-maroon)]"
              >
                Shop Monogrammable
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] px-6 py-16 text-center">
              <p className="font-serif text-2xl text-[var(--lk-black)]">
                No pieces match your current selection
              </p>
              <p className="mt-2 text-sm text-[var(--lk-grey-700)]">
                Try clearing one or more filters to view the full collection.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 bg-[var(--lk-maroon)] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} eager />
              ))}
            </div>
          )}
        </section>
      </div>

      <RecentlyViewedStrip />

      <ModalDialog
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        ariaLabelledBy="mobile-filters-title"
        variant="drawer-left"
      >
        <div className="flex h-full flex-col bg-[var(--lk-white)] text-[var(--lk-black)]">
          <div className="flex items-center justify-between border-b border-[var(--lk-grey-200)] px-6 py-5">
            <h2 id="mobile-filters-title" className="font-serif text-2xl">
              Filters
            </h2>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close filters"
              className="inline-flex h-10 w-10 items-center justify-center"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {filterControls}
          </div>
          <div className="border-t border-[var(--lk-grey-200)] p-6">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full bg-[var(--lk-maroon)] py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)]"
            >
              Show {countLabel}
            </button>
          </div>
        </div>
      </ModalDialog>
    </div>
  );
}
