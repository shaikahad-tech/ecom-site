import { FREE_SHIPPING_THRESHOLD_INR, type CartSummary } from "@/lib/cart";
import { formatINR } from "@/lib/format";

export function ShippingProgress({ summary }: { summary: CartSummary }) {
  return (
    <div className="border-b border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] px-6 py-3.5">
      <p className="text-xs tracking-wide text-[var(--lk-grey-700)]">
        {summary.subtotal === 0 ? (
          <>
            Complimentary express shipping on orders over{" "}
            <span className="font-medium text-[var(--lk-black)]">
              {formatINR(FREE_SHIPPING_THRESHOLD_INR)}
            </span>
            .
          </>
        ) : summary.qualifiesForFreeShipping ? (
          <span className="font-medium text-[var(--lk-maroon)]">
            Your order qualifies for complimentary express shipping.
          </span>
        ) : (
          <>
            Add{" "}
            <span className="font-medium text-[var(--lk-black)]">
              {formatINR(summary.amountRemainingForFreeShipping)}
            </span>{" "}
            more for complimentary express shipping.
          </>
        )}
      </p>
      <div
        className="mt-2 h-1 w-full bg-[var(--lk-grey-200)]"
        role="progressbar"
        aria-valuenow={summary.freeShippingProgressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Free shipping threshold progress"
      >
        <div
          className="h-full bg-[var(--lk-maroon)] transition-all duration-300 motion-reduce:transition-none"
          style={{ width: `${summary.freeShippingProgressPercent}%` }}
        />
      </div>
    </div>
  );
}
