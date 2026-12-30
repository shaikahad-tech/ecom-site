"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { formatINR } from "@/lib/format";
import { SparkleAccent } from "@/components/ui/SparkleAccent";
import { LAST_ORDER_KEY } from "@/components/checkout/CheckoutClient";

interface DemoOrderRecord {
  orderNumber: string;
  customerName: string;
  total: number;
  itemCount: number;
}

let cachedRaw: string | null = null;
let cachedOrder: DemoOrderRecord | null = null;

function getOrderSnapshot(): DemoOrderRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(LAST_ORDER_KEY);
    if (raw === cachedRaw) return cachedOrder;
    cachedRaw = raw;
    if (!raw) {
      cachedOrder = null;
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      typeof (parsed as DemoOrderRecord).orderNumber === "string" &&
      typeof (parsed as DemoOrderRecord).customerName === "string" &&
      typeof (parsed as DemoOrderRecord).total === "number"
    ) {
      cachedOrder = parsed as DemoOrderRecord;
      return cachedOrder;
    }
    cachedOrder = null;
    return null;
  } catch {
    cachedOrder = null;
    return null;
  }
}

const subscribeNoop = () => () => {};

export function ConfirmationClient() {
  const params = useSearchParams();
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const storedOrder = useSyncExternalStore(
    subscribeNoop,
    getOrderSnapshot,
    () => null,
  );

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20">
        <div className="h-64 animate-pulse bg-[var(--lk-grey-100)] motion-reduce:animate-none" />
      </div>
    );
  }

  const orderParam = params.get("order");
  const matchedOrder =
    storedOrder && (!orderParam || storedOrder.orderNumber === orderParam)
      ? storedOrder
      : null;

  if (!matchedOrder && !orderParam) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl text-[var(--lk-black)]">
          No recent order found
        </h1>
        <p className="mt-3 text-sm text-[var(--lk-grey-700)]">
          Place a demo order from checkout to view an order confirmation.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex bg-[var(--lk-maroon)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)]"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  const orderNumber = matchedOrder?.orderNumber ?? orderParam ?? "";

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <CheckCircle2
        className="mx-auto h-10 w-10 stroke-[1.25] text-[var(--lk-maroon)]"
        aria-hidden="true"
      />
      <div className="mt-4 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
        <SparkleAccent className="h-3 w-3 text-[var(--lk-maroon)]" />
        <span>Demo Order Confirmed</span>
      </div>
      <h1 className="mt-3 font-serif text-4xl text-[var(--lk-black)] sm:text-5xl">
        {matchedOrder
          ? `Thank you, ${matchedOrder.customerName}.`
          : "Order confirmed."}
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[var(--lk-grey-700)]">
        Your demonstration order has been recorded. No payment was processed.
      </p>

      <div className="mt-10 border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-8 text-left">
        <dl className="space-y-4 text-sm">
          <div className="flex justify-between border-b border-[var(--lk-grey-200)] pb-3">
            <dt className="text-[var(--lk-grey-500)]">Order Reference</dt>
            <dd className="font-medium tracking-wider text-[var(--lk-black)]">
              {orderNumber}
            </dd>
          </div>
          {matchedOrder && matchedOrder.total > 0 && (
            <div className="flex justify-between">
              <dt className="text-[var(--lk-grey-500)]">Demo Total</dt>
              <dd className="font-medium text-[var(--lk-black)]">
                {formatINR(matchedOrder.total)}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="bg-[var(--lk-maroon)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="border border-[var(--lk-black)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-black)] transition-colors hover:bg-[var(--lk-grey-100)]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
