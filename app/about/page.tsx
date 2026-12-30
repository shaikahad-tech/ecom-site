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
      <section className="on-maroon bg-[var(--lk-maroon)] py-20 text-[var(--lk-ivory)] lg:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.26em] text-[var(--lk-ivory)]/80">
            <SparkleAccent className="h-3 w-3" />
            <span>The House</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-tight sm:text-6xl">
            Dressing with restraint, built to endure.
          </h1>
          <div className="mt-6 flex justify-center text-[var(--lk-ivory)]/60">
            <SwooshDivider className="h-3 w-28" />
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[var(--lk-ivory)]/85 sm:text-base">
            Founded on the conviction that true luxury requires no external
            announcement, LOWKEY designs small-batch garments and leather goods
            anchored in architectural drape and honest materials.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--lk-grey-100)] lg:col-span-5">
          <Image
            src="/images/v2/lk-atelier-bench.jpg"
            alt="Tailoring workbench with merino wool, horn buttons, and brass shears"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-6 lg:col-span-7 lg:pl-8">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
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
      </section>
    </div>
  );
}
