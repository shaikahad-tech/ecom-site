import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SparkleAccent } from "@/components/ui/SparkleAccent";
import { MotionChoreographer } from "@/components/home/MotionChoreographer";

export const metadata: Metadata = {
  title: "About the House",
  description:
    "The LOWKEY philosophy: quiet proportion, natural fibres, and unhurried garment construction.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--lk-white)]">
      <MotionChoreographer />

      {/* Centered oxblood front board over still atelier backboard */}
      <section
        data-lk-hero-stage=""
        className="lk-still-section on-dark bg-[var(--lk-maroon-dark)] text-[var(--lk-ivory)]"
      >
        <div className="lk-still-backdrop">
          <Image
            src="/images/v2/lk-editorial-philosophy.jpg"
            alt=""
            aria-hidden="true"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="pointer-events-none object-cover object-center saturate-[0.68]"
          />
          <div
            aria-hidden="true"
            className="lk-veil-oxblood pointer-events-none absolute inset-0"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 900"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18]"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="-120" cy="480" r="460" stroke="#faf6ef" strokeWidth="1" />
            <circle cx="1540" cy="420" r="520" stroke="#faf6ef" strokeWidth="1" />
          </svg>
        </div>

        <div className="lk-still-content px-5 py-24 sm:px-10 lg:px-16">
          <div
            data-lk-hero-board=""
            className="lk-board-oxblood mx-auto w-full max-w-[960px] px-8 py-12 sm:px-14 sm:py-16 lg:px-20 lg:py-20"
          >
            <div className="lk-hero-rise lk-delay-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[var(--lk-ivory)]/80">
              <SparkleAccent className="h-3 w-3" />
              <span>The House</span>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-normal leading-tight sm:text-6xl">
              <span className="lk-hero-mask">
                <span className="lk-hero-line lk-delay-2">
                  Dressing with restraint, built to endure.
                </span>
              </span>
            </h1>
            <p className="lk-hero-rise lk-delay-3 mt-6 max-w-2xl text-base leading-relaxed text-[var(--lk-ivory)]/90 sm:text-lg">
              Founded on the conviction that true luxury requires no external
              announcement, LOWKEY designs small-batch garments and leather
              goods anchored in architectural drape and honest materials.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 bg-[var(--lk-white)] px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div
          data-lk-reveal="curtain"
          data-lk-delay="1"
          className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--lk-grey-100)] lg:col-span-5"
        >
          <Image
            src="/images/v2/lk-atelier-bench.jpg"
            alt="Tailoring workbench with merino wool, horn buttons, and brass shears"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
        <div
          data-lk-reveal=""
          data-lk-delay="2"
          className="space-y-6 lg:col-span-7 lg:pl-8"
        >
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
              className="lk-btn-sheen inline-flex bg-[var(--lk-maroon)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)]"
            >
              Explore the Collection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
