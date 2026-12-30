"use client";

import { useMemo, useState } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { filterAndSortProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";

export function SearchClient() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return PRODUCTS.slice(0, 8);
    return filterAndSortProducts({ query });
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[var(--lk-grey-200)] pb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
          Catalog Search
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[var(--lk-black)] sm:text-5xl">
          Search LOWKEY
        </h1>

        <search className="mt-8 max-w-xl">
          <label htmlFor="catalog-search" className="visually-hidden">
            Search pieces by name, material, category, or colour
          </label>
          <div className="relative flex items-center border-b border-[var(--lk-black)]">
            <SearchIcon
              className="h-4 w-4 text-[var(--lk-grey-500)]"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coats, cashmere, oxblood, tailoring..."
              className="min-h-12 w-full bg-transparent px-3 text-base text-[var(--lk-black)] placeholder:text-[var(--lk-grey-500)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="p-2 text-[var(--lk-grey-500)] hover:text-[var(--lk-black)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </search>
      </div>

      <section className="mt-6">
        <h2
          aria-live="polite"
          className="text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-500)]"
        >
          {query.trim()
            ? `${results.length} ${results.length === 1 ? "result" : "results"} for "${query.trim()}"`
            : "Suggested Pieces"}
        </h2>

        {results.length === 0 ? (
          <div className="mt-8 border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] px-6 py-16 text-center">
            <p className="font-serif text-2xl text-[var(--lk-black)]">
              No matching pieces found
            </p>
            <p className="mt-2 text-sm text-[var(--lk-grey-700)]">
              Try searching for &ldquo;cashmere&rdquo;, &ldquo;wool&rdquo;,
              &ldquo;oxblood&rdquo;, or &ldquo;tote&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
