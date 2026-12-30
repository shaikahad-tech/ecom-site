import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  RotateCcw,
  Scissors,
  Truck,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SparkleAccent } from "@/components/ui/SparkleAccent";
import { SwooshDivider } from "@/components/ui/SwooshDivider";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { CatalogShowcase } from "@/components/home/CatalogShowcase";

const DEPARTMENT_TILES = [
  {
    name: "Outerwear",
    count: PRODUCTS.filter((p) => p.category === "Outerwear").length,
    subtitle: "Wool overcoats & storm gabardine",
    image: "/images/v2/lk-outerwear-rack.jpg",
    href: "/shop?category=Outerwear",
  },
  {
    name: "Tailoring",
    count: PRODUCTS.filter((p) => p.category === "Tailoring").length,
    subtitle: "Barathea blazers & pleated trousers",
    image: "/images/v2/lk-ivory-trousers.jpg",
    href: "/shop?category=Tailoring",
  },
  {
    name: "Knitwear",
    count: PRODUCTS.filter((p) => p.category === "Knitwear").length,
    subtitle: "Mongolian cashmere & fine merino",
    image: "/images/v2/lk-cashmere-turtle.jpg",
    href: "/shop?category=Knitwear",
  },
  {
    name: "Accessories",
    count: PRODUCTS.filter((p) => p.category === "Accessories").length,
    subtitle: "Calfskin totes, belts & eyewear",
    image: "/images/v2/lk-sunglasses.jpg",
    href: "/shop?category=Accessories",
  },
];

const GUARANTEES = [
  {
    icon: Truck,
    title: "Complimentary Shipping",
    desc: "Express pan-India delivery above ₹15,000",
  },
  {
    icon: RotateCcw,
    title: "14-Day Easy Returns",
    desc: "Unworn pieces with original house tags",
  },
  {
    icon: Layers,
    title: "Natural Fibres Only",
    desc: "Virgin wool, cashmere, silk & calfskin",
  },
  {
    icon: Scissors,
    title: "Atelier Alterations",
    desc: "Private fittings in Mumbai, Delhi & Bengaluru",
  },
];

const CRAFT_PILLARS = [
  { title: "Grade-A Cashmere", detail: "12-gauge Inner Mongolian yarn, brushed lightly for warmth without bulk." },
  { title: "Horn & Corozo", detail: "Every button is turned from natural horn, corozo nut, or mother-of-pearl." },
  { title: "Numbered Batches", detail: "Produced in small atelier runs to preserve stitch tension and finish." },
  { title: "Floating Canvas", detail: "Unpadded horsehair chest construction for natural drape and movement." },
];

