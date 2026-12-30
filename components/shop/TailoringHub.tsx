"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { TAILORING_FULL_LOOKS } from "@/data/capsules";
import { formatINR } from "@/lib/format";
import { useStore } from "@/context/store-context";

function TickMeter({ level }: { level: number }) {
  return (
    <span className="inline-flex gap-1" aria-label={`${level} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-1.5 w-3 ${
            n <= level ? "bg-[var(--lk-maroon)]" : "bg-[var(--lk-grey-200)]"
          }`}
        />
      ))}
    </span>
  );
}

export function TailoringHub() {
  const { addToCart } = useStore();
  const tailoringPieces = PRODUCTS.filter((p) => p.category === "Tailoring");

  const handleAddLook = (ids: readonly string[]) => {
    for (const id of ids) {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p || p.stockStatus === "out_of_stock") continue;
      addToCart({
        productId: p.id,
        name: p.name,
        slug: p.slug,
        price: p.price,
        image: p.images[0],
        size: p.sizes[0] ?? "M",
        colour: p.colours[0]?.name ?? "Signature",
      });
    }
  };

  return (
    <div className="mb-12 space-y-10">
      {/* Full Looks */}
      <section>
        <div className="border-b border-[var(--lk-grey-200)] pb-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
            Sartoria Edit
          </p>
          <h2 className="mt-1 font-serif text-2xl text-[var(--lk-black)]">
            Full Tailored Looks
          </h2>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {TAILORING_FULL_LOOKS.map((look) => {
            const lookItems = look.productIds
              .map((id) => PRODUCTS.find((p) => p.id === id))
              .filter((p): p is Product => Boolean(p));
            const total = lookItems.reduce((sum, p) => sum + p.price, 0);

            return (
              <div
                key={look.id}
                className="flex flex-col border border-[var(--lk-grey-200)] bg-[var(--lk-white)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--lk-grey-100)]">
                  <Image
                    src={look.image}
                    alt={look.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-serif text-xl text-[var(--lk-black)]">
                      {look.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--lk-grey-500)]">
                      {look.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--lk-grey-200)] pt-3">
                    <span className="text-sm font-semibold text-[var(--lk-black)]">
                      {formatINR(total)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddLook(look.productIds)}
                      className="inline-flex items-center gap-1.5 bg-[var(--lk-maroon)] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--lk-ivory)] hover:bg-[var(--lk-maroon-dark)]"
                    >
                      <ShoppingBag className="h-3 w-3" aria-hidden="true" />
                      Add Look
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tailoring Comparison Matrix */}
      <section className="overflow-x-auto border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-5">
        <h2 className="font-serif text-xl text-[var(--lk-black)]">
          Tailoring Cloth & Construction Matrix
        </h2>
        <table className="mt-4 w-full min-w-[600px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--lk-grey-200)] text-[10px] uppercase tracking-[0.14em] text-[var(--lk-grey-500)]">
              <th scope="col" className="py-2 pr-4">Piece</th>
              <th scope="col" className="py-2 pr-4">Cloth</th>
              <th scope="col" className="py-2 pr-4">Structure</th>
              <th scope="col" className="py-2 pr-4">Formality</th>
              <th scope="col" className="py-2 text-right">Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--lk-grey-200)]">
            {tailoringPieces.map((p) => (
              <tr key={p.id}>
                <th scope="row" className="py-2.5 pr-4 font-medium text-[var(--lk-black)]">
                  <Link href={`/product/${p.slug}`} className="hover:text-[var(--lk-maroon)] hover:underline">
                    {p.name}
                  </Link>
                </th>
                <td className="py-2.5 pr-4 text-[var(--lk-grey-700)]">{p.specLine}</td>
                <td className="py-2.5 pr-4">
                  <TickMeter level={p.structureLevel ?? 3} />
                </td>
                <td className="py-2.5 pr-4">
                  <TickMeter level={p.formalityLevel ?? 3} />
                </td>
                <td className="py-2.5 text-right font-medium text-[var(--lk-black)]">
                  {formatINR(p.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
