import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/data/products";
import { SparkleAccent } from "@/components/ui/SparkleAccent";
import { SwooshDivider } from "@/components/ui/SwooshDivider";

const FOOTER_COLUMNS = [
  {
    heading: "Shop",
    links: [
      { href: "/shop", label: "All Pieces (20)" },
      { href: "/shop?sort=newest", label: "New Arrivals" },
      { href: "/shop?sort=featured", label: "Bestsellers" },
      ...CATEGORIES.map((c) => ({
        href: `/shop?category=${c}`,
        label: c,
      })),
    ],
  },
  {
    heading: "Client Care",
    links: [
      { href: "/cart", label: "Shopping Bag" },
      { href: "/checkout", label: "Checkout (Demo)" },
      { href: "/wishlist", label: "Saved Wishlist" },
      { href: "/search", label: "Search Catalog" },
      { href: "/contact", label: "Returns & Exchanges" },
    ],
  },
  {
    heading: "The House",
    links: [
      { href: "/about", label: "Brand Story" },
      { href: "/about", label: "Material Standards" },
      { href: "/contact", label: "Private Appointments" },
      { href: "/sitemap.xml", label: "Sitemap" },
    ],
  },
];

const ATELIERS = [
  { city: "Mumbai", addr: "Kala Ghoda, Fort · Tue–Sun, 11–20" },
  { city: "New Delhi", addr: "Mehrauli · Tue–Sun, 11–19:30" },
  { city: "Bengaluru", addr: "Lavelle Road · Tue–Sun, 11–20" },
];

export function Footer() {
  return (
    <footer className="on-maroon border-t border-[var(--lk-maroon-dark)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href="/" aria-label="LOWKEY Home" className="inline-block">
              <Image
                src="/lowkey-logo.jpg"
                alt="LOWKEY"
                width={168}
                height={112}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-[var(--lk-ivory)]/80">
              Architectural garments and leather goods produced in small batches
              from natural fibres.
            </p>
            <div className="mt-4 flex items-center gap-3 text-[var(--lk-ivory)]/60">
              <SwooshDivider className="h-3 w-20" />
              <SparkleAccent className="h-3 w-3" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-9">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--lk-ivory)]/70">
                  {col.heading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={`${col.heading}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-[var(--lk-ivory)]/90 transition-colors hover:text-[var(--lk-ivory)] hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--lk-ivory)]/70">
                Ateliers & Hours
              </h2>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed">
                {ATELIERS.map((a) => (
                  <li key={a.city}>
                    <p className="font-medium text-[var(--lk-ivory)]">
                      {a.city}
                    </p>
                    <p className="text-[var(--lk-ivory)]/75">{a.addr}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--lk-ivory)]/15 pt-6 text-xs text-[var(--lk-ivory)]/75 sm:flex-row sm:items-center">
          <p>© 2026 LOWKEY. All rights reserved. Prices in INR (₹).</p>
          <p>
            Technical-round demo storefront · No real payments collected
          </p>
        </div>
      </div>
    </footer>
  );
}
