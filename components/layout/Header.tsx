"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { filterAndSortProducts } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { useStore } from "@/context/store-context";
import { ModalDialog } from "@/components/ui/ModalDialog";

const SUBNAV_LINKS = [
  { href: "/shop", label: "All Pieces" },
  { href: "/shop?sort=newest", label: "New Arrivals" },
  { href: "/shop?sort=featured", label: "Bestsellers" },
  ...CATEGORIES.map((c) => ({ href: `/shop?category=${c}`, label: c })),
  { href: "/shop?maxPrice=15000", label: "Under ₹15,000" },
  { href: "/about", label: "Brand Story" },
  { href: "/contact", label: "Ateliers" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { summary, wishlist, isHydrated, openCartDrawer } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return [];
    return filterAndSortProducts({ query: q }).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchFocused(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 bg-[var(--lk-ivory)] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[var(--lk-maroon)]"
      >
        Skip to main content
      </a>

      {/* Top Utility Bar */}
      <div className="on-maroon hidden bg-[var(--lk-maroon-dark)] text-[var(--lk-ivory)]/85 sm:block">
        <div className="mx-auto flex h-8 max-w-[1400px] items-center justify-between px-4 text-[11px] tracking-[0.14em] sm:px-6 lg:px-8">
          <p>
            Complimentary express shipping on orders above ₹15,000 · 14-day
            returns
          </p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Mumbai · New Delhi · Bengaluru
            </span>
            <span className="font-medium text-[var(--lk-ivory)]">INR ₹</span>
          </div>
        </div>
      </div>

      {/* Main E-Commerce Header */}
      <div className="on-maroon bg-[var(--lk-maroon)] text-[var(--lk-ivory)]">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:gap-8 lg:px-8">
          {/* Left: Hamburger + Logo */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center text-[var(--lk-ivory)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              href="/"
              aria-label="LOWKEY Home"
              className="flex shrink-0 items-center bg-[var(--lk-maroon)]"
            >
              <Image
                src="/lowkey-logo.jpg"
                alt="LOWKEY"
                width={150}
                height={100}
                loading="eager"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>
          </div>

          {/* Center: Inline Instant Search Bar */}
          <div className="relative hidden max-w-2xl flex-1 md:block">
            <search>
              <form
                onSubmit={handleSearchSubmit}
                className="flex h-10 items-center bg-[var(--lk-white)] text-[var(--lk-black)]"
              >
                <label htmlFor="header-search" className="visually-hidden">
                  Search outerwear, tailoring, knitwear, and leather goods
                </label>
                <Search
                  className="ml-3.5 h-4 w-4 shrink-0 text-[var(--lk-grey-500)]"
                  aria-hidden="true"
                />
                <input
                  id="header-search"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search coats, cashmere, trousers, leather goods..."
                  className="h-full w-full bg-transparent px-3 text-sm text-[var(--lk-black)] placeholder:text-[var(--lk-grey-500)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-full shrink-0 bg-[var(--lk-black)] px-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--lk-white)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
                >
                  Search
                </button>
              </form>
            </search>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute inset-x-0 top-full z-50 border border-t-0 border-[var(--lk-grey-200)] bg-[var(--lk-white)] text-[var(--lk-black)] shadow-xl">
                {suggestions.length === 0 ? (
                  <p className="px-4 py-4 text-sm text-[var(--lk-grey-500)]">
                    No pieces found for &ldquo;{searchQuery.trim()}&rdquo;.
                  </p>
                ) : (
                  <ul className="divide-y divide-[var(--lk-grey-200)]">
                    {suggestions.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/product/${p.slug}`}
                          onClick={() => {
                            setSearchFocused(false);
                            setSearchQuery("");
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--lk-grey-100)]"
                        >
                          <div className="relative h-12 w-9 shrink-0 overflow-hidden bg-[var(--lk-grey-100)]">
                            <Image
                              src={p.images[0]}
                              alt=""
                              fill
                              sizes="36px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">
                              {p.name}
                            </p>
                            <p className="text-xs text-[var(--lk-grey-500)]">
                              {p.category} · {p.specLine}
                            </p>
                          </div>
                          <span className="shrink-0 text-sm font-medium">
                            {formatINR(p.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li className="bg-[var(--lk-grey-100)] px-4 py-2 text-center">
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--lk-maroon)] hover:underline"
                      >
                        View all results for &ldquo;{searchQuery.trim()}&rdquo;
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right: Structured Utility Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-5">
            <Link
              href="/search"
              aria-label="Search collection"
              className="inline-flex h-10 w-10 items-center justify-center text-[var(--lk-ivory)] md:hidden"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </Link>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${isHydrated ? wishlist.length : 0} items)`}
              aria-current={pathname === "/wishlist" ? "page" : undefined}
              className="relative inline-flex items-center gap-2 px-1 py-2 text-[var(--lk-ivory)]/90 transition-colors hover:text-[var(--lk-ivory)]"
            >
              <span className="relative inline-flex">
                <Heart className="h-[18px] w-[18px]" aria-hidden="true" />
                {isHydrated && wishlist.length > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-[var(--lk-ivory)] px-1 text-[10px] font-semibold text-[var(--lk-maroon)]">
                    {wishlist.length}
                  </span>
                )}
              </span>
              <span className="hidden text-xs uppercase tracking-[0.14em] lg:inline">
                Saved
              </span>
            </Link>

            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Open bag (${isHydrated ? summary.itemCount : 0} items)`}
              className="relative inline-flex items-center gap-2.5 border border-[var(--lk-ivory)]/35 bg-[var(--lk-maroon-dark)]/40 px-3 py-2 text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
            >
              <span className="relative inline-flex">
                <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
                {isHydrated && summary.itemCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-[var(--lk-ivory)] px-1 text-[10px] font-semibold text-[var(--lk-maroon)]">
                    {summary.itemCount}
                  </span>
                )}
              </span>
              <span className="hidden text-xs font-medium tracking-[0.12em] sm:inline">
                {isHydrated && summary.subtotal > 0
                  ? formatINR(summary.subtotal)
                  : "BAG"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Organized Category Navigation Strip */}
      <nav
        aria-label="Category departments"
        className="border-b border-[var(--lk-grey-200)] bg-[var(--lk-white)]"
      >
        <div className="mx-auto flex h-11 max-w-[1400px] items-center gap-4 overflow-x-auto px-4 sm:px-6 lg:justify-between lg:px-8">
          <ul className="flex shrink-0 items-center gap-5">
            {SUBNAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href} className="shrink-0">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap text-xs font-medium uppercase tracking-[0.14em] transition-colors hover:text-[var(--lk-maroon)] ${
                      active
                        ? "text-[var(--lk-maroon)] underline decoration-2 underline-offset-[10px]"
                        : "text-[var(--lk-grey-700)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <span className="hidden shrink-0 text-[11px] uppercase tracking-[0.16em] text-[var(--lk-grey-500)] xl:inline">
            Small-Batch · Natural Fibres
          </span>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <ModalDialog
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        ariaLabelledBy="mobile-nav-title"
        variant="drawer-left"
      >
        <div className="on-maroon flex h-full flex-col bg-[var(--lk-maroon)] text-[var(--lk-ivory)]">
          <div className="flex items-center justify-between border-b border-[var(--lk-maroon-dark)] px-6 py-5">
            <h2
              id="mobile-nav-title"
              className="font-serif text-xl tracking-[0.2em]"
            >
              LOWKEY
            </h2>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center text-[var(--lk-ivory)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
            <ul className="divide-y divide-[var(--lk-ivory)]/10">
              {SUBNAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3.5 text-sm uppercase tracking-[0.16em] text-[var(--lk-ivory)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3.5 text-sm uppercase tracking-[0.16em] text-[var(--lk-ivory)]/80"
                >
                  Shopping Bag ({isHydrated ? summary.itemCount : 0})
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </ModalDialog>
    </header>
  );
}
