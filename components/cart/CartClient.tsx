"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/store-context";
import { lineItemKey } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { ShippingProgress } from "@/components/cart/ShippingProgress";
import { QuantityStepper } from "@/components/cart/QuantityStepper";
import { OrderSummaryRows } from "@/components/cart/OrderSummaryRows";

export function CartClient() {
  const { cart, summary, isHydrated, updateQuantity, removeFromCart } =
    useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[var(--lk-grey-200)] pb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
          Shopping Bag
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[var(--lk-black)] sm:text-5xl">
          Your Bag{isHydrated ? ` (${summary.itemCount})` : ""}
        </h1>
      </div>

      {!isHydrated ? (
        <div className="mt-10 h-64 animate-pulse bg-[var(--lk-grey-100)] motion-reduce:animate-none" />
      ) : cart.length === 0 ? (
        <div className="mt-12 border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] px-6 py-20 text-center">
          <ShoppingBag
            className="mx-auto mb-4 h-9 w-9 stroke-[1.25] text-[var(--lk-grey-500)]"
            aria-hidden="true"
          />
          <h2 className="font-serif text-2xl text-[var(--lk-black)]">
            Your bag is currently empty
          </h2>
          <p className="mt-2 text-sm text-[var(--lk-grey-700)]">
            Discover our current collection of quiet luxury essentials.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex bg-[var(--lk-maroon)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="border border-[var(--lk-grey-200)]">
              <ShippingProgress summary={summary} />
              <ul className="divide-y divide-[var(--lk-grey-200)] px-6">
                {cart.map((item) => {
                  const key = lineItemKey(item);
                  return (
                  <li key={key} className="flex gap-5 py-6">
                    <Link
                      href={`/product/${item.slug}`}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="relative h-32 w-24 shrink-0 overflow-hidden bg-[var(--lk-grey-100)]"
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/product/${item.slug}`}
                            className="font-serif text-lg leading-snug text-[var(--lk-black)] hover:text-[var(--lk-maroon)] sm:text-xl"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--lk-grey-500)]">
                            {item.colour} · Size {item.size}
                          </p>
                          {item.monogram && (
                            <p className="mt-1 text-xs text-[var(--lk-maroon)]">
                              Monogram: {item.monogram.initials} ({item.monogram.finish} · {item.monogram.placement})
                            </p>
                          )}
                          {item.gift?.giftBox && (
                            <p className="mt-0.5 text-xs text-[var(--lk-grey-700)]">
                              Signature Gift Box{item.gift.noteText ? ` · "${item.gift.noteText}"` : ""}
                            </p>
                          )}
                          {item.tailoring && (
                            <p className="mt-1 text-xs text-[var(--lk-maroon)]">
                              Bespoke · {item.tailoring.fit} fit
                              {item.tailoring.lapel ? ` · ${item.tailoring.lapel} lapel` : ""}
                              {item.tailoring.canvas ? ` · ${item.tailoring.canvas} canvas` : ""}
                              {item.tailoring.monogramInitials ? ` · Monogram: ${item.tailoring.monogramInitials}` : ""}
                            </p>
                          )}
                          <p className="mt-1 text-sm text-[var(--lk-grey-700)]">
                            {formatINR(item.price)} each
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-2 text-[var(--lk-grey-500)] transition-colors hover:text-[var(--lk-maroon)]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <QuantityStepper
                          value={item.quantity}
                          label={item.name}
                          onChange={(qty) => updateQuantity(key, qty)}
                        />
                        <p className="text-base font-medium text-[var(--lk-black)]">
                          {formatINR(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <aside
            aria-label="Order summary"
            className="h-fit border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-6 sm:p-8 lg:col-span-4"
          >
            <h2 className="font-serif text-2xl text-[var(--lk-black)]">
              Order Summary
            </h2>
            <OrderSummaryRows summary={summary} totalLabel="Estimated Total" />
            <Link
              href="/checkout"
              className="mt-6 flex w-full items-center justify-center bg-[var(--lk-maroon)] py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/shop"
              className="mt-3 flex w-full items-center justify-center border border-[var(--lk-black)] py-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)] transition-colors hover:bg-[var(--lk-white)]"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
