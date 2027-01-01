"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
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
    <header className="sticky top-0 z-40 border-b border-[var(--lk-charcoal)]/10 bg-[var(--lk-white)]/80 text-[var(--lk-maroon)] backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 bg-[var(--lk-ivory)] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[var(--lk-maroon)]"
      >
        Skip to main content
      </a>

      <p className="bg-[var(--lk-maroon)]/92 py-2 text-center text-xs tracking-wide text-[var(--lk-white)] backdrop-blur-md">
        Complimentary shipping above ₹15,000 &nbsp; · &nbsp; 14-day returns
      </p>
      <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-3 sm:h-20 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        <nav aria-label="Main" className="flex items-center gap-5 xl:gap-8">
          <button type="button" onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation menu" className="grid size-10 place-items-center">
            <Menu size={22} aria-hidden="true" />
          </button>
          {SUBNAV_LINKS.slice(0, 3).map(({ href, label }) => (
            <Link key={href} href={href} className="hidden text-sm underline-offset-4 hover:underline lg:block">{label}</Link>
          ))}
        </nav>
        <Link href="/" aria-label="LOWKEY Home" className="font-serif text-3xl tracking-[0.13em] sm:text-4xl lg:text-[42px]">LOWKEY</Link>
        <div className="flex items-center justify-end gap-1 sm:gap-4 lg:gap-6">
          <div className="relative hidden w-48 xl:w-60 lg:block">
            <search>
              <form onSubmit={handleSearchSubmit} className="flex h-10 items-center border-b border-[var(--lk-grey-400)] focus-within:border-[var(--lk-maroon)]">
                <button type="submit" aria-label="Search" className="p-2"><Search size={19} aria-hidden="true" /></button>
                <label htmlFor="header-search" className="visually-hidden">
                  Search outerwear, tailoring, knitwear, and leather goods
                </label>
                <input
                  id="header-search"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  className="h-full min-w-0 w-full bg-transparent px-3 text-sm text-[var(--lk-black)] placeholder:text-[var(--lk-grey-500)] focus:outline-none"
                />
              </form>
            </search>

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute right-0 w-96 top-full z-50 border border-t-0 border-[var(--lk-grey-200)] bg-[var(--lk-white)] text-[var(--lk-black)] shadow-xl">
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
            <Link
              href="/search"
              aria-label="Search collection"
              className="grid size-9 place-items-center lg:hidden"
            >
              <Search className="size-5" aria-hidden="true" />
            </Link>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${isHydrated ? wishlist.length : 0} items)`}
              aria-current={pathname === "/wishlist" ? "page" : undefined}
              className="grid size-9 place-items-center"
            >
              <span className="relative inline-flex">
                <Heart className="size-5" aria-hidden="true" />
                {isHydrated && wishlist.length > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-[var(--lk-ivory)] px-1 text-[10px] font-semibold text-[var(--lk-maroon)]">
                    {wishlist.length}
                  </span>
                )}
              </span>
            </Link>

            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Open bag (${isHydrated ? summary.itemCount : 0} items)`}
              className="grid size-9 place-items-center"
            >
              <span className="relative inline-flex">
                <ShoppingBag className="size-5" aria-hidden="true" />
                {isHydrated && summary.itemCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-[var(--lk-ivory)] px-1 text-[10px] font-semibold text-[var(--lk-maroon)]">
                    {summary.itemCount}
                  </span>
                )}
              </span>
            </button>
        </div>
      </div>

      {/* Navigation Drawer */}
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
          <nav aria-label="All departments" className="flex-1 overflow-y-auto px-6 py-6">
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
