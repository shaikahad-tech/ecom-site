"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Gift, Ruler, Scale, Scissors, Sparkles, X } from "lucide-react";
import type { Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import {
  DEFAULT_TAILORING_CONFIG,
  calculateTailoringDelta,
  summarizeTailoringConfig,
  type FitProfileName,
  type GiftSpec,
  type MonogramSpec,
  type TailoringConfig,
  type TrouserBreak,
} from "@/lib/customize";
import { useStore } from "@/context/store-context";
import { Accordion } from "@/components/ui/Accordion";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { QuantityStepper } from "@/components/cart/QuantityStepper";
import { WishlistButton } from "@/components/product/WishlistButton";
import { TailoringCustomizer } from "@/components/product/TailoringCustomizer";
import { MonogramGiftStudio } from "@/components/product/MonogramGiftStudio";
import { DimensionSpec } from "@/components/product/DimensionSpec";
import { TechnicalSpecPanel } from "@/components/product/TechnicalSpecPanel";
import { StickyPurchaseBar } from "@/components/product/StickyPurchaseBar";

const SIZE_GUIDE_BODY = [
  { size: "XS", chest: [84, 88], waist: [66, 70], hip: [90, 94] },
  { size: "S", chest: [89, 94], waist: [71, 76], hip: [95, 100] },
  { size: "M", chest: [95, 100], waist: [77, 82], hip: [101, 106] },
  { size: "L", chest: [101, 106], waist: [83, 88], hip: [107, 112] },
  { size: "XL", chest: [107, 112], waist: [89, 94], hip: [113, 118] },
];

const SIZE_GUIDE_FLAT = [
  { size: "XS", chest: 50, shoulder: 43, length: 71 },
  { size: "S", chest: 53, shoulder: 45, length: 73 },
  { size: "M", chest: 56, shoulder: 47, length: 75 },
  { size: "L", chest: 59, shoulder: 49, length: 77 },
  { size: "XL", chest: 62, shoulder: 51, length: 79 },
];

const fmtUnit = (cm: number, unit: "cm" | "in") =>
  unit === "cm" ? `${cm}` : `${(cm / 2.54).toFixed(1)}`;

export function ProductDetailsClient({ product }: { product: Product }) {
  const {
    addToCart,
    isCompared,
    toggleCompare,
    recordView,
    fitProfile,
    saveFitProfile,
    isHydrated,
  } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColour, setSelectedColour] = useState(
    product.colours[0]?.name ?? "Signature",
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[0] ?? "M",
  );
  const [quantity, setQuantity] = useState(1);

  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [guideTab, setGuideTab] = useState<"body" | "flat">("body");
  const [guideUnit, setGuideUnit] = useState<"cm" | "in">("cm");
  const [draftFit, setDraftFit] = useState<FitProfileName>(
    fitProfile?.fit ?? "house",
  );
  const [draftBreak, setDraftBreak] = useState<TrouserBreak>(
    fitProfile?.trouserBreak ?? "half",
  );

  const [tailoringOpen, setTailoringOpen] = useState(false);
  const [tailoringConfig, setTailoringConfig] =
    useState<TailoringConfig | null>(null);

  const [studioOpen, setStudioOpen] = useState(false);
  const [monogram, setMonogram] = useState<MonogramSpec | null>(null);
  const [gift, setGift] = useState<GiftSpec>({
    giftBox: false,
    noteText: "",
    noteFont: "serif",
  });

  const primaryCtaRef = useRef<HTMLDivElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    recordView(product.id);
  }, [product.id, recordView]);

  useEffect(() => {
    const el = primaryCtaRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isOutOfStock = product.stockStatus === "out_of_stock";
  const compared = isHydrated && isCompared(product.id);
  const safeImageIdx =
    activeImageIdx >= 0 && activeImageIdx < product.images.length
      ? activeImageIdx
      : 0;
  const activeSwatchHex =
    product.colours.find((c) => c.name === selectedColour)?.hex ?? "#490514";

  const tailoringFee = tailoringConfig
    ? calculateTailoringDelta(tailoringConfig)
    : 0;
  const unitPrice = product.price + tailoringFee;

  const handleAddToBag = () => {
    if (isOutOfStock) return;
    addToCart(
      {
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price: unitPrice,
        image: product.images[0],
        size: selectedSize,
        colour: selectedColour,
        tailoring: tailoringConfig ?? undefined,
        monogram: monogram ?? undefined,
        gift: gift.giftBox ? gift : undefined,
        customizationFee: tailoringFee || undefined,
      },
      quantity,
    );
  };

  const accordionItems = [
    {
      id: "details",
      title: product.materialCare ? "Material & Patina Care" : "Materials & Care",
      content: product.materialCare ? (
        <div className="space-y-2.5">
          <p className="text-xs text-[var(--lk-grey-500)]">
            {product.materialCare.origin} · {product.materialCare.grain}
          </p>
          <ul className="list-disc space-y-1 pl-4">
            {product.materialCare.steps.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : (
        <ul className="list-disc space-y-1.5 pl-4">
          {product.fabricAndCare.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "fit",
      title: "Fit & Proportions",
      content: <p>{product.fitNotes}</p>,
    },
    {
      id: "shipping",
      title: "Shipping & Returns",
      content: (
        <p>
          Complimentary express shipping across India on orders over ₹15,000.
          Returns and size exchanges are accepted within 14 days of delivery in
          unworn condition with original tags. Monogrammed and bespoke pieces
          are made to order.
        </p>
      ),
    },
  ];

  return (
    <>
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Gallery */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--lk-grey-100)]">
              <Image
                src={product.images[safeImageIdx]}
                alt={`${product.name} — view ${safeImageIdx + 1}`}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    aria-pressed={safeImageIdx === idx}
                    className={`relative aspect-[3/4] w-20 overflow-hidden border transition-opacity ${
                      safeImageIdx === idx
                        ? "border-[var(--lk-maroon)] opacity-100"
                        : "border-[var(--lk-grey-400)] opacity-65 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Technical Panels (Left column on desktop for rich scannability) */}
          {(product.outerwearSpec || product.knitwearSpec) && (
            <TechnicalSpecPanel
              outerwearSpec={product.outerwearSpec}
              knitwearSpec={product.knitwearSpec}
            />
          )}

          {product.dimensions && (
            <DimensionSpec
              dimensions={product.dimensions}
              materialCare={product.materialCare}
              onSelectBeltSize={(size) => setSelectedSize(size)}
            />
          )}
        </div>

        {/* Purchase Panel */}
        <div className="lg:col-span-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[var(--lk-grey-500)]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/shop" className="hover:text-[var(--lk-black)]">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/shop?category=${product.category}`}
                  className="hover:text-[var(--lk-black)]"
                >
                  {product.category}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/shop?category=${product.category}&sub=${encodeURIComponent(product.subCategory)}`}
                  className="hover:text-[var(--lk-black)]"
                >
                  {product.subCategory}
                </Link>
              </li>
            </ol>
          </nav>

          <h1 className="mt-4 font-serif text-3xl text-[var(--lk-black)] sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--lk-maroon)]">
            {product.specLine}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <p className="text-xl font-semibold text-[var(--lk-black)]">
              {formatINR(unitPrice)}
            </p>
            {tailoringFee > 0 && (
              <span className="text-xs text-[var(--lk-grey-500)]">
                (Base {formatINR(product.price)} + {formatINR(tailoringFee)} bespoke)
              </span>
            )}
            {product.stockStatus === "low_stock" && (
              <span className="border border-[var(--lk-maroon)]/60 bg-[var(--lk-grey-100)] px-2.5 py-0.5 text-[11px] uppercase tracking-[0.16em] text-[var(--lk-maroon)]">
                Limited Stock
              </span>
            )}
            {product.stockStatus === "out_of_stock" && (
              <span className="bg-[var(--lk-black)] px-2.5 py-0.5 text-[11px] uppercase tracking-[0.16em] text-[var(--lk-white)]">
                Sold Out
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--lk-grey-700)]">
            {product.description}
          </p>
          <p className="mt-3 text-sm italic leading-relaxed text-[var(--lk-grey-500)]">
            {product.editorialNote}
          </p>

          {/* Colour */}
          <div className="mt-8 border-t border-[var(--lk-grey-200)] pt-6">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
              <span className="text-[var(--lk-grey-500)]">Colour</span>
              <span className="font-medium text-[var(--lk-black)]">
                {selectedColour}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colours.map((c) => {
                const active = selectedColour === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColour(c.name)}
                    aria-label={`Select colour ${c.name}`}
                    aria-pressed={active}
                    className={`h-8 w-8 border p-0.5 transition-all ${
                      active
                        ? "border-[var(--lk-maroon)] ring-1 ring-[var(--lk-maroon)]"
                        : "border-[var(--lk-grey-400)] hover:border-[var(--lk-black)]"
                    }`}
                  >
                    <span
                      className="block h-full w-full"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-[var(--lk-grey-500)]">
                Size
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[var(--lk-maroon)] hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {fitProfile ? "Size Guide · Profile Saved" : "Size Guide & Fit"}
                </span>
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={active}
                    className={`min-h-11 min-w-12 border px-4 text-xs tracking-wider transition-colors ${
                      active
                        ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                        : "border-[var(--lk-grey-400)] text-[var(--lk-black)] hover:border-[var(--lk-black)]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bespoke Tailoring Trigger */}
          {product.tailoringType && (
            <div className="mt-6 border border-[var(--lk-grey-400)] bg-[var(--lk-grey-100)] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Scissors className="h-4 w-4 text-[var(--lk-maroon)]" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                    Made-to-Order Customisation
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setTailoringOpen(true)}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--lk-maroon)] underline underline-offset-4"
                >
                  {tailoringConfig ? "Edit" : "Customise"}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-[var(--lk-grey-700)]">
                {tailoringConfig
                  ? summarizeTailoringConfig(tailoringConfig)
                  : "Lapel style, canvas weight, horn/brass buttons, lining tone, hem & monogram."}
              </p>
            </div>
          )}

          {/* Accessories Monogram & Gift Studio Triggers */}
          {(product.monogram?.eligible || product.giftEligible) && (
            <div className="mt-6 space-y-2 border border-[var(--lk-grey-400)] bg-[var(--lk-grey-100)] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {product.monogram?.eligible ? (
                    <Sparkles className="h-4 w-4 text-[var(--lk-maroon)]" aria-hidden="true" />
                  ) : (
                    <Gift className="h-4 w-4 text-[var(--lk-maroon)]" aria-hidden="true" />
                  )}
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
                    {product.monogram?.eligible
                      ? "Monogram & Gift Studio"
                      : "Complimentary Gift Wrapping"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStudioOpen(true)}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--lk-maroon)] underline underline-offset-4"
                >
                  {monogram || gift.giftBox ? "Edit" : "Personalise"}
                </button>
              </div>
              <p className="text-xs text-[var(--lk-grey-700)]">
                {monogram
                  ? `Hot-stamp: ${monogram.initials} (${monogram.finish} · ${monogram.placement})`
                  : product.monogram?.eligible
                    ? "Complimentary blind-deboss, gold or ivory foil initials."
                    : "Signature maroon box with grosgrain ribbon and handwritten card."}
                {gift.giftBox ? " · Gift box included" : ""}
              </p>
            </div>
          )}

          {/* Quantity + Actions */}
          <div ref={primaryCtaRef} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <QuantityStepper
              value={quantity}
              onChange={setQuantity}
              label={product.name}
              min={1}
              size="md"
            />

            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAddToBag}
              className="min-h-12 w-full bg-[var(--lk-maroon)] px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[var(--lk-ivory)] transition-colors hover:bg-[var(--lk-maroon-dark)] disabled:cursor-not-allowed disabled:bg-[var(--lk-grey-200)] disabled:text-[var(--lk-grey-700)] sm:w-auto sm:flex-1"
            >
              {isOutOfStock ? "Sold Out" : "Add to Bag"}
            </button>

            <WishlistButton
              productId={product.id}
              productName={product.name}
              variant="outlined"
            />

            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              aria-label={compared ? "Remove from compare" : "Add to compare"}
              aria-pressed={compared}
              className={`inline-flex h-12 w-full items-center justify-center border transition-colors sm:w-12 ${
                compared
                  ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                  : "border-[var(--lk-grey-400)] text-[var(--lk-black)] hover:border-[var(--lk-black)]"
              }`}
            >
              <Scale className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10">
            <Accordion items={accordionItems} defaultOpenId="details" />
          </div>
        </div>
      </div>

      {/* Size Guide + Flat Garment Chart + Saved Fit Profile */}
      <ModalDialog
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        ariaLabelledBy="size-guide-title"
        variant="modal"
      >
        <div className="max-h-[85dvh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[var(--lk-grey-200)] pb-4">
            <h2
              id="size-guide-title"
              className="font-serif text-2xl text-[var(--lk-black)]"
            >
              Size Guide & Saved Fit Profile
            </h2>
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              aria-label="Close size guide"
              className="inline-flex h-9 w-9 items-center justify-center"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2" role="tablist">
              {(
                [
                  { id: "body", label: "Body Guide" },
                  { id: "flat", label: "Flat Garment" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={guideTab === t.id}
                  onClick={() => setGuideTab(t.id)}
                  className={`border px-3 py-1.5 text-xs uppercase tracking-[0.14em] ${
                    guideTab === t.id
                      ? "border-[var(--lk-maroon)] bg-[var(--lk-maroon)] text-[var(--lk-ivory)]"
                      : "border-[var(--lk-grey-400)] text-[var(--lk-black)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex gap-1">
              {(["cm", "in"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  aria-pressed={guideUnit === u}
                  onClick={() => setGuideUnit(u)}
                  className={`border px-2.5 py-1 text-xs uppercase ${
                    guideUnit === u
                      ? "border-[var(--lk-black)] bg-[var(--lk-black)] text-[var(--lk-white)]"
                      : "border-[var(--lk-grey-400)] text-[var(--lk-black)]"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          {guideTab === "body" ? (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="visually-hidden">
                  LOWKEY body measurements in {guideUnit}
                </caption>
                <thead>
                  <tr className="border-b border-[var(--lk-grey-200)] text-xs uppercase tracking-[0.16em] text-[var(--lk-grey-500)]">
                    <th scope="col" className="py-2.5 pr-4">Size</th>
                    <th scope="col" className="py-2.5 pr-4">Chest ({guideUnit})</th>
                    <th scope="col" className="py-2.5 pr-4">Waist ({guideUnit})</th>
                    <th scope="col" className="py-2.5">Hip ({guideUnit})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lk-grey-200)] text-[var(--lk-grey-700)]">
                  {SIZE_GUIDE_BODY.map((row) => (
                    <tr key={row.size}>
                      <th scope="row" className="py-2.5 pr-4 font-medium text-[var(--lk-black)]">
                        {row.size}
                      </th>
                      <td className="py-2.5 pr-4">
                        {fmtUnit(row.chest[0], guideUnit)}–{fmtUnit(row.chest[1], guideUnit)}
                      </td>
                      <td className="py-2.5 pr-4">
                        {fmtUnit(row.waist[0], guideUnit)}–{fmtUnit(row.waist[1], guideUnit)}
                      </td>
                      <td className="py-2.5">
                        {fmtUnit(row.hip[0], guideUnit)}–{fmtUnit(row.hip[1], guideUnit)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <p className="mb-3 text-xs text-[var(--lk-grey-500)]">
                Measure a jacket you already own laid flat seam-to-seam.
              </p>
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--lk-grey-200)] text-xs uppercase tracking-[0.16em] text-[var(--lk-grey-500)]">
                    <th scope="col" className="py-2.5 pr-4">Size</th>
                    <th scope="col" className="py-2.5 pr-4">Pit-to-Pit ({guideUnit})</th>
                    <th scope="col" className="py-2.5 pr-4">Shoulder ({guideUnit})</th>
                    <th scope="col" className="py-2.5">Back Length ({guideUnit})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lk-grey-200)] text-[var(--lk-grey-700)]">
                  {SIZE_GUIDE_FLAT.map((row) => (
                    <tr key={row.size}>
                      <th scope="row" className="py-2.5 pr-4 font-medium text-[var(--lk-black)]">
                        {row.size}
                      </th>
                      <td className="py-2.5 pr-4">{fmtUnit(row.chest, guideUnit)}</td>
                      <td className="py-2.5 pr-4">{fmtUnit(row.shoulder, guideUnit)}</td>
                      <td className="py-2.5">{fmtUnit(row.length, guideUnit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Save Fit Profile locally */}
          <div className="mt-6 border-t border-[var(--lk-grey-200)] pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--lk-black)]">
              Save Fit Preference (Stored Locally)
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <select
                aria-label="Preferred fit"
                value={draftFit}
                onChange={(e) => setDraftFit(e.target.value as FitProfileName)}
                className="h-10 border border-[var(--lk-grey-400)] px-3"
              >
                <option value="house">House Tailored</option>
                <option value="slim">Slim Fit</option>
                <option value="relaxed">Relaxed Fit</option>
              </select>
              <select
                aria-label="Preferred trouser break"
                value={draftBreak}
                onChange={(e) => setDraftBreak(e.target.value as TrouserBreak)}
                className="h-10 border border-[var(--lk-grey-400)] px-3"
              >
                <option value="half">Half Break</option>
                <option value="no-break">No Break</option>
                <option value="full">Full Break</option>
              </select>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  saveFitProfile({ fit: draftFit, trouserBreak: draftBreak });
                  setSizeGuideOpen(false);
                }}
                className="bg-[var(--lk-maroon)] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--lk-ivory)]"
              >
                Save Fit Profile
              </button>
              {fitProfile && (
                <button
                  type="button"
                  onClick={() => saveFitProfile(null)}
                  className="border border-[var(--lk-grey-400)] px-4 py-2 text-xs uppercase tracking-[0.14em] text-[var(--lk-grey-700)]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </ModalDialog>

      {/* Bespoke Tailoring Drawer */}
      {product.tailoringType && (
        <TailoringCustomizer
          open={tailoringOpen}
          onClose={() => setTailoringOpen(false)}
          product={product}
          config={tailoringConfig ?? DEFAULT_TAILORING_CONFIG(product.tailoringType)}
          onApply={setTailoringConfig}
        />
      )}

      {/* Monogram & Gift Studio */}
      {(product.monogram?.eligible || product.giftEligible) && (
        <MonogramGiftStudio
          open={studioOpen}
          onClose={() => setStudioOpen(false)}
          product={product}
          leatherHex={activeSwatchHex}
          monogram={monogram}
          gift={gift}
          onApply={(nextMono, nextGift) => {
            setMonogram(nextMono);
            setGift(nextGift);
          }}
        />
      )}

      {/* Sticky Purchase Bar */}
      <StickyPurchaseBar
        visible={showStickyBar}
        product={product}
        selectedColour={selectedColour}
        selectedSize={selectedSize}
        totalPrice={unitPrice}
        onChangeSize={setSelectedSize}
        onAddToBag={handleAddToBag}
      />
    </>
  );
}
