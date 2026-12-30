# LOWKEY — Quiet Luxury Storefront

A technical-round Next.js App Router e-commerce storefront for **LOWKEY**, featuring understated editorial design, URL-synchronized catalog filtering, persistent bag and wishlist state, and accessible native `<dialog>` drawers and modals.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Scripts

```bash
npm test            # Domain unit tests (uses npx tsx --test)
npm run lint        # ESLint
npx tsc --noEmit    # Strict TypeScript check
npm run build       # Next.js production build
```

## Features

- **Home (`/`)**: Full-bleed editorial hero with single CTA, 4 department tiles, New Arrivals, Brand Story on `#490514` maroon, Bestsellers, and validated Newsletter dispatch form.
- **Shop (`/shop`)**: 20 curated pieces across 4 categories (`Outerwear`, `Tailoring`, `Knitwear`, `Accessories`) in INR (`₹`). URL-synced filters (`category`, `sub`, `size`, `colour`, `maxPrice`, `warmth`, `weather`, `monogram`, `q`) and sorting (`featured`, `newest`, `price-asc`, `price-desc`), mobile `<dialog>` filter drawer, **Tailoring Full Looks & Cloth/Construction Matrix**, and **Accessories Monogrammable** callout.
- **Product (`/product/[slug]`)**:
  - **Bespoke Tailoring Atelier (`<dialog>`)**: Lapel style, canvas construction (with live guardrails), horn/corozo/mother-of-pearl/brass buttons, lining finish & tone, trouser pleat/waist/break/4.5cm turn-up cuff/inseam, shirt collar/cuff, fit profile, and complimentary monogram with live preview and INR delta pricing.
  - **Accessories Monogram & Gift Studio (`<dialog>`)**: Live tactile leather-grain hot-stamp preview (`blind` / `gold` / `ivory` foil, `serif` / `sans`, placement zone), complimentary maroon gift box + cotton-rag note card (`≤140` chars), flat SVG dimension schematics (`bag` laptop fit, `slg`, `eyewear` `48-21-145`, `scarf`), **Interactive Belt Length Calculator**, and 3-stage leather patina progression.
  - **Outerwear & Knitwear Technical Panels**: Warmth Index (`1–4`, ambient temperature range, GSM weight, wind/water/breathability, silhouette & layering compatibility) and Knit Gauge comparison (`Fine 16 GG`, `Mid 12 GG`, `Heavy 5 GG`) + origin & 4-row Care Matrix.
  - **Size Guide (`Body Guide` vs `Flat Garment` with `cm`/`in` toggle & locally saved Fit Profile)**, **Complete-the-Look bundle builder**, **Sticky PDP Purchase Bar**, and **Recently Viewed LRU strip**.
- **Side-by-Side Compare Drawer**: Queue up to 3 pieces from any card or PDP; persistent bottom bar opens a comparison modal with a **`Show Differences Only`** toggle and direct `Add to Bag`.
- **Cart (`/cart` & Slide-in Drawer)**: Native `<dialog>` slide-in bag drawer plus dedicated `/cart` page with quantity controls, item removal, subtotal, and complimentary shipping progress bar (`₹15,000` threshold; `₹450` standard shipping below threshold).
- **Checkout (`/checkout` & `/checkout/confirmation`)**: Validated shipping address form with `autocomplete` attributes, order summary, clearly labelled **Demo Payment Mode** (no card details collected), and `LK-YYYY-XXXX` confirmation stored in `sessionStorage` (no PII in URL).
- **Wishlist (`/wishlist`), Search (`/search`), About (`/about`), Contact (`/contact`), Custom 404, `robots.txt`, Web Manifest, & Sitemap (`/sitemap.xml`)**.

## Design & Architecture Decisions

