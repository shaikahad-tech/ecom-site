import type { GiftSpec, MonogramSpec, TailoringConfig } from "./customize";

export const FREE_SHIPPING_THRESHOLD_INR = 15000;
const STANDARD_SHIPPING_INR = 450;

export interface LineItem {
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  size: string;
  colour: string;
  quantity: number;
  tailoring?: TailoringConfig;
  monogram?: MonogramSpec;
  gift?: GiftSpec;
  customizationFee?: number;
}

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  qualifiesForFreeShipping: boolean;
  amountRemainingForFreeShipping: number;
  freeShippingProgressPercent: number;
}

export function lineItemKey(
  item: Pick<
    LineItem,
    "productId" | "size" | "colour" | "tailoring" | "monogram" | "gift"
  >,
): string {
  const customParts = [
    item.tailoring ? JSON.stringify(item.tailoring) : "",
    item.monogram
      ? `${item.monogram.initials}|${item.monogram.finish}|${item.monogram.font}|${item.monogram.placement}`
      : "",
    item.gift
      ? `${item.gift.giftBox ? "box" : "nobox"}|${item.gift.noteText}`
      : "",
  ]
    .filter(Boolean)
    .join("~~");

  return customParts
    ? `${item.productId}::${item.size}::${item.colour}::${customParts}`
    : `${item.productId}::${item.size}::${item.colour}`;
}

export function isValidLineItem(value: unknown): value is LineItem {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.productId === "string" &&
    typeof v.name === "string" &&
    typeof v.slug === "string" &&
    typeof v.price === "number" &&
    Number.isFinite(v.price) &&
    v.price >= 0 &&
    typeof v.image === "string" &&
    typeof v.size === "string" &&
    typeof v.colour === "string" &&
    typeof v.quantity === "number" &&
    Number.isInteger(v.quantity) &&
    v.quantity > 0
  );
}

function clampNonNegative(n: number): number {
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function calculateCartSummary(items: readonly LineItem[]): CartSummary {
  let itemCount = 0;
  let subtotal = 0;

  for (const item of items) {
    const qty = Math.floor(clampNonNegative(item.quantity));
    const unitPrice = clampNonNegative(item.price);
    itemCount += qty;
    subtotal += unitPrice * qty;
  }

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_INR;
  const shippingFee =
    subtotal === 0 || qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_INR;
  const total = subtotal + shippingFee;
  const amountRemainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_INR - subtotal,
  );
  const freeShippingProgressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD_INR) * 100),
  );

  return {
    itemCount,
    subtotal,
    shippingFee,
    total,
    qualifiesForFreeShipping,
    amountRemainingForFreeShipping,
    freeShippingProgressPercent,
  };
}

export function generateOrderNumber(seed?: number): string {
  const year = new Date().getFullYear();
  const suffix =
    typeof seed === "number"
      ? String(Math.abs(Math.floor(seed)) % 10000).padStart(4, "0")
      : String(Math.floor(1000 + Math.random() * 9000));
  return `LK-${year}-${suffix}`;
}
