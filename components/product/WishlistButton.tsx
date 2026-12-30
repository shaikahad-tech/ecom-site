"use client";

import { Heart } from "lucide-react";
import { useStore } from "@/context/store-context";

export function WishlistButton({
  productId,
  productName,
  variant = "icon",
}: {
  productId: string;
  productName: string;
  variant?: "icon" | "outlined";
}) {
  const { isWishlisted, toggleWishlist, isHydrated } = useStore();
  const saved = isHydrated && isWishlisted(productId);

  const classes =
    variant === "outlined"
      ? "inline-flex h-12 w-full items-center justify-center border border-[var(--lk-grey-400)] text-[var(--lk-black)] transition-colors hover:border-[var(--lk-black)] sm:w-12"
      : "absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-[var(--lk-white)]/92 text-[var(--lk-black)] transition-colors hover:bg-[var(--lk-white)]";

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(productId)}
      aria-label={
        saved
          ? `Remove ${productName} from wishlist`
          : `Save ${productName} to wishlist`
      }
      aria-pressed={saved}
      className={classes}
    >
      <Heart
        className={`h-4 w-4 ${
          saved ? "fill-[var(--lk-maroon)] text-[var(--lk-maroon)]" : ""
        }`}
        aria-hidden="true"
      />
    </button>
  );
}
