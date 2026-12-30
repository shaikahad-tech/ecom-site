"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import { useStore } from "@/context/store-context";
import { ModalDialog } from "@/components/ui/ModalDialog";

interface RowSpec {
  label: string;
  getValue: (p: Product) => string;
}

const COMPARE_ROWS: RowSpec[] = [
  { label: "Category", getValue: (p) => `${p.category} · ${p.subCategory}` },
  { label: "Price", getValue: (p) => formatINR(p.price) },
  {
    label: "Availability",
    getValue: (p) =>
      p.stockStatus === "in_stock"
        ? "In Stock"
        : p.stockStatus === "low_stock"
          ? "Low Stock"
          : "Sold Out",
  },
  { label: "Fabric / Spec", getValue: (p) => p.specLine },
  { label: "Colours", getValue: (p) => p.colours.map((c) => c.name).join(", ") },
  { label: "Fit Notes", getValue: (p) => p.fitNotes },
  {
    label: "Warmth / Gauge",
    getValue: (p) =>
      p.outerwearSpec
        ? `Warmth ${p.outerwearSpec.warmth}/4 (${p.outerwearSpec.tempRange})`
        : p.knitwearSpec
          ? p.knitwearSpec.gaugeLabel
          : "—",
  },
  {
    label: "Weather / Care",
    getValue: (p) =>
      p.outerwearSpec
        ? `Water: ${p.outerwearSpec.water}`
        : p.knitwearSpec
          ? `Origin: ${p.knitwearSpec.origin}`
          : p.materialCare?.origin ?? "—",
  },
  {
    label: "Dimensions / Custom",
    getValue: (p) =>
      p.dimensions
        ? p.dimensions.summary
        : p.tailoringType
          ? "Bespoke Customisable"
          : p.monogram?.eligible
            ? "Monogrammable"
            : "—",
  },
];

export function CompareDrawer() {
  const {
    compareIds,
    isCompareDrawerOpen,
    closeCompareDrawer,
    toggleCompare,
    addToCart,
  } = useStore();
  const [diffOnly, setDiffOnly] = useState(false);

  const items = compareIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const visibleRows = COMPARE_ROWS.filter((row) => {
    if (!diffOnly || items.length < 2) return true;
    const vals = new Set(items.map((p) => row.getValue(p)));
    return vals.size > 1;
  });

  return (
    <ModalDialog
      open={isCompareDrawerOpen}
      onClose={closeCompareDrawer}
      ariaLabelledBy="compare-drawer-title"
      variant="modal"
    >
      <div className="max-h-[85dvh] w-[min(94vw,62rem)] overflow-y-auto bg-[var(--lk-white)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--lk-grey-200)] pb-4">
          <div>
            <h2
              id="compare-drawer-title"
              className="font-serif text-2xl text-[var(--lk-black)] sm:text-3xl"
            >
              Compare Pieces ({items.length})
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {items.length >= 2 && (
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--lk-grey-700)]">
                <input
                  type="checkbox"
                  checked={diffOnly}
                  onChange={(e) => setDiffOnly(e.target.checked)}
                  className="h-4 w-4 accent-[var(--lk-maroon)]"
                />
                Show Differences Only
              </label>
            )}
            <button
              type="button"
              onClick={closeCompareDrawer}
              aria-label="Close comparison"
              className="inline-flex h-9 w-9 items-center justify-center"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <p className="py-12 text-center text-sm text-[var(--lk-grey-500)]">
            Select up to 3 pieces from the catalog to compare side-by-side.
          </p>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr>
                  <th scope="col" className="w-36 pb-4 pr-4 align-bottom text-[11px] uppercase tracking-[0.14em] text-[var(--lk-grey-500)]">
                    Specification
                  </th>
                  {items.map((p) => (
                    <th key={p.id} scope="col" className="w-52 pb-4 pr-4 align-top font-normal">
                      <div className="relative aspect-[3/4] w-24 overflow-hidden bg-[var(--lk-grey-100)]">
                        <Image
                          src={p.images[0]}
                          alt={p.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center bg-[var(--lk-white)]/90 text-[var(--lk-black)]"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      <Link
                        href={`/product/${p.slug}`}
                        onClick={closeCompareDrawer}
                        className="mt-2 block font-serif text-base text-[var(--lk-black)] hover:text-[var(--lk-maroon)]"
                      >
                        {p.name}
                      </Link>
                      <button
                        type="button"
                        disabled={p.stockStatus === "out_of_stock"}
                        onClick={() => {
                          addToCart({
                            productId: p.id,
                            name: p.name,
                            slug: p.slug,
                            price: p.price,
                            image: p.images[0],
                            size: p.sizes[0] ?? "M",
                            colour: p.colours[0]?.name ?? "Signature",
                          });
                          closeCompareDrawer();
                        }}
                        className="mt-2 w-full bg-[var(--lk-maroon)] py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--lk-ivory)] disabled:bg-[var(--lk-grey-200)] disabled:text-[var(--lk-grey-500)]"
                      >
                        {p.stockStatus === "out_of_stock" ? "Sold Out" : "Add to Bag"}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--lk-grey-200)]">
                {visibleRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="py-3 pr-4 font-medium text-[var(--lk-grey-500)]">
                      {row.label}
                    </th>
                    {items.map((p) => (
                      <td key={p.id} className="py-3 pr-4 text-[var(--lk-black)]">
                        {row.getValue(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ModalDialog>
  );
}
