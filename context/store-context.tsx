"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  MAX_COMPARE_ITEMS,
  MAX_ITEM_QUANTITY,
  MAX_RECENT_ITEMS,
} from "@/lib/config";
import {
  calculateCartSummary,
  isValidLineItem,
  lineItemKey,
  type CartSummary,
  type LineItem,
} from "@/lib/cart";
import type { FitProfile } from "@/lib/customize";
import { PRODUCTS } from "@/data/products";

interface StoreContextValue {
  cart: LineItem[];
  wishlist: string[];
  compareIds: string[];
  recentIds: string[];
  fitProfile: FitProfile | null;
  summary: CartSummary;
  isHydrated: boolean;
  isCartDrawerOpen: boolean;
  isCompareDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openCompareDrawer: () => void;
  closeCompareDrawer: () => void;
  addToCart: (item: Omit<LineItem, "quantity">, quantity?: number) => void;
  updateQuantity: (itemKey: string, quantity: number) => void;
  removeFromCart: (itemKey: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  isCompared: (productId: string) => boolean;
  recordView: (productId: string) => void;
  saveFitProfile: (profile: FitProfile | null) => void;
}

const STORE_EVENT = "lowkey-store-change";

function createStorageStore<T>(
  storageKey: string,
  emptyValue: T,
  parse: (raw: unknown) => T,
) {
  let cachedRaw: string | null = null;
  let cachedValue: T = emptyValue;

  return {
    getSnapshot(): T {
      if (typeof window === "undefined") return emptyValue;
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw === cachedRaw) return cachedValue;
        cachedRaw = raw;
        if (!raw) {
          cachedValue = emptyValue;
          return cachedValue;
        }
        const parsed: unknown = JSON.parse(raw);
        cachedValue = parse(parsed);
        return cachedValue;
      } catch {
        cachedValue = emptyValue;
        return emptyValue;
      }
    },
    write(next: T) {
      if (typeof window === "undefined") return;
      try {
        const raw = JSON.stringify(next);
        window.localStorage.setItem(storageKey, raw);
        cachedRaw = raw;
        cachedValue = next;
        window.dispatchEvent(new Event(STORE_EVENT));
      } catch {
        // Ignore storage quota / privacy-mode errors
      }
    },
  };
}

const parseStringArray = (raw: unknown): string[] =>
  Array.isArray(raw) ? raw.filter((id): id is string => typeof id === "string") : [];

const cartStore = createStorageStore<LineItem[]>(
  "lowkey_cart_v1",
  [],
  (raw) => (Array.isArray(raw) ? raw.filter(isValidLineItem) : []),
);
const wishlistStore = createStorageStore<string[]>("lowkey_wishlist_v1", [], parseStringArray);
const compareStore = createStorageStore<string[]>("lowkey_compare_v1", [], (raw) =>
  parseStringArray(raw).slice(0, MAX_COMPARE_ITEMS),
);
const recentStore = createStorageStore<string[]>("lowkey_recent_v1", [], (raw) =>
  parseStringArray(raw).slice(0, MAX_RECENT_ITEMS),
);
const fitStore = createStorageStore<FitProfile | null>("lowkey_fit_v1", null, (raw) => {
  if (!raw || typeof raw !== "object") return null;
  const v = raw as Record<string, unknown>;
  if (
    (v.fit === "house" || v.fit === "slim" || v.fit === "relaxed") &&
    (v.trouserBreak === "half" || v.trouserBreak === "no-break" || v.trouserBreak === "full")
  ) {
    return raw as FitProfile;
  }
  return null;
});

const EMPTY_CART: LineItem[] = [];
const EMPTY_IDS: string[] = [];

function subscribeStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(STORE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(STORE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

const subscribeHydration = () => () => {};

const StoreContext = createContext<StoreContextValue | null>(null);

function clampQty(qty: number): number {
  if (!Number.isFinite(qty)) return 1;
  return Math.min(MAX_ITEM_QUANTITY, Math.max(0, Math.floor(qty)));
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );
  const cart = useSyncExternalStore(subscribeStore, cartStore.getSnapshot, () => EMPTY_CART);
  const wishlist = useSyncExternalStore(subscribeStore, wishlistStore.getSnapshot, () => EMPTY_IDS);
  const compareIds = useSyncExternalStore(subscribeStore, compareStore.getSnapshot, () => EMPTY_IDS);
  const recentIds = useSyncExternalStore(subscribeStore, recentStore.getSnapshot, () => EMPTY_IDS);
  const fitProfile = useSyncExternalStore(subscribeStore, fitStore.getSnapshot, () => null);

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isCompareDrawerOpen, setIsCompareDrawerOpen] = useState(false);

  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);
  const openCompareDrawer = useCallback(() => setIsCompareDrawerOpen(true), []);
  const closeCompareDrawer = useCallback(() => setIsCompareDrawerOpen(false), []);

  const addToCart = useCallback(
    (item: Omit<LineItem, "quantity">, quantity = 1) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (product?.stockStatus === "out_of_stock") return;

      const safeQty = clampQty(quantity);
      if (safeQty <= 0) return;

      const key = lineItemKey(item);
      const prev = cartStore.getSnapshot();
      const idx = prev.findIndex((entry) => lineItemKey(entry) === key);

      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: clampQty(updated[idx].quantity + safeQty),
        };
        cartStore.write(updated);
      } else {
        cartStore.write([...prev, { ...item, quantity: safeQty }]);
      }
      setIsCartDrawerOpen(true);
    },
    [],
  );

  const updateQuantity = useCallback((itemKey: string, quantity: number) => {
    const prev = cartStore.getSnapshot();
    const safeQty = clampQty(quantity);
    if (safeQty <= 0) {
      cartStore.write(prev.filter((entry) => lineItemKey(entry) !== itemKey));
      return;
    }
    cartStore.write(
      prev.map((entry) =>
        lineItemKey(entry) === itemKey ? { ...entry, quantity: safeQty } : entry,
      ),
    );
  }, []);

  const removeFromCart = useCallback(
    (itemKey: string) => updateQuantity(itemKey, 0),
    [updateQuantity],
  );

  const clearCart = useCallback(() => cartStore.write([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    const prev = wishlistStore.getSnapshot();
    wishlistStore.write(
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const toggleCompare = useCallback((productId: string) => {
    const prev = compareStore.getSnapshot();
    if (prev.includes(productId)) {
      compareStore.write(prev.filter((id) => id !== productId));
      return;
    }
    if (prev.length >= MAX_COMPARE_ITEMS) {
      compareStore.write([...prev.slice(1), productId]);
      return;
    }
    compareStore.write([...prev, productId]);
  }, []);

  const clearCompare = useCallback(() => {
    compareStore.write([]);
    setIsCompareDrawerOpen(false);
  }, []);

  const isCompared = useCallback(
    (productId: string) => compareIds.includes(productId),
    [compareIds],
  );

  const recordView = useCallback((productId: string) => {
    const prev = recentStore.getSnapshot();
    const next = [productId, ...prev.filter((id) => id !== productId)].slice(
      0,
      MAX_RECENT_ITEMS,
    );
    recentStore.write(next);
  }, []);

  const saveFitProfile = useCallback((profile: FitProfile | null) => {
    fitStore.write(profile);
  }, []);

  const summary = useMemo(() => calculateCartSummary(cart), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      compareIds,
      recentIds,
      fitProfile,
      summary,
      isHydrated,
      isCartDrawerOpen,
      isCompareDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      openCompareDrawer,
      closeCompareDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleCompare,
      clearCompare,
      isCompared,
      recordView,
      saveFitProfile,
    }),
    [
      cart,
      wishlist,
      compareIds,
      recentIds,
      fitProfile,
      summary,
      isHydrated,
      isCartDrawerOpen,
      isCompareDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      openCompareDrawer,
      closeCompareDrawer,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleCompare,
      clearCompare,
      isCompared,
      recordView,
      saveFitProfile,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return ctx;
}
