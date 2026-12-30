"use client";

import { useState } from "react";
import { Gift, Sparkles, X } from "lucide-react";
import type { Product } from "@/data/products";
import {
  sanitizeMonogramInitials,
  type GiftSpec,
  type MonogramFinish,
  type MonogramFont,
  type MonogramSpec,
} from "@/lib/customize";
import { ModalDialog } from "@/components/ui/ModalDialog";

export function MonogramGiftStudio({
  open,
  onClose,
  product,
  leatherHex,
  monogram,
  gift,
  onApply,
}: {
  open: boolean;
  onClose: () => void;
  product: Product;
  leatherHex: string;
  monogram: MonogramSpec | null;
  gift: GiftSpec;
  onApply: (nextMonogram: MonogramSpec | null, nextGift: GiftSpec) => void;
}) {
  const canMonogram = Boolean(product.monogram?.eligible);
  const placements = product.monogram?.placements ?? ["Interior"];
  const [initials, setInitials] = useState(monogram?.initials ?? "");
  const [finish, setFinish] = useState<MonogramFinish>(
    monogram?.finish ?? product.monogram?.defaultFinish ?? "blind",
  );
  const [font, setFont] = useState<MonogramFont>(monogram?.font ?? "serif");
  const [placement, setPlacement] = useState(
    monogram?.placement ?? placements[0],
  );
  const [giftBox, setGiftBox] = useState(gift.giftBox);
  const [noteText, setNoteText] = useState(gift.noteText);
  const [noteFont, setNoteFont] = useState<"serif" | "script">(gift.noteFont);

  const previewText = sanitizeMonogramInitials(initials);

  const finishStyle =
    finish === "gold"
      ? { color: "#D4AF37", textShadow: "0 1px 1px rgba(0,0,0,0.45)" }
      : finish === "ivory"
        ? { color: "#FDEED6", textShadow: "0 1px 1px rgba(0,0,0,0.35)" }
        : {
            color: "rgba(0,0,0,0.45)",
            textShadow: "0 1px 0 rgba(255,255,255,0.16)",
          };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy="monogram-studio-title"
      variant="modal"
    >
      <div className="max-h-[85dvh] overflow-y-auto bg-[var(--lk-white)] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-[var(--lk-grey-200)] pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[var(--lk-maroon)]" aria-hidden="true" />
            <h2
              id="monogram-studio-title"
              className="font-serif text-2xl text-[var(--lk-black)]"
            >
              Personalisation & Gift Studio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalisation studio"
            className="inline-flex h-9 w-9 items-center justify-center"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-7">
          {canMonogram && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lk-black)]">
                  Hot-Stamp Monogram
                </h3>
                <span className="text-xs text-[var(--lk-maroon)]">
                  Complimentary
                </span>
              </div>

              {/* Tactile Leather Swatch Preview */}
              <div
                aria-live="polite"
                className="relative flex aspect-[16/7] w-full flex-col items-center justify-center border border-[var(--lk-grey-400)] px-6"
                style={{
                  backgroundColor: leatherHex,
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "5px 5px",
                }}
              >
                <span
                  className={`text-4xl tracking-[0.28em] sm:text-5xl ${
                    font === "serif" ? "font-serif" : "font-sans font-light"
                  }`}
                  style={finishStyle}
                >
                  {previewText || "L.K"}
                </span>
                <span className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/70">
                  {placement} · {finish === "blind" ? "Blind Deboss" : `${finish} Foil`}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="mono-initials"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[var(--lk-grey-700)]"
                  >
                    Initials (up to 3 chars)
                  </label>
                  <input
                    id="mono-initials"
                    type="text"
                    maxLength={3}
                    value={initials}
                    onChange={(e) =>
                      setInitials(sanitizeMonogramInitials(e.target.value))
                    }
                    placeholder="A.K"
                    className="mt-1.5 min-h-11 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-3 text-base uppercase tracking-[0.22em]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mono-placement"
                    className="block text-[11px] uppercase tracking-[0.14em] text-[var(--lk-grey-700)]"
                  >
                    Placement Zone
                  </label>
                  <select
                    id="mono-placement"
                    value={placement}
                    onChange={(e) => setPlacement(e.target.value)}
                    className="mt-1.5 h-11 w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] px-3 text-xs"
                  >
                    {placements.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <fieldset>
                  <legend className="text-[11px] uppercase tracking-[0.14em] text-[var(--lk-grey-700)]">
                    Finish
                  </legend>
                  <div className="mt-2 flex gap-2">
                    {(
                      [
                        { id: "blind", label: "Blind" },
                        { id: "gold", label: "Gold Foil" },
                        { id: "ivory", label: "Ivory Foil" },
                      ] as { id: MonogramFinish; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={finish === opt.id}
                        onClick={() => setFinish(opt.id)}
                        className={`min-h-9 flex-1 border px-2 text-xs ${
                          finish === opt.id
                            ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                            : "border-[var(--lk-grey-400)] text-[var(--lk-black)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="text-[11px] uppercase tracking-[0.14em] text-[var(--lk-grey-700)]">
                    Typeface
                  </legend>
                  <div className="mt-2 flex gap-2">
                    {(
                      [
                        { id: "serif", label: "Serif" },
                        { id: "sans", label: "Clean Sans" },
                      ] as { id: MonogramFont; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={font === opt.id}
                        onClick={() => setFont(opt.id)}
                        className={`min-h-9 flex-1 border px-2 text-xs ${
                          font === opt.id
                            ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                            : "border-[var(--lk-grey-400)] text-[var(--lk-black)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <p className="text-[11px] text-[var(--lk-grey-500)]">
                Personalised leather goods are made to order and non-returnable;
                allow +2 business days.
              </p>
            </section>
          )}

          {/* Complimentary Gift Box & Card Note */}
          <section className="space-y-4 border-t border-[var(--lk-grey-200)] pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-[var(--lk-maroon)]" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lk-black)]">
                  Gift Wrapping & Note
                </h3>
              </div>
              <span className="text-xs text-[var(--lk-maroon)]">
                Complimentary
              </span>
            </div>

            <label className="flex items-start gap-3 border border-[var(--lk-grey-400)] bg-[var(--lk-grey-100)] p-3.5 text-sm">
              <input
                type="checkbox"
                checked={giftBox}
                onChange={(e) => setGiftBox(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[var(--lk-maroon)]"
              />
              <span>
                <span className="block font-medium text-[var(--lk-black)]">
                  Signature Maroon Box & Grosgrain Ribbon
                </span>
                <span className="text-xs text-[var(--lk-grey-500)]">
                  Includes unpriced receipt and cotton-rag enclosure card.
                </span>
              </span>
            </label>

            {giftBox && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="gift-note"
                    className="text-[11px] uppercase tracking-[0.14em] text-[var(--lk-grey-700)]"
                  >
                    Handwritten Card Message
                  </label>
                  <span className="text-[11px] text-[var(--lk-grey-500)]">
                    {noteText.length}/140
                  </span>
                </div>
                <textarea
                  id="gift-note"
                  rows={2}
                  maxLength={140}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Write a brief note..."
                  className="w-full border border-[var(--lk-grey-400)] bg-[var(--lk-white)] p-3 text-sm"
                />
                <div className="flex items-center gap-2">
                  {(["serif", "script"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={noteFont === f}
                      onClick={() => setNoteFont(f)}
                      className={`border px-3 py-1 text-xs capitalize ${
                        noteFont === f
                          ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                          : "border-[var(--lk-grey-400)] text-[var(--lk-black)]"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                {noteText.trim() && (
                  <div className="border border-[var(--lk-grey-200)] bg-[#faf7f2] p-5 text-center">
                    <p
                      className={`font-serif text-base text-[var(--lk-black)] ${
                        noteFont === "script" ? "italic" : ""
                      }`}
                    >
                      &ldquo;{noteText}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        <div className="mt-8 flex items-center justify-end gap-3 border-t border-[var(--lk-grey-200)] pt-5">
          <button
            type="button"
            onClick={() => {
              onApply(null, { giftBox: false, noteText: "", noteFont: "serif" });
              onClose();
            }}
            className="min-h-11 border border-[var(--lk-grey-400)] px-5 text-xs uppercase tracking-[0.16em] text-[var(--lk-grey-700)] hover:border-[var(--lk-black)]"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => {
              const nextMono =
                canMonogram && previewText
                  ? { initials: previewText, finish, font, placement }
                  : null;
              onApply(nextMono, { giftBox, noteText: noteText.trim(), noteFont });
              onClose();
            }}
            className="min-h-11 bg-[var(--lk-maroon)] px-7 text-xs font-medium uppercase tracking-[0.2em] text-[var(--lk-ivory)] hover:bg-[var(--lk-maroon-dark)]"
          >
            Save Personalisation
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
