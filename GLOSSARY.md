# LOWKEY Domain Glossary

Canonical terms for the LOWKEY storefront domain.

## Catalog & Merchandising

- **Product**: A sellable garment or accessory in the catalog, identified by a unique `id` and URL `slug`, belonging to one **Category** and one **SubCategory**.
- **Category**: One of the four collection pillars: `Outerwear`, `Tailoring`, `Knitwear`, or `Accessories`.
- **SubCategory**: Fine-grained grouping inside a **Category** (e.g., `Blazers`, `Trousers`, `Bags`, `Small Leather Goods`, `Belts`, `Eyewear`, `Cashmere`).
- **ColourSwatch**: A named colourway (`name` + `hex`) available for a **Product**.
- **SizeCode**: Union of valid sizing values (`XS`, `S`, `M`, `L`, `XL`, `One Size`).
- **StockStatus**: Availability state of a **Product**: `in_stock`, `low_stock`, or `out_of_stock`.
- **WarmthIndex**: Four-level outerwear warmth classification (`1 · Breathable` through `4 · Deep Winter`) paired with ambient temperature suitability.
- **KnitGauge**: Knit density classification (`Fine 16 GG`, `Mid 12 GG`, `Heavy 5 GG`) guiding drape and layering.

## Personalisation & Bespoke

- **TailoringConfig**: Made-to-order configuration attached to a Tailoring **LineItem** (lapel, canvas, buttons, lining, trouser break/cuff, collar/cuff, fit profile, and optional monogram).
- **MonogramSpec**: Complimentary hot-stamped initials (`1–3` uppercase characters), finish (`blind`, `gold`, or `ivory`), font, and placement zone on eligible leather goods.
- **GiftSpec**: Complimentary maroon box wrapping and optional cotton-rag note card (`≤140` characters).
- **FitProfile**: Optional client-saved tailoring preference (`House Tailored`, `Slim`, or `Relaxed`, default trouser break, and flat/body measurements in cm) stored in `localStorage`.

## Bag, Comparison & Checkout

- **Bag** (`cart` in route paths): Active collection of **LineItem** entries persisted in `localStorage`.
- **LineItem**: A **Product** paired with `size`, `colour`, positive integer `quantity`, and optional **TailoringConfig**, **MonogramSpec**, or **GiftSpec**.
- **CompareSet**: Up to `3` **Product** IDs queued for side-by-side specification comparison.
- **RecentlyViewed**: LRU list of up to `6` previously visited **Product** IDs persisted in `localStorage`.
- **FreeShippingThreshold**: Order subtotal (`₹15,000`) at or above which complimentary express shipping applies.
- **StandardShipping**: Flat shipping fee (`₹450`) applied when a non-empty **Bag** is below **FreeShippingThreshold**.
- **OrderNumber**: Formatted confirmation reference (`LK-YYYY-XXXX`) generated when a **DemoOrder** is placed.
- **DemoOrder**: A simulated checkout submission validating shipping details without collecting payment card details.

## Wishlist

- **Wishlist**: The customer's saved list of **Product** IDs persisted in `localStorage`.
