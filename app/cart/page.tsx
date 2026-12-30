import type { Metadata } from "next";
import { CartClient } from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review your selected LOWKEY pieces before demo checkout.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartClient />;
}
