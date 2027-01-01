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
    image: "/images/v2/lk-blazer-sleeves.jpg",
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
    image: "/images/v2/lk-oxblood-tote.jpg",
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
    <div className="bg-[#f6f3ee]">
      {/* Hero Section */}
      <section className="on-dark relative flex min-h-[580px] items-center overflow-hidden bg-[var(--lk-charcoal)] text-[var(--lk-white)] md:min-h-[clamp(600px,76vh,800px)]">
        <Image
          src="/images/v2/lk-editorial-hero.jpg"
          alt="Tailored camel double-faced wool overcoat and dark charcoal trousers in a sunlit architectural gallery"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="lk-hero-drift object-cover object-[62%_30%]"
        />
        <div
          aria-hidden="true"
          className="lk-veil-hero pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-16 lg:px-24">
          <div className="max-w-xl">
            <p className="lk-hero-rise lk-delay-1 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-[var(--lk-ivory)]/90 [text-shadow:0_1px_16px_rgba(14,12,10,0.45)]">
              <span aria-hidden="true" className="h-px w-8 bg-[var(--lk-ivory)]/60" />
              <span>Autumn / Winter &nbsp; — &nbsp; Collection 04</span>
            </p>
            <h1 className="lk-hero-rise lk-delay-2 mt-6 font-serif text-6xl leading-[0.94] tracking-tight text-[var(--lk-ivory)] [text-shadow:0_4px_28px_rgba(14,12,10,0.42)] sm:text-8xl lg:text-[clamp(5.75rem,8vw,8.25rem)]">
              The Layering
              <br />
              <em>Edit</em>
            </h1>
            <p className="lk-hero-rise lk-delay-3 mt-6 max-w-sm text-pretty text-sm leading-relaxed text-[var(--lk-ivory)]/90 [text-shadow:0_1px_14px_rgba(14,12,10,0.45)] sm:text-base">
              Soft tailoring, wool coats and fine cashmere, made in small batches
              to wear together.
            </p>
            <div className="lk-hero-rise lk-delay-4 mt-9">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-6 border border-[var(--lk-ivory)]/80 bg-[var(--lk-ivory)]/95 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-charcoal)] backdrop-blur-sm transition-colors duration-300 hover:bg-[var(--lk-white)]"
              >
                <span>Shop collection</span>
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <Image
          src="/images/v2/lk-editorial-categories.jpg"
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          sizes="100vw"
          className="lk-parallax-bg pointer-events-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="lk-veil-stone pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          <div className="lk-reveal flex flex-wrap items-end justify-between gap-4 border-b border-[var(--lk-charcoal)]/15 pb-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
                Four Pillars
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[var(--lk-charcoal)] sm:text-5xl">
                Shop by Category
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-charcoal)] hover:text-[var(--lk-maroon)] hover:underline"
            >
              <span>View all</span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {DEPARTMENT_TILES.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="lk-reveal lk-panel-light group flex min-w-0 flex-col p-2.5 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.3)] transition-[transform,box-shadow,background-color] duration-300 motion-safe:hover:-translate-y-1 hover:bg-[var(--lk-white)]/94 hover:shadow-[0_18px_40px_-20px_rgba(28,25,23,0.36)] sm:p-3"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--lk-grey-100)]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3.5">
                  <div>
                    <h3 className="font-serif text-xl text-[var(--lk-black)] transition-colors group-hover:text-[var(--lk-maroon)]">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[var(--lk-grey-700)]">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="hidden shrink-0 border border-[var(--lk-charcoal)]/15 bg-[var(--lk-stone)]/75 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--lk-charcoal)] sm:block">
                    {cat.count}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals (4 unique products, 4 distinct images) */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <Image
          src="/images/v2/lk-editorial-arrivals.jpg"
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          sizes="100vw"
          className="lk-parallax-bg pointer-events-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="lk-veil-warm-grey pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="lk-reveal flex items-end justify-between border-b border-[var(--lk-charcoal)]/15 pb-3.5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
                Just Landed
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[var(--lk-black)] sm:text-4xl">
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
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                eager
                surface="translucent"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Mid-Banner Split */}
      <section className="bg-[#f6f3ee] py-10 lg:py-14">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <Link
              href="/shop?category=Knitwear"
              className="on-dark lk-reveal group relative flex min-h-[290px] items-end overflow-hidden bg-[var(--lk-espresso)] p-7 sm:min-h-[330px] sm:p-9"
            >
              <Image
                src="/images/v2/lk-knit-maroon-stack.jpg"
                alt="Folded oxblood, ivory, and camel wool knitwear stack"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-90 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[#241214]/88 via-[#2e1618]/44 to-[#241214]/10"
              />
              <div className="relative z-10 text-[var(--lk-ivory)]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--lk-ivory)]/85">
                  Autumn Knitwear Edit
                </p>
                <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl">
                  Oxblood & Natural Cashmere
                </h2>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4">
                  <span>Explore Knitwear</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>

            <Link
              href="/shop?category=Accessories"
              className="on-dark lk-reveal group relative flex min-h-[290px] items-end overflow-hidden bg-[var(--lk-charcoal)] p-7 sm:min-h-[330px] sm:p-9"
            >
              <Image
                src="/images/v2/lk-cardholder.jpg"
                alt="Black pebbled calfskin cardholder with contrast stitching"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-90 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[#161412]/88 via-[#1c1917]/42 to-[#161412]/10"
              />
              <div className="relative z-10 text-[var(--lk-white)]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--lk-ivory)]/85">
                  Small Leather Goods
                </p>
                <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl">
                  Architectural Everyday Objects
                </h2>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4">
                  <span>Explore Accessories</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Bestsellers (4 distinct products, ZERO overlap with New Arrivals) */}
      <section className="on-dark relative overflow-hidden bg-[var(--lk-olive-deep)] py-16 sm:py-20 lg:py-24">
        <Image
          src="/images/v2/lk-editorial-bestsellers.jpg"
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          sizes="100vw"
          className="lk-parallax-bg pointer-events-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="lk-veil-olive pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="lk-reveal flex items-end justify-between border-b border-[var(--lk-ivory)]/25 pb-3.5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-ivory)]/80">
                House Signatures
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[var(--lk-ivory)] sm:text-4xl">
                Bestsellers
              </h2>
            </div>
            <Link
              href="/shop?sort=featured"
              className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-ivory)] hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                surface="translucent-on-dark"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Archive Showcase */}
      <CatalogShowcase />

      {/* Brand Story & Craftsmanship Specs (House Philosophy) */}
      <section className="on-dark relative overflow-hidden bg-[var(--lk-espresso)] py-20 text-[var(--lk-ivory)] sm:py-24 lg:py-32">
        <Image
          src="/images/v2/lk-editorial-philosophy.jpg"
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          sizes="100vw"
          className="lk-parallax-bg pointer-events-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="lk-veil-espresso pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 mx-auto grid max-w-[1400px] items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lk-reveal lk-panel-dark p-7 sm:p-10 lg:col-span-6">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--lk-ivory)]/85">
              <SparkleAccent className="h-3 w-3" />
              <span>House Philosophy</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[var(--lk-ivory)] sm:text-5xl">
              Nothing louder than the fabric itself.
            </h2>
            <SwooshDivider className="mt-4 h-3 w-24 text-[var(--lk-ivory)]/65" />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--lk-ivory)]/90 sm:text-base">
              LOWKEY rejects seasonal spectacle in favour of proportion, tactile
              weight, and quiet permanence.
            </p>

            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 border border-[var(--lk-ivory)]/70 bg-[var(--lk-ivory)]/10 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors duration-300 hover:bg-[var(--lk-ivory)] hover:text-[var(--lk-charcoal)]"
              >
                <span>Read the House Story</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {CRAFT_PILLARS.map((item, idx) => (
              <div
                key={item.title}
                className="lk-reveal lk-panel-dark p-5 transition-colors duration-300 hover:bg-[#1c1512]/68 sm:p-6"
              >
                <span className="block text-[10px] font-medium tracking-[0.2em] text-[var(--lk-ivory)]/65">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lk-ivory)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--lk-ivory)]/85">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Guarantees Strip */}
      <section className="bg-[#f6f3ee] py-8 sm:py-10">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="lk-reveal lk-panel-light grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--lk-charcoal)]/12">
            {GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 border-b border-r border-[var(--lk-charcoal)]/10 p-4 last:border-r-0 lg:border-b-0 lg:border-r-0 lg:p-6"
                >
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--lk-maroon)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--lk-black)]">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--lk-grey-700)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact Horizontal Newsletter Strip */}
      <section className="border-t border-[var(--lk-grey-200)] bg-[#f6f3ee]">
        <div className="lk-reveal mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-14">
          <div className="max-w-lg">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--lk-maroon)]">
              <SparkleAccent className="h-3 w-3" />
              <span>Atelier Dispatch</span>
            </div>
            <h2 className="mt-1.5 font-serif text-2xl text-[var(--lk-black)] sm:text-3xl">
              Early access to small-batch releases.
            </h2>
            <p className="mt-1 text-xs text-[var(--lk-grey-700)]">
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
