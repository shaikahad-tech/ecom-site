import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SparkleAccent } from "@/components/ui/SparkleAccent";
import { SwooshDivider } from "@/components/ui/SwooshDivider";

export const metadata: Metadata = {
  title: "About the House",
  description:
    "The LOWKEY philosophy: quiet proportion, natural fibres, and unhurried garment construction.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="on-dark relative overflow-hidden bg-[var(--lk-espresso)] py-24 text-[var(--lk-ivory)] lg:py-36">
        <Image
          src="/images/v2/lk-editorial-philosophy.jpg"
          alt=""
          aria-hidden="true"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="lk-hero-drift pointer-events-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="lk-veil-espresso pointer-events-none absolute inset-0"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="lk-hero-rise lk-delay-1 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.26em] text-[var(--lk-ivory)]/85">
            <SparkleAccent className="h-3 w-3" />
            <span>The House</span>
          </div>
          <h1 className="lk-hero-rise lk-delay-2 mt-4 font-serif text-4xl font-normal leading-tight [text-shadow:0_4px_24px_rgba(14,12,10,0.4)] sm:text-6xl">
            Dressing with restraint, built to endure.
          </h1>
          <div className="lk-hero-rise lk-delay-3 mt-6 flex justify-center text-[var(--lk-ivory)]/65">
            <SwooshDivider className="h-3 w-28" />
          </div>
          <p className="lk-hero-rise lk-delay-4 mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[var(--lk-ivory)]/90 sm:text-base">
            Founded on the conviction that true luxury requires no external
            announcement, LOWKEY designs small-batch garments and leather goods
            anchored in architectural drape and honest materials.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 lg:py-24">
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
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lk-reveal lk-panel-light relative p-2.5 shadow-[0_18px_40px_-24px_rgba(28,25,23,0.35)] lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--lk-grey-100)]">
              <Image
                src="/images/v2/lk-atelier-bench.jpg"
                alt="Tailoring workbench with merino wool, horn buttons, and brass shears"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lk-reveal lk-panel-light space-y-6 p-7 sm:p-10 lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-maroon)]">
              Material Discipline
            </p>
            <h2 className="font-serif text-3xl font-normal text-[var(--lk-black)] sm:text-4xl">
              Natural fibres, numbered runs.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--lk-grey-700)] sm:text-base">
              We work exclusively with double-faced Australian virgin wool,
              Inner Mongolian Grade-A cashmere, Belgian flax linen, and
              vegetable-tanned calfskin. Buttons are turned from natural horn and
              corozo nut; interlinings use breathable Bemberg cupro.
            </p>
            <p className="text-sm leading-relaxed text-[var(--lk-grey-700)] sm:text-base">
              Each silhouette is refined across multiple fittings to ensure an
              effortless shoulder line and balanced weight—garments that feel as
              composed after ten years as on their first wear.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex bg-[var(--lk-maroon)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
              >
                Explore the Collection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
