"use client";

import Image from "next/image";
import Link from "next/link";
import { Scale, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import { useStore } from "@/context/store-context";
import { WishlistButton } from "@/components/product/WishlistButton";

export function ProductCard({
  product,
  eager = false,
  surface = "solid",
}: {
  product: Product;
  eager?: boolean;
  surface?: "solid" | "translucent" | "translucent-on-dark";
}) {
  const { addToCart, isCompared, toggleCompare, isHydrated } = useStore();
  const isOutOfStock = product.stockStatus === "out_of_stock";
  const compared = isHydrated && isCompared(product.id);

  const badge =
    product.stockStatus === "out_of_stock"
      ? { label: "Sold Out", className: "bg-[var(--lk-black)] text-[var(--lk-white)]" }
      : product.stockStatus === "low_stock"
        ? { label: "Low Stock", className: "bg-[var(--lk-maroon)] text-[var(--lk-ivory)]" }
        : product.isNewArrival
          ? { label: "New", className: "bg-[var(--lk-white)] text-[var(--lk-black)] border border-[var(--lk-grey-200)]" }
          : product.isBestseller
            ? { label: "Bestseller", className: "bg-[var(--lk-maroon-dark)] text-[var(--lk-ivory)]" }
            : null;

  const metaTag = product.outerwearSpec
    ? `Warmth ${product.outerwearSpec.warmth}/4`
    : product.knitwearSpec
      ? product.knitwearSpec.gaugeLabel.split(" · ")[0]
      : product.tailoringType
        ? "Bespoke Ready"
        : product.monogram?.eligible
          ? "Monogrammable"
          : product.subCategory;

  const handleQuickAdd = () => {
    if (isOutOfStock) return;
    addToCart(
      {
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0],
        size: product.sizes[0] ?? "M",
        colour: product.colours[0]?.name ?? "Signature",
      },
      1,
    );
  };

  const surfaceClassName =
    surface === "translucent"
      ? "border-[var(--lk-white)]/50 bg-[var(--lk-ivory)]/70 backdrop-blur-md shadow-[0_18px_42px_-22px_rgba(14,12,10,0.42)] hover:border-[var(--lk-white)]/80 hover:bg-[var(--lk-white)]/86 hover:shadow-[0_22px_48px_-20px_rgba(14,12,10,0.5)]"
      : surface === "translucent-on-dark"
        ? "border-[var(--lk-ivory)]/35 bg-[var(--lk-ivory)]/74 backdrop-blur-md shadow-[0_22px_48px_-20px_rgba(8,8,6,0.58)] hover:border-[var(--lk-ivory)]/60 hover:bg-[var(--lk-white)]/88 hover:shadow-[0_26px_54px_-18px_rgba(8,8,6,0.68)]"
        : "border-[var(--lk-grey-200)] bg-[var(--lk-white)] hover:shadow-md";

  return (
    <article
      data-lk-glass={surface !== "solid" ? "" : undefined}
      className={`group flex flex-col border transition-[transform,box-shadow,background-color,border-color] duration-500 ease-out motion-safe:hover:-translate-y-2 ${surfaceClassName}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--lk-grey-100)]">
        <Link
          href={`/product/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-full w-full"
        >
          <Image
            src={product.images[0]}
            alt=""
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
          />
        </Link>

        {badge && (
          <span
            className={`absolute left-2.5 top-2.5 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${badge.className}`}
          >
            {badge.label}
          </span>
        )}

        <WishlistButton productId={product.id} productName={product.name} />
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em]">
          <span className="font-medium text-[var(--lk-maroon)]">
            {product.subCategory}
          </span>
          <span className="truncate text-[var(--lk-grey-500)]">{metaTag}</span>
        </div>

        <h3 className="mt-1 line-clamp-2 min-h-[2.6rem] font-serif text-base leading-snug text-[var(--lk-black)] sm:min-h-0 sm:line-clamp-1 sm:text-lg">
          <Link
            href={`/product/${product.slug}`}
            className="transition-colors hover:text-[var(--lk-maroon)]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-0.5 line-clamp-1 text-xs text-[var(--lk-grey-500)]">
          {product.specLine}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--lk-black)]">
            {formatINR(product.price)}
          </p>
          <ul
            aria-label="Available colours"
            className="flex items-center gap-1"
          >
            {product.colours.map((c) => (
              <li
                key={c.name}
                title={c.name}
                className="h-3 w-3 border border-[var(--lk-grey-400)]"
                style={{ backgroundColor: c.hex }}
              >
                <span className="visually-hidden">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3.5 flex gap-1.5">
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleQuickAdd}
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 border border-[var(--lk-black)] bg-[var(--lk-white)] px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--lk-black)] transition-colors hover:border-[var(--lk-maroon)] hover:bg-[var(--lk-maroon)] hover:text-[var(--lk-ivory)] disabled:cursor-not-allowed disabled:border-[var(--lk-grey-200)] disabled:bg-[var(--lk-grey-100)] disabled:text-[var(--lk-grey-500)]"
          >
            {isOutOfStock ? (
              <span>Sold Out</span>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quick Add</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={
              compared
                ? `Remove ${product.name} from compare`
                : `Compare ${product.name}`
            }
            aria-pressed={compared}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
              compared
                ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                : "border-[var(--lk-grey-400)] text-[var(--lk-grey-700)] hover:border-[var(--lk-black)]"
            }`}
          >
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
