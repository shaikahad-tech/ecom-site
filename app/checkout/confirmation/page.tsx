import { Suspense } from "react";
import type { Metadata } from "next";
import { ConfirmationClient } from "@/components/checkout/ConfirmationClient";

export const metadata: Metadata = {
  title: "Order Confirmation",
  description: "Your LOWKEY demo order confirmation reference.",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-20">
          <div className="h-64 animate-pulse bg-[var(--lk-grey-100)] motion-reduce:animate-none" />
        </div>
      }
    >
      <ConfirmationClient />
    </Suspense>
  );
}
