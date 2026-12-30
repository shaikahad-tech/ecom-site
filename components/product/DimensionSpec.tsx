"use client";

import { useState } from "react";
import type { AccessoryDimensions, MaterialCareSpec } from "@/data/products";
import { recommendBeltSize } from "@/lib/customize";

export function DimensionSpec({
  dimensions,
  materialCare,
  onSelectBeltSize,
}: {
  dimensions: AccessoryDimensions;
  materialCare?: MaterialCareSpec;
  onSelectBeltSize?: (size: "S" | "M" | "L") => void;
}) {
  const [mode, setMode] = useState<"waist-in" | "belt-cm">("waist-in");
  const [measureValue, setMeasureValue] = useState<number>(33);

  const rec =
    dimensions.kind === "belt"
      ? recommendBeltSize({ mode, value: measureValue })
      : null;

  return (
    <div className="space-y-5 border border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-5">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--lk-grey-200)] pb-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lk-black)]">
          Dimensions & Specifications
        </h2>
        <span className="text-xs font-medium text-[var(--lk-maroon)]">
          {dimensions.summary}
        </span>
      </div>

      {/* Minimal Flat Schematic SVG (Zero Humans) */}
      <div className="flex items-center justify-center bg-[var(--lk-white)] py-5">
        {dimensions.kind === "bag" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 240 120"
            className="h-24 w-auto text-[var(--lk-grey-700)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M55 38 C55 15 95 15 95 38" />
            <rect x="38" y="38" width="74" height="66" />
            <line x1="38" y1="112" x2="112" y2="112" strokeDasharray="3 2" />
            <text x="75" y="119" fontSize="8" fill="currentColor" stroke="none" textAnchor="middle">
              32 cm
            </text>
            <text x="20" y="74" fontSize="8" fill="currentColor" stroke="none" textAnchor="middle">
              38 cm
            </text>
            <rect x="148" y="48" width="60" height="44" strokeDasharray="4 2" />
            <text x="178" y="73" fontSize="8" fill="currentColor" stroke="none" textAnchor="middle">
              14&quot; laptop
            </text>
          </svg>
        )}
        {dimensions.kind === "eyewear" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 240 80"
            className="h-16 w-auto text-[var(--lk-grey-700)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          >
            <rect x="28" y="20" width="68" height="40" rx="6" />
            <rect x="144" y="20" width="68" height="40" rx="6" />
            <path d="M96 32 Q120 22 144 32" />
            <text x="62" y="44" fontSize="9" fill="currentColor" stroke="none" textAnchor="middle">
              48 mm
            </text>
            <text x="120" y="44" fontSize="9" fill="currentColor" stroke="none" textAnchor="middle">
              21 mm
            </text>
            <text x="178" y="44" fontSize="9" fill="currentColor" stroke="none" textAnchor="middle">
              145 mm
            </text>
          </svg>
        )}
        {dimensions.kind === "slg" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 200 100"
            className="h-20 w-auto text-[var(--lk-grey-700)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <rect x="44" y="16" width="112" height="68" />
            <line x1="44" y1="36" x2="156" y2="36" strokeDasharray="3 2" />
            <line x1="44" y1="56" x2="156" y2="56" strokeDasharray="3 2" />
            <text x="100" y="96" fontSize="9" fill="currentColor" stroke="none" textAnchor="middle">
              10.2 × 7.4 cm
            </text>
          </svg>
        )}
        {dimensions.kind === "scarf" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 260 80"
            className="h-16 w-auto text-[var(--lk-grey-700)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <rect x="26" y="18" width="208" height="40" />
            {[24, 32, 40, 48, 56].map((y) => (
              <line key={`l-${y}`} x1="16" y1={y} x2="26" y2={y} />
            ))}
            {[24, 32, 40, 48, 56].map((y) => (
              <line key={`r-${y}`} x1="234" y1={y} x2="244" y2={y} />
            ))}
            <text x="130" y="41" fontSize="9" fill="currentColor" stroke="none" textAnchor="middle">
              200 × 50 cm
            </text>
          </svg>
        )}
        {dimensions.kind === "belt" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 260 64"
            className="h-14 w-auto text-[var(--lk-grey-700)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          >
            <rect x="16" y="16" width="22" height="32" />
            <line x1="27" y1="32" x2="40" y2="32" />
            <rect x="38" y="21" width="196" height="22" rx="2" />
            {[170, 184, 198, 212, 224].map((x) => (
              <circle key={x} cx={x} cy="32" r="2" fill="currentColor" />
            ))}
            <text x="120" y="57" fontSize="8" fill="currentColor" stroke="none" textAnchor="middle">
              30 mm · 5 holes spaced 2.5 cm
            </text>
          </svg>
        )}
      </div>

      <dl className="divide-y divide-[var(--lk-grey-200)] text-xs">
        {dimensions.rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4 py-2">
            <dt className="text-[var(--lk-grey-500)]">{row.label}</dt>
            <dd className="text-right font-medium text-[var(--lk-black)]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Interactive Belt Sizing Calculator */}
      {dimensions.kind === "belt" && rec && (
        <div className="space-y-3 border-t border-[var(--lk-grey-200)] pt-4">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
            Belt Size Helper
          </h3>
          <div className="flex gap-2">
            {(
              [
                { id: "waist-in", label: "Trouser Waist (in)", def: 33 },
                { id: "belt-cm", label: "Existing Belt (cm)", def: 90 },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={mode === opt.id}
                onClick={() => {
                  setMode(opt.id);
                  setMeasureValue(opt.def);
                }}
                className={`min-h-8 flex-1 border px-2 text-[11px] ${
                  mode === opt.id
                    ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                    : "border-[var(--lk-grey-400)] bg-[var(--lk-white)] text-[var(--lk-black)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="belt-measure" className="visually-hidden">
              {mode === "waist-in" ? "Trouser waist in inches" : "Belt length in centimetres"}
            </label>
            <input
              id="belt-measure"
              type="range"
              min={mode === "waist-in" ? 28 : 70}
              max={mode === "waist-in" ? 40 : 110}
              value={measureValue}
              onChange={(e) => setMeasureValue(Number(e.target.value))}
              className="flex-1 accent-[var(--lk-maroon)]"
            />
            <span className="w-14 text-right text-xs font-semibold text-[var(--lk-black)]">
              {measureValue} {mode === "waist-in" ? "in" : "cm"}
            </span>
          </div>

          <div
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-2 border border-[var(--lk-grey-400)] bg-[var(--lk-white)] p-3 text-xs"
          >
            <div>
              <p className="font-semibold text-[var(--lk-maroon)]">
                Recommended: Size {rec.size}
              </p>
              <p className="text-[11px] text-[var(--lk-grey-700)]">{rec.note}</p>
            </div>
            {onSelectBeltSize && (
              <button
                type="button"
                onClick={() => onSelectBeltSize(rec.size)}
                className="border border-[var(--lk-black)] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] hover:bg-[var(--lk-black)] hover:text-[var(--lk-white)]"
              >
                Select {rec.size}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Patina Evolution Swatch Strip */}
      {materialCare?.patinaNote && materialCare.swatches && (
        <div className="border-t border-[var(--lk-grey-200)] pt-4">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[var(--lk-grey-500)]">
            <span>Patina Progression</span>
            <span>New → 6 Mo → Years</span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {materialCare.swatches.map((hex, i) => (
              <div
                key={`${hex}-${i}`}
                className="h-5 border border-[var(--lk-grey-400)]"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--lk-grey-700)]">
            {materialCare.patinaNote}
          </p>
        </div>
      )}
    </div>
  );
}