export default function HomePage() {
  // Zero overlap between New Arrivals (4) and Bestsellers (4)
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const newIds = new Set(newArrivals.map((p) => p.id));
  const bestsellers = PRODUCTS.filter(
    (p) => p.isBestseller && !newIds.has(p.id),
  ).slice(0, 4);

  return (
    <div className="bg-[var(--lk-grey-100)]">
      {/* Dense 12-Col Bento Hero */}
      <section className="mx-auto max-w-[1400px] px-4 pt-5 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="relative flex min-h-[420px] items-end overflow-hidden bg-[var(--lk-maroon-dark)] lg:col-span-8 lg:min-h-[520px]">
            <Image
              src="/images/v2/lk-hero-rack.jpg"
              alt="Curated LOWKEY neutral wool coats and knitwear arranged on a minimal rack"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover object-center opacity-85"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[var(--lk-maroon-dark)]/92 via-[var(--lk-maroon-dark)]/48 to-transparent"
            />
            <div className="on-maroon relative z-10 max-w-xl p-6 sm:p-10">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--lk-ivory)]/90">
                <SparkleAccent className="h-3 w-3" />
                <span>Collection 04 · Small Batch</span>
              </div>
              <h1 className="mt-3 font-serif text-4xl leading-[1.06] text-[var(--lk-ivory)] sm:text-5xl lg:text-6xl">
                Quiet form, enduring cloth.
              </h1>
              <p className="mt-3.5 max-w-md text-sm leading-relaxed text-[var(--lk-ivory)]/90">
                Architectural outerwear, soft-shouldered tailoring, and
                Mongolian cashmere engineered to outlast seasons.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2.5 bg-[var(--lk-ivory)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--lk-maroon)] transition-colors hover:bg-[var(--lk-white)]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
            <Link
              href="/shop?category=Tailoring"
              className="group relative flex min-h-[210px] items-end overflow-hidden bg-[var(--lk-black)] lg:min-h-[252px]"
            >
              <Image
                src="/images/v2/lk-blazer-sleeves.jpg"
                alt="Charcoal tailored wool suit jacket sleeves with horn buttons"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[var(--lk-black)]/85 via-[var(--lk-black)]/25 to-transparent"
              />
              <div className="relative z-10 p-5 text-[var(--lk-white)]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--lk-white)]/80">
                  Signature Suiting
                </p>
                <h2 className="mt-1 font-serif text-2xl">Tailoring</h2>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] underline underline-offset-4">
                  Shop Now
                </span>
              </div>
            </Link>

            <Link
              href="/shop?category=Accessories"
              className="group relative flex min-h-[210px] items-end overflow-hidden bg-[var(--lk-maroon-dark)] lg:min-h-[252px]"
            >
              <Image
                src="/images/v2/lk-oxblood-tote.jpg"
                alt="Oxblood full-grain calfskin structured tote bag on stone plinth"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[var(--lk-maroon-dark)]/85 via-[var(--lk-maroon-dark)]/20 to-transparent"
              />
              <div className="relative z-10 p-5 text-[var(--lk-ivory)]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--lk-ivory)]/80">
                  Italian Calfskin
                </p>
                <h2 className="mt-1 font-serif text-2xl">Leather Goods</h2>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] underline underline-offset-4">
                  Shop Now
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Service Guarantees Strip */}
      <section className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 border border-[var(--lk-grey-200)] bg-[var(--lk-white)] lg:grid-cols-4 lg:divide-x lg:divide-[var(--lk-grey-200)]">
          {GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 border-b border-r border-[var(--lk-grey-200)] p-4 last:border-r-0 lg:border-b-0 lg:border-r-0 lg:p-5"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--lk-maroon)]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--lk-black)]">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--lk-grey-500)]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Department Tiles */}
      <section className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between border-b border-[var(--lk-grey-200)] pb-3.5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
              Shop by Department
            </p>
            <h2 className="mt-1 font-serif text-3xl text-[var(--lk-black)]">
              The Wardrobe Pillars
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-maroon)] hover:underline"
          >
            View All ({PRODUCTS.length})
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {DEPARTMENT_TILES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex flex-col border border-[var(--lk-grey-200)] bg-[var(--lk-white)] transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--lk-grey-100)]">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <div>
                  <h3 className="font-serif text-xl text-[var(--lk-black)] group-hover:text-[var(--lk-maroon)]">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[var(--lk-grey-500)]">
                    {cat.subtitle}
                  </p>
                </div>
                <span className="shrink-0 bg-[var(--lk-grey-100)] px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--lk-grey-700)]">
                  {cat.count}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals (4 unique products, 4 distinct images) */}
      <section className="bg-[var(--lk-white)]">
        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex items-end justify-between border-b border-[var(--lk-grey-200)] pb-3.5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
                Just Landed
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[var(--lk-black)]">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-maroon)] hover:underline"
            >
              Shop New
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} eager />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Mid-Banner Split */}
      <section className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/shop?category=Knitwear"
            className="group relative flex min-h-[240px] items-end overflow-hidden bg-[var(--lk-maroon-dark)] p-6 sm:p-8"
          >
            <Image
              src="/images/v2/lk-knit-maroon-stack.jpg"
              alt="Folded oxblood, ivory, and camel wool knitwear stack"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-80 transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[var(--lk-maroon-dark)]/90 via-[var(--lk-maroon-dark)]/40 to-transparent"
            />
            <div className="relative z-10 text-[var(--lk-ivory)]">
              <p className="text-[10px] uppercase tracking-[0.22em]">
                Autumn Knitwear Edit
              </p>
              <h2 className="mt-1 font-serif text-3xl">
                Oxblood & Natural Cashmere
              </h2>
              <span className="mt-2 inline-block text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4">
                Explore Knitwear
              </span>
            </div>
          </Link>

          <Link
            href="/shop?category=Accessories"
            className="group relative flex min-h-[240px] items-end overflow-hidden bg-[var(--lk-black)] p-6 sm:p-8"
          >
            <Image
              src="/images/v2/lk-cardholder.jpg"
              alt="Black pebbled calfskin cardholder with contrast stitching"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-80 transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[var(--lk-black)]/90 via-[var(--lk-black)]/40 to-transparent"
            />
            <div className="relative z-10 text-[var(--lk-white)]">
              <p className="text-[10px] uppercase tracking-[0.22em]">
                Small Leather Goods
              </p>
              <h2 className="mt-1 font-serif text-3xl">
                Architectural Everyday Objects
              </h2>
              <span className="mt-2 inline-block text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4">
                Explore Accessories
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Bestsellers (4 distinct products, ZERO overlap with New Arrivals) */}
      <section className="bg-[var(--lk-white)]">
        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex items-end justify-between border-b border-[var(--lk-grey-200)] pb-3.5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
                House Signatures
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[var(--lk-black)]">
                Bestsellers
              </h2>
            </div>
            <Link
              href="/shop?sort=featured"
              className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-maroon)] hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Archive Showcase */}
      <CatalogShowcase />

      {/* Brand Story & Craftsmanship Specs */}
      <section className="on-maroon bg-[var(--lk-maroon)] text-[var(--lk-ivory)]">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--lk-maroon-dark)] lg:col-span-5 lg:aspect-[3/4]">
            <Image
              src="/images/v2/lk-atelier-bench.jpg"
              alt="LOWKEY tailoring workbench with merino wool bolts, horn buttons, and brass shears"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--lk-ivory)]/80">
              <SparkleAccent className="h-3 w-3" />
              <span>House Philosophy</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[var(--lk-ivory)] sm:text-5xl">
              Nothing louder than the fabric itself.
            </h2>
            <SwooshDivider className="mt-4 h-3 w-24 text-[var(--lk-ivory)]/60" />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--lk-ivory)]/85">
              LOWKEY rejects seasonal spectacle in favour of proportion, tactile
              weight, and quiet permanence.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CRAFT_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="border border-[var(--lk-ivory)]/20 bg-[var(--lk-maroon-dark)]/40 p-4"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lk-ivory)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--lk-ivory)]/80">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 border border-[var(--lk-ivory)]/60 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-ivory)] hover:text-[var(--lk-maroon)]"
              >
                Read the House Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Horizontal Newsletter Strip */}
      <section className="border-t border-[var(--lk-grey-200)] bg-[var(--lk-white)]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-lg">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--lk-maroon)]">
              <SparkleAccent className="h-3 w-3" />
              <span>Atelier Dispatch</span>
            </div>
            <h2 className="mt-1.5 font-serif text-2xl text-[var(--lk-black)] sm:text-3xl">
              Early access to small-batch releases.
            </h2>
            <p className="mt-1 text-xs text-[var(--lk-grey-500)]">
              Seasonal lookbooks and salon invitations in Mumbai, New Delhi, and
              Bengaluru.
            </p>
          </div>
          <div className="w-full lg:max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
