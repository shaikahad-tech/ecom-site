"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/store-context";
import { lineItemKey } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { ShippingProgress } from "@/components/cart/ShippingProgress";
import { QuantityStepper } from "@/components/cart/QuantityStepper";

export function CartDrawer() {
  const {
    cart,
    summary,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
  } = useStore();

  return (
    <ModalDialog
      open={isCartDrawerOpen}
      onClose={closeCartDrawer}
      ariaLabelledBy="cart-drawer-title"
      variant="drawer-right"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-[var(--lk-grey-200)] px-6 py-5">
          <h2
            id="cart-drawer-title"
            className="font-serif text-2xl tracking-wide text-[var(--lk-black)]"
          >
            Your Bag ({summary.itemCount})
          </h2>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close bag"
            className="inline-flex h-10 w-10 items-center justify-center text-[var(--lk-grey-700)] transition-colors hover:text-[var(--lk-black)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ShippingProgress summary={summary} />

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag
                className="mb-4 h-8 w-8 stroke-[1.25] text-[var(--lk-grey-500)]"
                aria-hidden="true"
              />
              <p className="font-serif text-xl text-[var(--lk-black)]">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[var(--lk-grey-500)]">
                Explore our current collection of outerwear, tailoring, knitwear,
                and leather goods.
              </p>
              <Link
                href="/shop"
                onClick={closeCartDrawer}
                className="mt-6 inline-flex items-center justify-center border border-[var(--lk-black)] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)] transition-colors hover:bg-[var(--lk-black)] hover:text-[var(--lk-white)]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--lk-grey-200)]">
              {cart.map((item) => {
                const key = lineItemKey(item);
                return (
                <li
                  key={key}
                  className="flex gap-4 py-5 first:pt-0"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCartDrawer}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative h-28 w-22 shrink-0 overflow-hidden bg-[var(--lk-grey-100)]"
                  >
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCartDrawer}
                          className="text-sm font-medium text-[var(--lk-black)] hover:text-[var(--lk-maroon)]"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-[var(--lk-grey-500)]">
                          {item.colour} · Size {item.size}
                        </p>
                        {item.monogram && (
                          <p className="mt-0.5 text-[11px] text-[var(--lk-maroon)]">
                            Monogram: {item.monogram.initials} ({item.monogram.finish})
                          </p>
                        )}
                        {item.gift?.giftBox && (
                          <p className="mt-0.5 text-[11px] text-[var(--lk-grey-700)]">
                            Gift Box{item.gift.noteText ? " + Note Card" : ""}
                          </p>
                        )}
                        {item.tailoring && (
                          <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--lk-maroon)]">
                            Bespoke · {item.tailoring.fit} fit
                            {item.tailoring.lapel ? ` · ${item.tailoring.lapel} lapel` : ""}
                            {item.tailoring.monogramInitials ? ` · ${item.tailoring.monogramInitials}` : ""}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[var(--lk-grey-500)] transition-colors hover:text-[var(--lk-maroon)]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <QuantityStepper
                        value={item.quantity}
                        label={item.name}
                        onChange={(qty) => updateQuantity(key, qty)}
                      />
                      <span className="text-sm font-medium text-[var(--lk-black)]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[var(--lk-grey-200)] bg-[var(--lk-white)] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--lk-grey-700)]">Subtotal</span>
              <span className="font-medium text-[var(--lk-black)]">
                {formatINR(summary.subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--lk-grey-500)]">
              Shipping and taxes calculated at checkout.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCartDrawer}
                className="inline-flex items-center justify-center border border-[var(--lk-black)] px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-black)] transition-colors hover:bg-[var(--lk-grey-100)]"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeCartDrawer}
                className="inline-flex items-center justify-center bg-[var(--lk-maroon)] px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </ModalDialog>
  );
}