- **Palette & Typography**: Built around `#490514` maroon (sampled directly from `public/lowkey-logo.jpg`), `#2E030C` dark maroon, `#FDEED6` ivory (exclusively on maroon surfaces), `#FFFFFF` white, `#0E0E0E` ink, and WCAG-compliant neutral greys (`--lk-grey-400: #8a837d` for interactive control borders). Headings use `Cormorant Garamond` (`400`) and UI/body uses `Inter` via `next/font/google`.
- **Hydration-Safe Persistence**: Cart and wishlist state live in `StoreProvider` (`context/store-context.tsx`) backed by `useSyncExternalStore` over validated `localStorage` snapshots — zero `useEffect` state sync, zero hydration mismatches, and cross-tab synchronization.
- **Native `<dialog>` Overlays**: Drawers and modals use native `<dialog>` with `showModal()` for top-layer rendering, `inert` background, `Esc` dismissal, focus restoration, and `overscroll-behavior: contain` scroll containment.
- **Deep Domain Modules**: Pure logic for catalog filtering (`lib/catalog.ts`), cart/shipping math (`lib/cart.ts`), config constants (`lib/config.ts`), and form validation (`lib/validation.ts`) is decoupled from React UI and tested at its public interfaces (`lib/__tests__/domain.test.ts`).

## Image Credits & Assets

All **16 local images** inside `public/images/v2/` are **100% free of human figures** (garment-only still-life, flat-lay, rack, leather goods, eyewear, and tailoring detail photography). Versioned under `/images/v2/` to guarantee clean cache invalidation.

- `public/lowkey-logo.jpg`: Generated to match the brand specification (`#490514` maroon background, `#FDEED6` ivory serif wordmark, shopping bag over `L`, swoosh underline, and four-point sparkle) because the original attachment was not present in the workspace. Replace this single file to swap in the original asset.
- **Generated Local Studio Assets** (`public/images/v2/`): `lk-atelier-bench.jpg`, `lk-cashmere-turtle.jpg`, `lk-merino-cardigan.jpg`, `lk-oxblood-tote.jpg`, `lk-cashmere-scarf.jpg`.
- **Unsplash (Free Unsplash License, stored locally in `public/images/v2/`)**:
  - `lk-hero-rack.jpg` / `lk-coat-detail.jpg` (portrait crop) — `https://images.unsplash.com/photo-1558769132-cb1aea458c5e`
  - `lk-outerwear-rack.jpg` — `https://images.unsplash.com/photo-1501127122-f385ca6ddd9d`
  - `lk-blazer-sleeves.jpg` — `https://images.unsplash.com/photo-1553315164-49bb0615e0c6`
  - `lk-ivory-trousers.jpg` — `https://images.unsplash.com/photo-1603400521630-9f2de124b33b`
  - `lk-poplin-shirts.jpg` — `https://images.unsplash.com/photo-1542058186993-286fdce0b580`
  - `lk-sunglasses.jpg` — `https://images.unsplash.com/photo-1654257650833-b7398115275a`
  - `lk-cardholder.jpg` — `https://images.unsplash.com/photo-1629958513881-a086d21383cd`
  - `lk-belts.jpg` — `https://images.unsplash.com/photo-1546314066-34f5be472f5d`
  - `lk-knit-stack.jpg` — `https://images.unsplash.com/photo-1632477443572-dd0aa40fc27c`
  - `lk-knit-maroon-stack.jpg` — `https://images.unsplash.com/photo-1638443883232-18ab7f985541`

## Known Limitations

- **Demo Checkout**: Checkout validates shipping fields and records a `sessionStorage` demo order reference without processing payments or persisting orders to a backend database.
- **Newsletter & Contact Forms**: Submit client-side with validation and accessible confirmation messages; no email delivery backend is connected.
- **Shared Studio Imagery**: 16 distinct local human-free photographs cover the 20-product catalog (a few secondary SKUs share a category still-life shot).
- **Test Runner**: `npm test` invokes `npx tsx --test` (not bundled in `devDependencies` due to peer-dependency conflicts with ESLint 10 / `@types/node` 20).
