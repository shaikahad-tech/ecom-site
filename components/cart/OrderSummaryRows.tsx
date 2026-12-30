import type { CartSummary } from "@/lib/cart";
import { formatINR } from "@/lib/format";

export function OrderSummaryRows({
  summary,
  totalLabel = "Total",
}: {
  summary: CartSummary;
  totalLabel?: string;
}) {
  return (
    <dl className="mt-6 space-y-3 border-t border-[var(--lk-grey-200)] pt-6 text-sm">
      <div className="flex justify-between">
        <dt className="text-[var(--lk-grey-700)]">Subtotal</dt>
        <dd className="font-medium text-[var(--lk-black)]">
          {formatINR(summary.subtotal)}
        </dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-[var(--lk-grey-700)]">Express Shipping</dt>
        <dd className="font-medium text-[var(--lk-black)]">
          {summary.qualifiesForFreeShipping
            ? "Complimentary"
            : formatINR(summary.shippingFee)}
        </dd>
      </div>
      <div className="flex justify-between border-t border-[var(--lk-grey-200)] pt-4 text-base font-medium text-[var(--lk-black)]">
        <dt>{totalLabel}</dt>
        <dd>{formatINR(summary.total)}</dd>
      </div>
    </dl>
  );
}
