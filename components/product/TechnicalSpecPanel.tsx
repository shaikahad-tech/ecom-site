"use client";

import { useState } from "react";
import { CloudRain, Layers, Thermometer, Wind } from "lucide-react";
import type { KnitwearSpec, OuterwearSpec } from "@/data/products";

const WARMTH_LABELS = [
  "",
  "1 · Breathable",
  "2 · Transitional",
  "3 · Crisp City",
  "4 · Deep Winter",
];

const GAUGE_GUIDE = {
  Fine: "16 GG · Cool, fluid drape. Ideal next-to-skin or beneath structured tailoring.",
  Mid: "12 GG · Balanced three-season warmth. Sits smoothly beneath wool overcoats.",
  Heavy: "5 GG · Substantial rib structure that doubles as crisp light outerwear.",
};

export function TechnicalSpecPanel({
  outerwearSpec,
  knitwearSpec,
}: {
  outerwearSpec?: OuterwearSpec;
  knitwearSpec?: KnitwearSpec;
}) {
  const [selectedGauge, setSelectedGauge] = useState<"Fine" | "Mid" | "Heavy">(
    knitwearSpec?.gauge ?? "Mid",
  );

  if (outerwearSpec) {
    return (
      <div className="space-y-4 border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lk-black)]">
            <Thermometer className="h-4 w-4 text-[var(--lk-maroon)]" aria-hidden="true" />
            Warmth & Weather Index
          </h2>
          <span className="text-xs font-medium text-[var(--lk-maroon)]">
            {outerwearSpec.tempRange}
          </span>
        </div>

        {/* 4-step segmented warmth meter */}
        <div>
          <div className="flex items-center justify-between text-xs text-[var(--lk-grey-700)]">
            <span className="font-medium">
              {WARMTH_LABELS[outerwearSpec.warmth]}
            </span>
            <span>
              {outerwearSpec.gsm
                ? `${outerwearSpec.gsm} GSM · ${outerwearSpec.weightClass}`
                : outerwearSpec.weightClass}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
            {[1, 2, 3, 4].map((lvl) => (
              <div
                key={lvl}
                className={`h-2 ${
                  lvl <= outerwearSpec.warmth
                    ? "bg-[var(--lk-maroon)]"
                    : "bg-[var(--lk-grey-200)]"
                }`}
              />
            ))}
          </div>
          {outerwearSpec.warmth === 4 && (
            <p className="mt-1.5 text-[11px] text-[var(--lk-grey-500)]">
              Designed for cold weather; may feel warm indoors.
            </p>
          )}
        </div>

        {/* Weather Resistance */}
        <div className="grid grid-cols-3 gap-2 border-t border-[var(--lk-grey-200)] pt-3.5 text-xs">
          <div>
            <p className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[var(--lk-grey-500)]">
              <Wind className="h-3 w-3" aria-hidden="true" /> Wind
            </p>
            <p className="mt-0.5 font-medium text-[var(--lk-black)]">
              {outerwearSpec.wind === 3 ? "High" : outerwearSpec.wind === 2 ? "Moderate" : "Light"}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[var(--lk-grey-500)]">
              <CloudRain className="h-3 w-3" aria-hidden="true" /> Water
            </p>
            <p className="mt-0.5 font-medium text-[var(--lk-black)]">
              {outerwearSpec.water}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[var(--lk-grey-500)]">
              <Layers className="h-3 w-3" aria-hidden="true" /> Breathable
            </p>
            <p className="mt-0.5 font-medium text-[var(--lk-black)]">
              {outerwearSpec.breathability === 3 ? "High" : outerwearSpec.breathability === 2 ? "Balanced" : "Low"}
            </p>
          </div>
        </div>

        {/* Silhouette & Layering */}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[var(--lk-grey-200)] pt-3.5 text-xs">
          <div>
            <dt className="text-[var(--lk-grey-500)]">Silhouette</dt>
            <dd className="font-medium text-[var(--lk-black)]">{outerwearSpec.cut}</dd>
          </div>
          <div>
            <dt className="text-[var(--lk-grey-500)]">Shoulder & Length</dt>
            <dd className="font-medium text-[var(--lk-black)]">
              {outerwearSpec.shoulder} · {outerwearSpec.length}
            </dd>
          </div>
          <div className="col-span-2 pt-1">
            <dt className="text-[var(--lk-grey-500)]">Layering Compatibility</dt>
            <dd className="mt-0.5 text-[var(--lk-grey-700)]">{outerwearSpec.fitsOver}</dd>
          </div>
        </dl>
      </div>
    );
  }

  if (knitwearSpec) {
    return (
      <div className="space-y-4 border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lk-black)]">
            Knit Gauge & Care Matrix
          </h2>
          <span className="text-xs font-medium text-[var(--lk-maroon)]">
            {knitwearSpec.gaugeLabel}
          </span>
        </div>

        <div className="flex gap-2" role="tablist" aria-label="Knit gauge comparison">
          {(["Fine", "Mid", "Heavy"] as const).map((g) => (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={selectedGauge === g}
              onClick={() => setSelectedGauge(g)}
              className={`min-h-8 flex-1 border px-2 text-xs transition-colors ${
                selectedGauge === g
                  ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                  : "border-[var(--lk-grey-400)] bg-[var(--lk-white)] text-[var(--lk-black)]"
              }`}
            >
              {g} {g === knitwearSpec.gauge ? "· This piece" : ""}
            </button>
          ))}
        </div>

        <p className="text-xs text-[var(--lk-grey-700)]">
          {GAUGE_GUIDE[selectedGauge]}
        </p>

        <dl className="divide-y divide-[var(--lk-grey-200)] border-t border-[var(--lk-grey-200)] text-xs">
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-[var(--lk-grey-500)]">Fibre Origin</dt>
            <dd className="text-right font-medium text-[var(--lk-black)]">{knitwearSpec.origin}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-[var(--lk-grey-500)]">Wash</dt>
            <dd className="text-right text-[var(--lk-grey-700)]">{knitwearSpec.careMatrix.wash}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-[var(--lk-grey-500)]">Dry</dt>
            <dd className="text-right text-[var(--lk-grey-700)]">{knitwearSpec.careMatrix.dry}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-[var(--lk-grey-500)]">De-pill</dt>
            <dd className="text-right text-[var(--lk-grey-700)]">{knitwearSpec.careMatrix.pilling}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2">
            <dt className="text-[var(--lk-grey-500)]">Storage</dt>
            <dd className="text-right text-[var(--lk-grey-700)]">{knitwearSpec.careMatrix.storage}</dd>
          </div>
        </dl>
      </div>
    );
  }

  return null;
}
