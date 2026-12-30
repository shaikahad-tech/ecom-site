"use client";

import { useState } from "react";
import { RotateCcw, Scissors, X } from "lucide-react";
import type { Product } from "@/data/products";
import {
  DEFAULT_TAILORING_CONFIG,
  calculateTailoringDelta,
  getTailoringGuardrails,
  sanitizeMonogramInitials,
  summarizeTailoringConfig,
  type ButtonMaterial,
  type CanvasType,
  type FitProfileName,
  type LapelStyle,
  type LiningFinish,
  type LiningTone,
  type ShirtCollar,
  type ShirtCuff,
  type TailoringConfig,
  type TrouserBreak,
  type TrouserPleat,
  type TrouserWaist,
} from "@/lib/customize";
import { formatINR } from "@/lib/format";
import { ModalDialog } from "@/components/ui/ModalDialog";

const LINING_HEX: Record<LiningTone, string> = {
  oxblood: "#490514",
  obsidian: "#0e0e0e",
  ivory: "#fdeed6",
  slate: "#5a5d62",
};

const THREAD_COLOR: Record<string, string> = {
  tonal: "rgba(255,255,255,0.45)",
  ivory: "#fdeed6",
  oxblood: "#490514",
};

export function TailoringCustomizer({
  open,
  onClose,
  product,
  config,
  onApply,
}: {
  open: boolean;
  onClose: () => void;
  product: Product;
  config: TailoringConfig;
  onApply: (next: TailoringConfig) => void;
}) {
  const [draft, setDraft] = useState<TailoringConfig>(config);
  const type = product.tailoringType ?? "blazer";
  const delta = calculateTailoringDelta(draft);
  const guardrails = getTailoringGuardrails(draft);
  const initials = sanitizeMonogramInitials(draft.monogramInitials ?? "");

  const btnCls = (active: boolean) =>
    `min-h-10 border px-3 py-2 text-left text-xs transition-colors ${
      active
        ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
        : "border-[var(--lk-grey-400)] bg-[var(--lk-white)] text-[var(--lk-black)] hover:border-[var(--lk-black)]"
    }`;

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy="tailoring-customizer-title"
      variant="drawer-right"
    >
      <div className="flex h-full flex-col bg-[var(--lk-white)] text-[var(--lk-black)]">
        <div className="flex items-center justify-between border-b border-[var(--lk-grey-200)] px-6 py-4">
          <div className="flex items-center gap-2">
            <Scissors className="h-4 w-4 text-[var(--lk-maroon)]" aria-hidden="true" />
            <h2
              id="tailoring-customizer-title"
              className="font-serif text-2xl text-[var(--lk-black)]"
            >
              Bespoke Atelier
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bespoke customizer"
            className="inline-flex h-10 w-10 items-center justify-center"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <div className="border-b border-[var(--lk-grey-200)] pb-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--lk-grey-500)]">
              {product.name}
            </p>
            <p className="mt-1 text-xs text-[var(--lk-grey-700)]">
              Cut to order · Dispatches in 10–14 days · First alteration complimentary.
            </p>
          </div>

          {/* Fit Profile */}
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
              Fit Profile
            </legend>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {(
                [
                  { id: "house", label: "House Fit" },
                  { id: "slim", label: "Slim Fit" },
                  { id: "relaxed", label: "Relaxed" },
                ] as { id: FitProfileName; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={draft.fit === opt.id}
                  onClick={() => setDraft((d) => ({ ...d, fit: opt.id }))}
                  className={btnCls(draft.fit === opt.id)}
                >
                  <span className="block font-medium">{opt.label}</span>
                  <span className="opacity-75">Incl.</span>
                </button>
              ))}
            </div>
          </fieldset>

          {/* BLAZER */}
          {type === "blazer" && (
            <>
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Lapel Style
                </legend>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "notch", label: "Notch (8cm)", fee: "Incl." },
                      { id: "peak", label: "Peak (9.5cm)", fee: "+₹1,500" },
                      { id: "shawl", label: "Shawl", fee: "+₹2,500" },
                    ] as { id: LapelStyle; label: string; fee: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draft.lapel === opt.id}
                      onClick={() => setDraft((d) => ({ ...d, lapel: opt.id }))}
                      className={btnCls(draft.lapel === opt.id)}
                    >
                      <span className="block font-medium">{opt.label}</span>
                      <span className="opacity-75">{opt.fee}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Canvas Construction
                </legend>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "half", label: "Half Canvas", fee: "Incl." },
                      { id: "full", label: "Full Canvas", fee: "+₹4,500" },
                      { id: "unstructured", label: "Unstructured", fee: "Incl." },
                    ] as { id: CanvasType; label: string; fee: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draft.canvas === opt.id}
                      onClick={() =>
                        setDraft((d) => ({
                          ...d,
                          canvas: opt.id,
                          lining:
                            opt.id === "full" && d.lining === "unlined"
                              ? "half-lined"
                              : d.lining,
                        }))
                      }
                      className={btnCls(draft.canvas === opt.id)}
                    >
                      <span className="block font-medium">{opt.label}</span>
                      <span className="opacity-75">{opt.fee}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Button Material
                </legend>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "horn", label: "Natural Horn", fee: "Incl." },
                      { id: "corozo", label: "Corozo Nut", fee: "Incl." },
                      { id: "mother-of-pearl", label: "Mother of Pearl", fee: "+₹1,200" },
                      { id: "brass", label: "Brushed Brass", fee: "+₹1,800" },
                    ] as { id: ButtonMaterial; label: string; fee: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draft.buttons === opt.id}
                      onClick={() => setDraft((d) => ({ ...d, buttons: opt.id }))}
                      className={btnCls(draft.buttons === opt.id)}
                    >
                      <span className="block font-medium">{opt.label}</span>
                      <span className="opacity-75">{opt.fee}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Interior Lining
                </legend>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "full-cupro", label: "Full Cupro", fee: "Incl." },
                      { id: "half-lined", label: "Half-Lined", fee: "Incl." },
                      { id: "unlined", label: "Unlined", fee: "+₹1,500" },
                    ] as { id: LiningFinish; label: string; fee: string }[]
                  ).map((opt) => {
                    const incompatible =
                      opt.id === "unlined" && draft.canvas === "full";
                    return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={incompatible}
                      aria-pressed={draft.lining === opt.id}
                      onClick={() => setDraft((d) => ({ ...d, lining: opt.id }))}
                      className={`${btnCls(draft.lining === opt.id)} disabled:cursor-not-allowed disabled:opacity-45`}
                    >
                      <span className="block font-medium">{opt.label}</span>
                      <span className="opacity-75">
                        {incompatible ? "Needs half" : opt.fee}
                      </span>
                    </button>
                    );
                  })}
                </div>
                {draft.lining !== "unlined" && (
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className="text-xs text-[var(--lk-grey-500)]">Tone:</span>
                    {(["oxblood", "obsidian", "ivory", "slate"] as LiningTone[]).map(
                      (tone) => (
                        <button
                          key={tone}
                          type="button"
                          aria-label={`Lining tone ${tone}`}
                          aria-pressed={draft.liningTone === tone}
                          onClick={() =>
                            setDraft((d) => ({ ...d, liningTone: tone }))
                          }
                          className={`h-6 w-6 border ${
                            draft.liningTone === tone
                              ? "border-[var(--lk-maroon)] ring-2 ring-[var(--lk-maroon)] ring-offset-1"
                              : "border-[var(--lk-grey-400)]"
                          }`}
                          style={{ backgroundColor: LINING_HEX[tone] }}
                        />
                      ),
                    )}
                  </div>
                )}
              </fieldset>
            </>
          )}

          {/* TROUSER */}
          {type === "trouser" && (
            <>
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Front Pleat
                </legend>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "double", label: "Double Pleat" },
                      { id: "single", label: "Single Pleat" },
                      { id: "flat", label: "Flat Front" },
                    ] as { id: TrouserPleat; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draft.pleat === opt.id}
                      onClick={() => setDraft((d) => ({ ...d, pleat: opt.id }))}
                      className={btnCls(draft.pleat === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Waistband
                </legend>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "extended-tab", label: "Extended Tab", fee: "Incl." },
                      { id: "side-adjusters", label: "Side Adjusters", fee: "+₹800" },
                      { id: "belt-loops", label: "Belt Loops", fee: "Incl." },
                    ] as { id: TrouserWaist; label: string; fee: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draft.waist === opt.id}
                      onClick={() => setDraft((d) => ({ ...d, waist: opt.id }))}
                      className={btnCls(draft.waist === opt.id)}
                    >
                      <span className="block font-medium">{opt.label}</span>
                      <span className="opacity-75">{opt.fee}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Break & Hem Length
                </legend>
                <p className="mt-1 text-xs text-[var(--lk-grey-500)]">
                  Break is gauged for dress shoes or loafers.
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "half", label: "Half Break" },
                      { id: "no-break", label: "No Break" },
                      { id: "full", label: "Full Break" },
                    ] as { id: TrouserBreak; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draft.trouserBreak === opt.id}
                      onClick={() =>
                        setDraft((d) => ({ ...d, trouserBreak: opt.id }))
                      }
                      className={btnCls(draft.trouserBreak === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <label className="mt-3 flex items-center gap-2.5 text-xs text-[var(--lk-black)]">
                  <input
                    type="checkbox"
                    checked={Boolean(draft.turnUpCuff)}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, turnUpCuff: e.target.checked }))
                    }
                    className="h-4 w-4 accent-[var(--lk-maroon)]"
                  />
                  <span>Add 4.5 cm Turn-Up Cuff (+₹600)</span>
                </label>

                <div className="mt-3 flex items-center gap-3">
                  <label
                    htmlFor="tailoring-inseam"
                    className="text-xs text-[var(--lk-grey-700)]"
                  >
                    Inseam:
                  </label>
                  <select
                    id="tailoring-inseam"
                    value={String(draft.inseamCm ?? 79)}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        inseamCm:
                          e.target.value === "unhemmed"
                            ? "unhemmed"
                            : Number(e.target.value),
                      }))
                    }
                    className="h-9 border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-3 text-xs"
                  >
                    <option value="unhemmed">Unhemmed (Leave to tailor)</option>
                    {[72, 74, 76, 78, 79, 80, 82, 84, 86].map((cm) => (
                      <option key={cm} value={cm}>
                        {cm} cm
                      </option>
                    ))}
                  </select>
                </div>
              </fieldset>
            </>
          )}

          {/* SHIRT */}
          {type === "shirt" && (
            <>
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Collar Style
                </legend>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "spread", label: "Spread" },
                      { id: "semi-spread", label: "Semi-Spread" },
                      { id: "hidden-bd", label: "Hidden BD" },
                    ] as { id: ShirtCollar; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draft.collar === opt.id}
                      onClick={() => setDraft((d) => ({ ...d, collar: opt.id }))}
                      className={btnCls(draft.collar === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                  Cuff Finish
                </legend>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "single", label: "Single Button", fee: "Incl." },
                      { id: "french", label: "French Double", fee: "+₹900" },
                    ] as { id: ShirtCuff; label: string; fee: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draft.cuff === opt.id}
                      onClick={() => setDraft((d) => ({ ...d, cuff: opt.id }))}
                      className={btnCls(draft.cuff === opt.id)}
                    >
                      <span className="block font-medium">{opt.label}</span>
                      <span className="opacity-75">{opt.fee}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            </>
          )}

          {/* WAISTCOAT */}
          {type === "waistcoat" && (
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                Button Material
              </legend>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "horn", label: "Natural Horn", fee: "Incl." },
                    { id: "mother-of-pearl", label: "Mother of Pearl", fee: "+₹1,200" },
                  ] as { id: ButtonMaterial; label: string; fee: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={draft.buttons === opt.id}
                    onClick={() => setDraft((d) => ({ ...d, buttons: opt.id }))}
                    className={btnCls(draft.buttons === opt.id)}
                  >
                    <span className="block font-medium">{opt.label}</span>
                    <span className="opacity-75">{opt.fee}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {/* Complimentary Monogram */}
          <fieldset className="border-t border-[var(--lk-grey-200)] pt-5">
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
              Complimentary Monogram
            </legend>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="bespoke-initials"
                  className="block text-[11px] uppercase tracking-[0.12em] text-[var(--lk-grey-500)]"
                >
                  Initials (0–3 chars)
                </label>
                <input
                  id="bespoke-initials"
                  type="text"
                  maxLength={3}
                  value={draft.monogramInitials ?? ""}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      monogramInitials: sanitizeMonogramInitials(e.target.value),
                    }))
                  }
                  placeholder="A.K"
                  className="mt-1 min-h-10 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-3 text-sm uppercase tracking-[0.2em]"
                />
              </div>
              <div>
                <label
                  htmlFor="bespoke-thread"
                  className="block text-[11px] uppercase tracking-[0.12em] text-[var(--lk-grey-500)]"
                >
                  Thread
                </label>
                <select
                  id="bespoke-thread"
                  value={draft.monogramThread ?? "tonal"}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      monogramThread: e.target.value as "tonal" | "ivory" | "oxblood",
                    }))
                  }
                  className="mt-1 h-10 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-2.5 text-xs"
                >
                  <option value="tonal">Tonal</option>
                  <option value="ivory">Ivory Thread</option>
                  <option value="oxblood">Oxblood Thread</option>
                </select>
              </div>
            </div>

            <div
              aria-live="polite"
              className="mt-3 flex h-16 items-center justify-between border border-[var(--lk-grey-400)] px-5"
              style={{
                backgroundColor:
                  draft.monogramThread === "oxblood" ? "#f5efe6" : "#2e030c",
              }}
            >
              <span
                className={`text-[10px] uppercase tracking-[0.16em] ${
                  draft.monogramThread === "oxblood"
                    ? "text-[var(--lk-grey-700)]"
                    : "text-[var(--lk-ivory)]/75"
                }`}
              >
                {draft.monogramPlacement}
              </span>
              <span
                className={`text-2xl tracking-[0.25em] ${
                  draft.monogramStyle === "script" ? "italic font-serif" : "font-serif"
                }`}
                style={{
                  color:
                    draft.monogramThread === "oxblood"
                      ? "#490514"
                      : THREAD_COLOR[draft.monogramThread ?? "tonal"],
                }}
              >
                {initials || "—"}
              </span>
            </div>
          </fieldset>

          {guardrails.length > 0 && (
            <div className="border border-[var(--lk-maroon)]/60 bg-[var(--lk-grey-100)] p-3.5 text-xs text-[var(--lk-maroon)]">
              {guardrails.map((g) => (
                <p key={g}>{g}</p>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-[var(--lk-grey-200)] bg-[var(--lk-grey-100)] p-5">
          <p className="line-clamp-2 text-[11px] text-[var(--lk-grey-700)]">
            {summarizeTailoringConfig(draft)}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDraft(DEFAULT_TAILORING_CONFIG(type))}
              className="inline-flex h-11 items-center gap-1.5 border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-3 text-xs uppercase tracking-[0.12em] text-[var(--lk-grey-700)] hover:border-[var(--lk-black)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
            <button
              type="button"
              onClick={() => {
                onApply(draft);
                onClose();
              }}
              className="h-11 flex-1 bg-[var(--lk-maroon)] px-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-ivory)] hover:bg-[var(--lk-maroon-dark)]"
            >
              Apply · {formatINR(product.price + delta)}
            </button>
          </div>
        </div>
      </div>
    </ModalDialog>
  );
}
