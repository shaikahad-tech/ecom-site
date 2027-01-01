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
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { CatalogShowcase } from "@/components/home/CatalogShowcase";
import { MotionChoreographer } from "@/components/home/MotionChoreographer";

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
  {
    title: "Grade-A Cashmere",
    detail:
      "12-gauge Inner Mongolian yarn, brushed lightly for warmth without bulk.",
  },
  {
    title: "Horn & Corozo",
    detail:
      "Every button is turned from natural horn, corozo nut, or mother-of-pearl.",
  },
  {
    title: "Numbered Batches",
    detail:
      "Produced in small atelier runs to preserve stitch tension and finish.",
  },
  {
    title: "Floating Canvas",
    detail:
      "Unpadded horsehair chest construction for natural drape and movement.",
  },
];

function BackboardArcs() {
  return (
    <svg
      aria-hidden="true"
      data-lk-arc=""
      viewBox="0 0 1440 900"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle cx="-120" cy="480" r="460" stroke="#faf6ef" strokeWidth="1" />
      <circle cx="1540" cy="420" r="520" stroke="#faf6ef" strokeWidth="1" />
    </svg>
  );
}

export default function HomePage() {
  // Zero overlap between New Arrivals (4) and Bestsellers (4)
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const newIds = new Set(newArrivals.map((p) => p.id));
  const bestsellers = PRODUCTS.filter(
    (p) => p.isBestseller && !newIds.has(p.id),
  ).slice(0, 4);

  return (
    <div className="bg-[var(--lk-white)]">
      <MotionChoreographer />

      {/* Hero — open editorial typography directly over still sunlit gallery */}
      <section
        data-lk-hero-stage=""
        className="lk-still-section on-dark bg-[var(--lk-charcoal)] text-[var(--lk-ivory)]"
      >
        <div className="lk-still-backdrop">
          <Image
            src="/images/v2/lk-editorial-hero.jpg"
            alt="Sculptural bronze valet stand and travertine plinth displaying a camel wool overcoat, charcoal blazer, and ivory cashmere knit in a sunlit limestone gallery"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="lk-veil-hero pointer-events-none absolute inset-0"
          />
        </div>

        <div className="lk-still-content py-20">
          <div
            data-lk-hero-board=""
            className="mx-auto w-full max-w-[1440px] px-6 sm:px-16 lg:px-24"
          >
            <div className="max-w-xl">
              <p className="lk-hero-rise lk-delay-1 text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--lk-ivory)]/92 [text-shadow:0_2px_14px_rgba(14,12,10,0.45)]">
                Autumn / Winter &nbsp; — &nbsp; Collection 04
              </p>
              <h1 className="mt-5 font-serif text-6xl leading-[0.94] tracking-tight text-[var(--lk-ivory)] [text-shadow:0_6px_30px_rgba(14,12,10,0.45)] sm:text-8xl lg:text-[clamp(5.75rem,8vw,8.25rem)]">
                <span className="lk-hero-mask">
                  <span className="lk-hero-line lk-delay-2">The Layering</span>
                </span>
                <span className="lk-hero-mask">
                  <em className="lk-hero-line lk-delay-3">Edit</em>
                </span>
              </h1>
              <p className="lk-hero-rise lk-delay-4 mt-6 max-w-sm text-pretty text-base leading-relaxed text-[var(--lk-ivory)]/92 [text-shadow:0_2px_16px_rgba(14,12,10,0.48)] sm:text-lg">
                Soft tailoring, wool coats and fine cashmere, made in small
                batches to wear together.
              </p>
              <div className="lk-hero-rise lk-delay-5 mt-9">
                <Link
                  href="/shop"
                  className="lk-btn-sheen group inline-flex items-center gap-6 bg-[var(--lk-ivory)]/94 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-charcoal)] backdrop-blur-sm transition-colors hover:bg-[var(--lk-white)]"
                >
                  <span>Shop collection</span>
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="h-6 bg-[var(--lk-white)] sm:h-10" />

      {/* Shop by Category — frosted cards directly over open still showroom */}
      <section data-lk-stage="" className="lk-still-section bg-[#e9e3db]">
        <div className="lk-still-backdrop">
          <Image
            src="/images/v2/lk-editorial-categories.jpg"
            alt=""
            aria-hidden="true"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="lk-veil-stone pointer-events-none absolute inset-0"
          />
        </div>

        <div className="lk-still-content py-20 sm:py-24">
          <div
            data-lk-board=""
            className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-12"
          >
            <div
              data-lk-reveal=""
              className="flex flex-wrap items-end justify-between gap-4 pb-4"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
                  Four Pillars
                </p>
                <h2
                  data-lk-reveal="mask"
                  data-lk-delay="1"
                  className="mt-1 font-serif text-3xl text-[var(--lk-charcoal)] sm:text-5xl"
                >
                  <span className="lk-mask-inner">Shop by Category</span>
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
            <div
              aria-hidden="true"
              data-lk-reveal="rule"
              className="h-px w-full bg-[var(--lk-charcoal)]/20"
            />

            <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {DEPARTMENT_TILES.map((cat, idx) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  data-lk-reveal=""
                  data-lk-delay={String(idx + 1)}
                  className="group flex min-w-0 flex-col border border-[var(--lk-white)]/70 bg-[var(--lk-white)]/82 p-2 shadow-[0_14px_34px_-22px_rgba(20,16,14,0.3)] backdrop-blur-md transition-[transform,box-shadow,background-color] duration-500 ease-out hover:bg-[var(--lk-white)]/94 hover:shadow-[0_20px_42px_-20px_rgba(20,16,14,0.4)] motion-safe:hover:-translate-y-1.5 sm:p-2.5"
                >
                  <div
                    data-lk-reveal="curtain"
                    data-lk-delay={String(idx + 1)}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--lk-grey-100)]"
                  >
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3">
                    <div>
                      <h3 className="font-serif text-xl text-[var(--lk-black)] transition-colors group-hover:text-[var(--lk-maroon)]">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-[var(--lk-grey-700)]">
                        {cat.subtitle}
                      </p>
                    </div>
                    <span className="hidden shrink-0 bg-[var(--lk-grey-100)]/90 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--lk-grey-700)] sm:block">
                      {cat.count}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals — crisp white canvas */}
      <section className="relative z-10 bg-[var(--lk-white)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            data-lk-reveal=""
            className="flex items-end justify-between pb-3.5"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
                Just Landed
              </p>
              <h2
                data-lk-reveal="mask"
                data-lk-delay="1"
                className="mt-1 font-serif text-3xl text-[var(--lk-black)] sm:text-4xl"
              >
                <span className="lk-mask-inner">New Arrivals</span>
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-maroon)] hover:underline"
            >
              Shop New
            </Link>
          </div>
          <div
            aria-hidden="true"
            data-lk-reveal="rule"
            className="h-px w-full bg-[var(--lk-grey-200)]"
          />
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((product, idx) => (
              <div
                key={product.id}
                data-lk-reveal=""
                data-lk-delay={String(idx + 1)}
              >
                <ProductCard product={product} eager />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Mid-Banner Split — crisp white ground */}
      <section className="relative z-10 bg-[var(--lk-white)] pb-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <Link
              href="/shop?category=Knitwear"
              data-lk-reveal="curtain"
              data-lk-delay="1"
              className="on-dark group relative flex min-h-[290px] items-end overflow-hidden bg-[var(--lk-maroon-dark)] p-7 sm:min-h-[330px] sm:p-9"
            >
              <Image
                src="/images/v2/lk-knit-maroon-stack.jpg"
                alt="Folded oxblood, ivory, and camel wool knitwear stack"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-85 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[var(--lk-maroon-dark)]/90 via-[var(--lk-maroon-dark)]/35 to-transparent"
              />
              <div className="relative z-10 text-[var(--lk-ivory)]">
                <p className="text-[10px] uppercase tracking-[0.22em]">
                  Autumn Knitwear Edit
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl">
                  Oxblood & Natural Cashmere
                </h2>
                <span className="mt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4">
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
              data-lk-reveal="curtain"
              data-lk-delay="2"
              className="on-dark group relative flex min-h-[290px] items-end overflow-hidden bg-[var(--lk-black)] p-7 sm:min-h-[330px] sm:p-9"
            >
              <Image
                src="/images/v2/lk-cardholder.jpg"
                alt="Black pebbled calfskin cardholder with contrast stitching"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-85 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[var(--lk-black)]/90 via-[var(--lk-black)]/35 to-transparent"
              />
              <div className="relative z-10 text-[var(--lk-white)]">
                <p className="text-[10px] uppercase tracking-[0.22em]">
                  Small Leather Goods
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl">
                  Architectural Everyday Objects
                </h2>
                <span className="mt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] underline underline-offset-4">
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

      {/* Bestsellers — translucent ivory cards directly over open still dark-olive salon */}
      <section
        data-lk-stage=""
        className="lk-still-section on-dark bg-[var(--lk-olive-deep)]"
      >
        <div className="lk-still-backdrop">
          <Image
            src="/images/v2/lk-editorial-bestsellers.jpg"
            alt=""
            aria-hidden="true"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="lk-veil-olive pointer-events-none absolute inset-0"
          />
        </div>

        <div className="lk-still-content py-20 sm:py-24">
          <div
            data-lk-board=""
            className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8"
          >
            <div
              data-lk-reveal=""
              className="flex items-end justify-between pb-4"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-ivory)]/88 [text-shadow:0_1px_12px_rgba(10,12,8,0.45)]">
                  House Signatures
                </p>
                <h2
                  data-lk-reveal="mask"
                  data-lk-delay="1"
                  className="mt-1 font-serif text-3xl text-[var(--lk-ivory)] [text-shadow:0_2px_18px_rgba(10,12,8,0.45)] sm:text-5xl"
                >
                  <span className="lk-mask-inner">Bestsellers</span>
                </h2>
              </div>
              <Link
                href="/shop?sort=featured"
                className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-ivory)] [text-shadow:0_1px_12px_rgba(10,12,8,0.45)] hover:underline"
              >
                View All
              </Link>
            </div>
            <div
              aria-hidden="true"
              data-lk-reveal="rule"
              className="h-px w-full bg-[var(--lk-ivory)]/35"
            />
            <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {bestsellers.map((product, idx) => (
                <div
                  key={product.id}
                  data-lk-reveal=""
                  data-lk-delay={String(idx + 1)}
                >
                  <ProductCard
                    product={product}
                    surface="translucent-on-dark"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Archive Showcase — crisp white canvas */}
      <CatalogShowcase />

      {/* House Philosophy — translucent oxblood glass statement panel over still atelier */}
      <section
        data-lk-stage=""
        className="lk-still-section on-dark bg-[var(--lk-maroon-dark)] text-[var(--lk-ivory)]"
      >
        <div className="lk-still-backdrop">
          <Image
            src="/images/v2/lk-editorial-philosophy.jpg"
            alt=""
            aria-hidden="true"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="lk-veil-oxblood pointer-events-none absolute inset-0"
          />
          <BackboardArcs />
        </div>

        <div className="lk-still-content px-5 py-24 sm:px-10 lg:px-16">
          <div
            data-lk-board=""
            className="lk-statement-panel mx-auto w-full max-w-[1060px] px-8 py-12 sm:px-14 sm:py-16 lg:px-20 lg:py-20"
          >
            <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--lk-ivory)]/80">
              <SparkleAccent className="h-3 w-3" />
              <span>House Philosophy</span>
            </p>
            <h2
              data-lk-reveal="mask"
              data-lk-delay="1"
              className="mt-5 font-serif text-3xl leading-[1.18] text-[var(--lk-ivory)] sm:text-5xl lg:text-[3.4rem]"
            >
              <span className="lk-mask-inner">
                Nothing louder than the fabric itself.
              </span>
            </h2>
            <p
              data-lk-reveal=""
              data-lk-delay="2"
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--lk-ivory)]/90 sm:text-xl"
            >
              LOWKEY rejects seasonal spectacle in favour of proportion, tactile
              weight, and quiet permanence.
            </p>

            <div
              aria-hidden="true"
              data-lk-reveal="rule"
              className="my-8 h-px w-full bg-[var(--lk-ivory)]/20"
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CRAFT_PILLARS.map((item, idx) => (
                <div
                  key={item.title}
                  data-lk-reveal=""
                  data-lk-delay={String(idx + 1)}
                >
                  <span className="text-[10px] font-medium tracking-[0.22em] text-[var(--lk-ivory)]/60">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-ivory)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--lk-ivory)]/80">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10" data-lk-reveal="" data-lk-delay="2">
              <Link
                href="/about"
                className="lk-btn-sheen group inline-flex items-center gap-3 bg-[var(--lk-ivory)] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-maroon)] transition-colors hover:bg-[var(--lk-white)]"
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
        </div>
      </section>

      {/* Service Guarantees Strip */}
      <section className="relative z-10 bg-[var(--lk-white)] py-8 sm:py-10">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 border border-[var(--lk-grey-200)] bg-[var(--lk-white)] lg:grid-cols-4 lg:divide-x lg:divide-[var(--lk-grey-200)]">
            {GUARANTEES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-lk-reveal=""
                  data-lk-delay={String(idx + 1)}
                  className="flex items-start gap-3.5 border-b border-r border-[var(--lk-grey-200)] p-4 last:border-r-0 lg:border-b-0 lg:border-r-0 lg:p-6"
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
        </div>
      </section>

      {/* Compact Horizontal Newsletter Strip */}
      <section className="relative z-10 border-t border-[var(--lk-grey-200)] bg-[var(--lk-white)]">
        <div
          data-lk-reveal=""
          className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-14"
        >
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
