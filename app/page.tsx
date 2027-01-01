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
import { MotionChoreographer } from "@/components/home/MotionChoreographer";
import { AtelierMarquee } from "@/components/home/AtelierMarquee";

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

const HOME_CHAPTERS = [
  { id: "chapter-hero", num: "01", label: "Campaign" },
  { id: "chapter-categories", num: "02", label: "Categories" },
  { id: "chapter-arrivals", num: "03", label: "New Arrivals" },
  { id: "chapter-bestsellers", num: "04", label: "Bestsellers" },
  { id: "chapter-archive", num: "05", label: "Archive" },
  { id: "chapter-philosophy", num: "06", label: "Philosophy" },
] as const;

export default function HomePage() {
  // Zero overlap between New Arrivals (4) and Bestsellers (4)
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const newIds = new Set(newArrivals.map((p) => p.id));
  const bestsellers = PRODUCTS.filter(
    (p) => p.isBestseller && !newIds.has(p.id),
  ).slice(0, 4);

  return (
    <div className="bg-[#f4f0ea]">
      <MotionChoreographer chapters={HOME_CHAPTERS} />

      {/* 01 Hero Section — viewport-locked still architectural backdrop (zero humans) */}
      <section
        id="chapter-hero"
        data-lk-hero-stage=""
        className="lk-still-section on-dark bg-[var(--lk-charcoal)] text-[var(--lk-white)]"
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

        <div className="lk-still-content">
          <div
            data-lk-hero-content=""
            className="relative mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-center px-6 py-20 sm:px-16 lg:px-24"
          >
            <div className="max-w-xl">
              <p
                data-lk-glass=""
                className="lk-hero-rise lk-delay-1 inline-flex items-center gap-3 border border-[var(--lk-ivory)]/28 bg-[#181310]/38 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--lk-ivory)] backdrop-blur-md"
              >
                <span
                  aria-hidden="true"
                  className="lk-line-draw h-px w-6 bg-[var(--lk-ivory)]/70"
                />
                <span>01 &nbsp;·&nbsp; Autumn / Winter &nbsp; — &nbsp; Collection 04</span>
              </p>

              <h1 className="mt-6 font-serif text-6xl leading-[0.94] tracking-tight text-[var(--lk-ivory)] [text-shadow:0_6px_32px_rgba(12,10,8,0.48)] sm:text-8xl lg:text-[clamp(5.75rem,8vw,8.25rem)]">
                <span className="lk-hero-mask">
                  <span className="lk-hero-line lk-delay-2">The Layering</span>
                </span>
                <span className="lk-hero-mask">
                  <em className="lk-hero-line lk-delay-3">Edit</em>
                </span>
              </h1>

              <div
                aria-hidden="true"
                className="lk-line-draw lk-delay-3 mt-6 h-px w-24 bg-[var(--lk-ivory)]/55"
              />

              <p className="lk-hero-rise lk-delay-4 mt-6 max-w-sm text-pretty text-sm leading-relaxed text-[var(--lk-ivory)]/92 [text-shadow:0_2px_18px_rgba(12,10,8,0.52)] sm:text-base">
                Soft tailoring, wool coats and fine cashmere, made in small
                batches to wear together.
              </p>

              <div className="lk-hero-rise lk-delay-5 mt-9">
                <Link
                  href="/shop"
                  className="lk-btn-sheen group inline-flex items-center gap-6 border border-[var(--lk-ivory)]/80 bg-[var(--lk-ivory)]/86 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-charcoal)] backdrop-blur-md transition-colors duration-300 hover:bg-[var(--lk-white)]"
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

            <div
              aria-hidden="true"
              className="lk-hero-rise lk-delay-5 absolute bottom-8 right-6 hidden flex-col items-center gap-3 text-[var(--lk-ivory)]/80 sm:right-16 md:flex lg:right-24"
            >
              <span className="text-[10px] uppercase tracking-[0.28em]">
                Scroll
              </span>
              <span className="relative h-14 w-px bg-[var(--lk-ivory)]/25">
                <span className="lk-scroll-cue-line absolute inset-0 bg-[var(--lk-ivory)]" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Translucent kinetic craft marquee */}
      <AtelierMarquee />

      {/* 02 Shop by Category — still showroom backdrop, frosted cards scrolling over */}
      <section
        id="chapter-categories"
        data-lk-stage=""
        className="lk-still-section lk-curtain-edge bg-[#e9e3db]"
      >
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

        <div className="lk-still-content py-20 sm:py-28 lg:py-32">
          <div
            data-lk-float="slow"
            className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-12"
          >
            <div
              data-lk-reveal=""
              data-lk-glass=""
              className="lk-panel-light flex flex-wrap items-end justify-between gap-4 px-6 py-5 shadow-[0_14px_34px_-24px_rgba(20,16,14,0.32)] sm:px-8"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-maroon)]">
                  02 &nbsp;·&nbsp; Four Pillars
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
              className="h-px w-full bg-[var(--lk-charcoal)]/25"
            />

            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {DEPARTMENT_TILES.map((cat, idx) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  data-lk-reveal=""
                  data-lk-delay={String(idx + 1)}
                  data-lk-glass=""
                  className="lk-panel-light group flex min-w-0 flex-col p-2.5 shadow-[0_18px_42px_-24px_rgba(20,16,14,0.38)] transition-[transform,box-shadow,background-color,border-color] duration-500 ease-out hover:border-[var(--lk-white)]/85 hover:bg-[var(--lk-ivory)]/84 hover:shadow-[0_24px_50px_-20px_rgba(20,16,14,0.48)] motion-safe:hover:-translate-y-2 sm:p-3"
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
                  <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3.5">
                    <div>
                      <h3 className="font-serif text-xl text-[var(--lk-black)] transition-colors group-hover:text-[var(--lk-maroon)]">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-[var(--lk-grey-700)]">
                        {cat.subtitle}
                      </p>
                    </div>
                    <span className="hidden shrink-0 border border-[var(--lk-charcoal)]/18 bg-[var(--lk-white)]/65 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--lk-charcoal)] sm:block">
                      {cat.count}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 New Arrivals — still textile backdrop, frosted cards scrolling over */}
      <section
        id="chapter-arrivals"
        data-lk-stage=""
        className="lk-still-section lk-curtain-edge on-dark bg-[#2a2521]"
      >
        <div className="lk-still-backdrop">
          <Image
            src="/images/v2/lk-editorial-arrivals.jpg"
            alt=""
            aria-hidden="true"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="lk-veil-warm-grey pointer-events-none absolute inset-0"
          />
        </div>

        <div className="lk-still-content py-20 sm:py-28 lg:py-32">
          <div
            data-lk-float="slow"
            className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8"
          >
            <div
              data-lk-reveal=""
              className="flex items-end justify-between pb-4"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-ivory)]/88 [text-shadow:0_1px_10px_rgba(12,10,8,0.45)]">
                  03 &nbsp;·&nbsp; Just Landed
                </p>
                <h2
                  data-lk-reveal="mask"
                  data-lk-delay="1"
                  className="mt-1 font-serif text-3xl text-[var(--lk-ivory)] [text-shadow:0_2px_18px_rgba(12,10,8,0.45)] sm:text-5xl"
                >
                  <span className="lk-mask-inner">New Arrivals</span>
                </h2>
              </div>
              <Link
                href="/shop?sort=newest"
                className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-ivory)] [text-shadow:0_1px_10px_rgba(12,10,8,0.45)] hover:underline"
              >
                Shop New
              </Link>
            </div>
            <div
              aria-hidden="true"
              data-lk-reveal="rule"
              className="h-px w-full bg-[var(--lk-ivory)]/45"
            />
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {newArrivals.map((product, idx) => (
                <div
                  key={product.id}
                  data-lk-reveal=""
                  data-lk-delay={String(idx + 1)}
                >
                  <ProductCard product={product} eager surface="translucent" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Mid-Banner Split */}
      <section className="lk-curtain-edge relative z-10 bg-[#191614] py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <Link
              href="/shop?category=Knitwear"
              data-lk-reveal="curtain"
              data-lk-delay="1"
              className="on-dark group relative flex min-h-[300px] items-end overflow-hidden border border-[var(--lk-ivory)]/15 bg-[var(--lk-espresso)] p-7 sm:min-h-[350px] sm:p-9"
            >
              <Image
                src="/images/v2/lk-knit-maroon-stack.jpg"
                alt="Folded oxblood, ivory, and camel wool knitwear stack"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-90 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[#241214]/82 via-[#2e1618]/36 to-[#241214]/12"
              />
              <div
                data-lk-glass=""
                className="lk-panel-dark relative z-10 w-full p-5 text-[var(--lk-ivory)] sm:p-6"
              >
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
              data-lk-reveal="curtain"
              data-lk-delay="2"
              className="on-dark group relative flex min-h-[300px] items-end overflow-hidden border border-[var(--lk-ivory)]/15 bg-[var(--lk-charcoal)] p-7 sm:min-h-[350px] sm:p-9"
            >
              <Image
                src="/images/v2/lk-cardholder.jpg"
                alt="Black pebbled calfskin cardholder with contrast stitching"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-90 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[#161412]/82 via-[#1c1917]/34 to-[#161412]/12"
              />
              <div
                data-lk-glass=""
                className="lk-panel-dark relative z-10 w-full p-5 text-[var(--lk-white)] sm:p-6"
              >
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

      {/* 04 Bestsellers — still dark-olive architectural salon backdrop (zero humans) */}
      <section
        id="chapter-bestsellers"
        data-lk-stage=""
        className="lk-still-section lk-curtain-edge on-dark bg-[var(--lk-olive-deep)]"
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

        <div className="lk-still-content py-20 sm:py-28 lg:py-32">
          <div
            data-lk-float="slow"
            className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8"
          >
            <div
              data-lk-reveal=""
              className="flex items-end justify-between pb-4"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--lk-ivory)]/85 [text-shadow:0_1px_10px_rgba(12,10,8,0.45)]">
                  04 &nbsp;·&nbsp; House Signatures
                </p>
                <h2
                  data-lk-reveal="mask"
                  data-lk-delay="1"
                  className="mt-1 font-serif text-3xl text-[var(--lk-ivory)] [text-shadow:0_2px_18px_rgba(12,10,8,0.45)] sm:text-5xl"
                >
                  <span className="lk-mask-inner">Bestsellers</span>
                </h2>
              </div>
              <Link
                href="/shop?sort=featured"
                className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-ivory)] [text-shadow:0_1px_10px_rgba(12,10,8,0.45)] hover:underline"
              >
                View All
              </Link>
            </div>
            <div
              aria-hidden="true"
              data-lk-reveal="rule"
              className="h-px w-full bg-[var(--lk-ivory)]/40"
            />
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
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

      {/* 05 Interactive Tabbed Archive Showcase */}
      <div id="chapter-archive" className="lk-curtain-edge relative z-10">
        <CatalogShowcase />
      </div>

      {/* 06 Brand Story & Craftsmanship Specs (House Philosophy) — still atelier backdrop */}
      <section
        id="chapter-philosophy"
        data-lk-stage=""
        className="lk-still-section lk-curtain-edge on-dark bg-[var(--lk-espresso)] text-[var(--lk-ivory)]"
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
            className="lk-veil-espresso pointer-events-none absolute inset-0"
          />
        </div>

        <div className="lk-still-content py-24 sm:py-32 lg:py-36">
          <div
            data-lk-float="slow"
            className="mx-auto grid w-full max-w-[1400px] items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8"
          >
            <div
              data-lk-reveal=""
              data-lk-glass=""
              className="lk-panel-dark p-7 shadow-[0_24px_60px_-28px_rgba(10,6,4,0.65)] sm:p-10 lg:col-span-6"
            >
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--lk-ivory)]/88">
                <SparkleAccent className="h-3 w-3" />
                <span>06 &nbsp;·&nbsp; House Philosophy</span>
              </div>
              <h2
                data-lk-reveal="mask"
                data-lk-delay="1"
                className="mt-3 font-serif text-3xl leading-tight text-[var(--lk-ivory)] sm:text-5xl"
              >
                <span className="lk-mask-inner">
                  Nothing louder than the fabric itself.
                </span>
              </h2>
              <SwooshDivider className="mt-4 h-3 w-24 text-[var(--lk-ivory)]/70" />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--lk-ivory)]/92 sm:text-base">
                LOWKEY rejects seasonal spectacle in favour of proportion,
                tactile weight, and quiet permanence.
              </p>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="lk-btn-sheen group inline-flex items-center gap-3 border border-[var(--lk-ivory)]/75 bg-[var(--lk-ivory)]/14 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] backdrop-blur-md transition-colors duration-300 hover:bg-[var(--lk-ivory)] hover:text-[var(--lk-charcoal)]"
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
                  data-lk-reveal=""
                  data-lk-delay={String(idx + 1)}
                  data-lk-glass=""
                  className="lk-panel-dark p-5 shadow-[0_20px_48px_-24px_rgba(10,6,4,0.58)] transition-[transform,background-color,border-color] duration-500 ease-out hover:border-[var(--lk-ivory)]/42 hover:bg-[#181310]/62 motion-safe:hover:-translate-y-1.5 sm:p-6"
                >
                  <span className="block text-[10px] font-medium tracking-[0.22em] text-[var(--lk-ivory)]/70">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lk-ivory)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--lk-ivory)]/88">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Guarantees Strip */}
      <section className="lk-curtain-edge relative z-10 bg-[#f4f0ea] py-10 sm:py-12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {GUARANTEES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-lk-reveal=""
                  data-lk-delay={String(idx + 1)}
                  data-lk-glass=""
                  className="lk-panel-light flex items-start gap-3.5 p-4 shadow-[0_12px_30px_-24px_rgba(20,16,14,0.3)] lg:p-6"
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
      <section className="relative z-10 border-t border-[var(--lk-grey-200)] bg-[#f4f0ea]">
        <div
          data-lk-reveal=""
          className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-16"
        >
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
