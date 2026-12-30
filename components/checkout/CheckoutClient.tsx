"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useStore } from "@/context/store-context";
import { formatINR } from "@/lib/format";
import { generateOrderNumber, lineItemKey } from "@/lib/cart";
import {
  validateCheckoutForm,
  type CheckoutField,
  type CheckoutFormValues,
  type FieldErrors,
} from "@/lib/validation";
import { OrderSummaryRows } from "@/components/cart/OrderSummaryRows";

export const LAST_ORDER_KEY = "lowkey_last_order_v1";

const INITIAL_VALUES: CheckoutFormValues = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
};

export function CheckoutClient() {
  const router = useRouter();
  const { cart, summary, isHydrated, clearCart } = useStore();
  const [values, setValues] = useState<CheckoutFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors<CheckoutField>>({});
  const [submitting, setSubmitting] = useState(false);
  const submittedRef = useRef(false);

  const updateField = (field: CheckoutField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const errorProps = (field: CheckoutField) => ({
    "aria-invalid": errors[field] ? ("true" as const) : undefined,
    "aria-describedby": errors[field] ? `checkout-${field}-err` : undefined,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submittedRef.current) return;

    const nextErrors = validateCheckoutForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`checkout-${firstKey}`)?.focus();
      return;
    }

    submittedRef.current = true;
    setSubmitting(true);

    const order = {
      orderNumber: generateOrderNumber(),
      customerName: values.fullName.trim(),
      total: summary.total,
      itemCount: summary.itemCount,
    };

    try {
      window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
      // Fall back to reference query param only (no PII in URL)
    }

    router.push(`/checkout/confirmation?order=${encodeURIComponent(order.orderNumber)}`);
    clearCart();
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-96 animate-pulse bg-[var(--lk-grey-100)] motion-reduce:animate-none" />
      </div>
    );
  }

  if (cart.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl text-[var(--lk-black)]">
          Your bag is empty
        </h1>
        <p className="mt-3 text-sm text-[var(--lk-grey-700)]">
          Add pieces to your bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex bg-[var(--lk-maroon)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[var(--lk-grey-200)] pb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
          Checkout
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[var(--lk-black)]">
          Shipping & Demo Order
        </h1>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-8 lg:col-span-7"
        >
          <fieldset className="space-y-5">
            <legend className="font-serif text-2xl text-[var(--lk-black)]">
              Delivery Address
            </legend>
            <p className="text-xs text-[var(--lk-grey-500)]">
              Fields marked <span aria-hidden="true">*</span> are required.
            </p>

            <div>
              <label
                htmlFor="checkout-fullName"
                className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
              >
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="checkout-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={values.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                {...errorProps("fullName")}
                className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
              />
              {errors.fullName && (
                <p
                  id="checkout-fullName-err"
                  role="alert"
                  className="mt-1.5 text-xs text-[var(--lk-maroon)]"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
                >
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={values.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  {...errorProps("email")}
                  className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
                />
                {errors.email && (
                  <p
                    id="checkout-email-err"
                    role="alert"
                    className="mt-1.5 text-xs text-[var(--lk-maroon)]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
                >
                  Phone <span aria-hidden="true">*</span>
                </label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  {...errorProps("phone")}
                  className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
                />
                {errors.phone && (
                  <p
                    id="checkout-phone-err"
                    role="alert"
                    className="mt-1.5 text-xs text-[var(--lk-maroon)]"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
              >
                Street Address <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="checkout-address"
                name="address"
                rows={2}
                autoComplete="street-address"
                required
                value={values.address}
                onChange={(e) => updateField("address", e.target.value)}
                {...errorProps("address")}
                className="mt-2 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] p-4 text-base"
              />
              {errors.address && (
                <p
                  id="checkout-address-err"
                  role="alert"
                  className="mt-1.5 text-xs text-[var(--lk-maroon)]"
                >
                  {errors.address}
                </p>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="checkout-city"
                  className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
                >
                  City <span aria-hidden="true">*</span>
                </label>
                <input
                  id="checkout-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={values.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  {...errorProps("city")}
                  className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
                />
                {errors.city && (
                  <p
                    id="checkout-city-err"
                    role="alert"
                    className="mt-1.5 text-xs text-[var(--lk-maroon)]"
                  >
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-state"
                  className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
                >
                  State <span aria-hidden="true">*</span>
                </label>
                <input
                  id="checkout-state"
                  name="state"
                  type="text"
                  autoComplete="address-level1"
                  required
                  value={values.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  {...errorProps("state")}
                  className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
                />
                {errors.state && (
                  <p
                    id="checkout-state-err"
                    role="alert"
                    className="mt-1.5 text-xs text-[var(--lk-maroon)]"
                  >
                    {errors.state}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-postalCode"
                  className="block text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-700)]"
                >
                  PIN / Postal Code
                </label>
                <input
                  id="checkout-postalCode"
                  name="postalCode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  value={values.postalCode}
                  onChange={(e) => updateField("postalCode", e.target.value)}
                  {...errorProps("postalCode")}
                  className="mt-2 min-h-12 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-4 text-base"
                />
                {errors.postalCode && (
                  <p
                    id="checkout-postalCode-err"
                    role="alert"
                    className="mt-1.5 text-xs text-[var(--lk-maroon)]"
                  >
                    {errors.postalCode}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          <div className="border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--lk-maroon)]"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)]">
                  Demo Payment Mode
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--lk-grey-700)]">
                  This storefront is a technical-round demonstration. No card
                  details are collected and no real charge will be made.
                </p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[var(--lk-maroon)] py-4 text-xs font-medium uppercase tracking-[0.22em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)] disabled:opacity-60"
          >
            {submitting
              ? "Placing Demo Order..."
              : `Place Demo Order · ${formatINR(summary.total)}`}
          </button>
        </form>

        <aside
          aria-label="Order summary"
          className="h-fit border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-6 sm:p-8 lg:col-span-5"
        >
          <h2 className="font-serif text-2xl text-[var(--lk-black)]">
            Order Summary ({summary.itemCount})
          </h2>
          <ul className="mt-6 divide-y divide-[var(--lk-grey-200)]">
            {cart.map((item) => (
              <li
                key={lineItemKey(item)}
                className="flex items-center gap-4 py-4 first:pt-0"
              >
                <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[var(--lk-white)]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium text-[var(--lk-black)]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--lk-grey-500)]">
                    {item.colour} · {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-medium text-[var(--lk-black)]">
                  {formatINR(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <OrderSummaryRows summary={summary} />
        </aside>
      </div>
    </div>
  );
}
