import type { GarmentType, MonogramFinish } from "../lib/customize";

export type Category = "Outerwear" | "Tailoring" | "Knitwear" | "Accessories";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export type SizeCode = "XS" | "S" | "M" | "L" | "XL" | "One Size";

export interface ColourSwatch {
  name: string;
  hex: string;
}

export interface OuterwearSpec {
  warmth: 1 | 2 | 3 | 4;
  tempRange: string;
  gsm?: number;
  weightClass: string;
  cut: string;
  shoulder: string;
  length: string;
  lining: string;
  wind: 1 | 2 | 3;
  water: "None" | "Mist-resistant" | "Water-repellent";
  breathability: 1 | 2 | 3;
  fitsOver: string;
}

export interface KnitwearSpec {
  gauge: "Fine" | "Mid" | "Heavy";
  gaugeLabel: string;
  origin: string;
  careMatrix: {
    wash: string;
    dry: string;
    pilling: string;
    storage: string;
  };
}

export interface AccessoryDimensions {
  kind: "bag" | "slg" | "belt" | "eyewear" | "scarf";
  summary: string;
  rows: { label: string; value: string }[];
  note?: string;
}

export interface MaterialCareSpec {
  origin: string;
  grain: string;
  patinaNote?: string;
  swatches?: [string, string, string];
  steps: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  subCategory: string;
  price: number;
  specLine: string;
  description: string;
  editorialNote: string;
  fabricAndCare: string[];
  fitNotes: string;
  sizes: readonly SizeCode[];
  colours: ColourSwatch[];
  stockStatus: StockStatus;
  images: string[];
  isNewArrival?: boolean;
  isBestseller?: boolean;
  layerRole?: "base" | "mid" | "outer";
  tailoringType?: GarmentType;
  structureLevel?: 1 | 2 | 3 | 4 | 5;
  formalityLevel?: 1 | 2 | 3 | 4 | 5;
  outerwearSpec?: OuterwearSpec;
  knitwearSpec?: KnitwearSpec;
  monogram?: {
    eligible: boolean;
    defaultFinish: MonogramFinish;
    placements: string[];
  };
  giftEligible?: boolean;
  dimensions?: AccessoryDimensions;
  materialCare?: MaterialCareSpec;
}

export const CATEGORIES: readonly Category[] = [
  "Outerwear",
  "Tailoring",
  "Knitwear",
  "Accessories",
] as const;

export const SUBCATEGORIES_BY_CATEGORY: Record<Category, readonly string[]> = {
  Outerwear: ["Overcoats", "Trenches", "Car Coats", "Leather", "Dusters"],
  Tailoring: ["Blazers", "Trousers", "Shirts", "Waistcoats"],
  Knitwear: ["Turtlenecks", "Cardigans", "Crewnecks", "Polos", "Vests"],
  Accessories: ["Bags", "Small Leather Goods", "Belts", "Eyewear", "Cashmere"],
};

export const PRODUCTS: readonly Product[] = [
  // OUTERWEAR (5)
  {
    id: "lk-out-01",
    slug: "alder-double-faced-overcoat",
    name: "Alder Double-Faced Overcoat",
    category: "Outerwear",
    subCategory: "Overcoats",
    price: 38500,
    specLine: "100% Virgin Wool · 620 GSM",
    description:
      "Unlined double-faced virgin wool overcoat with hand-finished seams, dropped shoulders, and horn button closure.",
    editorialNote:
      "Cut with generous volume through the chest so it drapes effortlessly over heavy knitwear or structured tailoring.",
    fabricAndCare: [
      "100% Australian virgin wool (620 gsm)",
      "Unlined hand-split seam construction",
      "Corozo and natural horn buttons",
      "Dry clean only; steam lightly on reverse",
    ],
    fitNotes: "Relaxed architectural fit. Take your usual size for layering.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Camel", hex: "#B89B78" },
      { name: "Oxblood", hex: "#490514" },
      { name: "Obsidian", hex: "#0E0E0E" },
    ],
    stockStatus: "in_stock",
    images: ["/images/v2/lk-coat-detail.jpg", "/images/v2/lk-hero-rack.jpg"],
    isNewArrival: true,
    layerRole: "outer",
    outerwearSpec: {
      warmth: 4,
      tempRange: "0°C – 12°C",
      gsm: 620,
      weightClass: "Substantial",
      cut: "Longline Overcoat",
      shoulder: "Dropped",
      length: "Mid-calf",
      lining: "Unlined hand-split",
      wind: 3,
      water: "Mist-resistant",
      breathability: 2,
      fitsOver: "Heavy 5 GG knits & structured blazers — stay true to size.",
    },
  },
  {
    id: "lk-out-02",
    slug: "monolith-storm-trench",
    name: "Monolith Storm Trench",
    category: "Outerwear",
    subCategory: "Trenches",
    price: 32000,
    specLine: "Organic Cotton Gabardine",
    description:
      "Water-repellent organic cotton gabardine trench with concealed placket, storm welt pockets, and detachable throat latch.",
    editorialNote:
      "Stripped of traditional epaulettes for a cleaner, unbroken shoulder line.",
    fabricAndCare: [
      "100% tightly woven organic cotton gabardine",
      "PFC-free water-repellent finish",
      "Cupro half-lining across yoke and sleeves",
      "Specialist dry clean",
    ],
    fitNotes: "True to size with a straight column silhouette.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Stone", hex: "#D6CFC5" },
      { name: "Espresso", hex: "#3B2820" },
    ],
    stockStatus: "in_stock",
    images: [
      "/images/v2/lk-outerwear-rack.jpg",
      "/images/v2/lk-coat-detail.jpg",
    ],
    isBestseller: true,
    layerRole: "outer",
    outerwearSpec: {
      warmth: 2,
      tempRange: "12°C – 22°C",
      weightClass: "Mid-weight",
      cut: "Column Trench",
      shoulder: "Straight Set-in",
      length: "Knee",
      lining: "Half cupro",
      wind: 3,
      water: "Water-repellent",
      breathability: 3,
      fitsOver: "Sized for fine 16 GG to mid 12 GG knits or single-breasted tailoring.",
    },
  },
  {
    id: "lk-out-03",
    slug: "atelier-cropped-car-coat",
    name: "Atelier Cropped Car Coat",
    category: "Outerwear",
    subCategory: "Car Coats",
    price: 27500,
    specLine: "Merino Wool & Cashmere Blend",
    description:
      "Mid-thigh brushed wool-cashmere car coat featuring a softly structured collar and deep welt pockets.",
    editorialNote:
      "Designed for transitional city wear, pairing cleanly with high-waisted pleated trousers.",
    fabricAndCare: [
      "85% merino wool, 15% cashmere",
      "Full viscose-twill lining",
      "Dry clean only",
    ],
    fitNotes: "Boxy, slightly cropped length.",
    sizes: ["XS", "S", "M", "L"],
    colours: [
      { name: "Charcoal", hex: "#363636" },
      { name: "Oxblood", hex: "#490514" },
    ],
    stockStatus: "low_stock",
    images: ["/images/v2/lk-hero-rack.jpg", "/images/v2/lk-blazer-sleeves.jpg"],
    layerRole: "outer",
    outerwearSpec: {
      warmth: 3,
      tempRange: "6°C – 16°C",
      gsm: 460,
      weightClass: "Mid-heavy",
      cut: "Cropped Car Coat",
      shoulder: "Relaxed",
      length: "Mid-thigh",
      lining: "Full lining",
      wind: 3,
      water: "Mist-resistant",
      breathability: 2,
      fitsOver: "12 GG cashmere knitwear and poplin shirting.",
    },
  },
  {
    id: "lk-out-04",
    slug: "vesper-leather-blouson",
    name: "Vesper Leather Blouson",
    category: "Outerwear",
    subCategory: "Leather",
    price: 54000,
    specLine: "Vegetable-Tanned Lambskin",
    description:
      "Supple vegetable-tanned lambskin blouson with minimalist ribbed hem, two-way brushed gunmetal zip, and clean point collar.",
    editorialNote:
      "Tumbled for a matte, velvety handfeel that softens further with wear.",
    fabricAndCare: [
      "100% full-grain vegetable-tanned lambskin",
      "100% cupro lining",
      "Specialist leather clean only",
    ],
    fitNotes: "Slightly cropped waist with relaxed sleeves.",
    sizes: ["S", "M", "L", "XL"],
    colours: [
      { name: "Obsidian", hex: "#0E0E0E" },
      { name: "Espresso", hex: "#3B2820" },
    ],
    stockStatus: "in_stock",
    images: ["/images/v2/lk-atelier-bench.jpg", "/images/v2/lk-coat-detail.jpg"],
    layerRole: "outer",
    outerwearSpec: {
      warmth: 2,
      tempRange: "12°C – 22°C",
      weightClass: "Substantial",
      cut: "Cropped Blouson",
      shoulder: "Relaxed",
      length: "Waist",
      lining: "Full cupro",
      wind: 3,
      water: "Mist-resistant",
      breathability: 1,
      fitsOver: "Lightweight tees, fine merino vests, and 16 GG crewnecks.",
    },
  },
  {
    id: "lk-out-05",
    slug: "solstice-linen-duster",
    name: "Solstice Linen Duster",
    category: "Outerwear",
    subCategory: "Dusters",
    price: 22500,
    specLine: "Belgian Linen & Mulberry Silk",
    description:
      "Lightweight Belgian linen-silk duster coat with open front, tie belt, and elongated side vents.",
    editorialNote:
      "An unhurried layer engineered for humid evenings and warm-weather travel.",
    fabricAndCare: [
      "72% Belgian linen, 28% mulberry silk",
      "French-seamed interior",
      "Dry clean or gentle cold hand wash",
    ],
    fitNotes: "Fluid, oversized drape. Size down if between sizes.",
    sizes: ["XS", "S", "M", "L"],
    colours: [
      { name: "Ivory", hex: "#F5EFE6" },
      { name: "Sand", hex: "#C8B8A2" },
    ],
    stockStatus: "out_of_stock",
    images: [
      "/images/v2/lk-outerwear-rack.jpg",
      "/images/v2/lk-poplin-shirts.jpg",
    ],
    layerRole: "outer",
    outerwearSpec: {
      warmth: 1,
      tempRange: "20°C+",
      gsm: 210,
      weightClass: "Lightweight",
      cut: "Fluid Duster",
      shoulder: "Dropped",
      length: "Mid-calf",
      lining: "Unlined French seams",
      wind: 1,
      water: "None",
      breathability: 3,
      fitsOver: "Sleeveless knits, linen tailoring, and poplin shirts.",
    },
  },

  // TAILORING (5)
  {
    id: "lk-tai-01",
    slug: "marlow-single-breasted-blazer",
    name: "Marlow Single-Breasted Blazer",
    category: "Tailoring",
    subCategory: "Blazers",
    price: 26500,
    specLine: "Super 120s Barathea Wool",
    description:
      "Soft-shouldered single-breasted blazer tailored from dry-hand Italian barathea wool with a single horn button.",
    editorialNote:
      "Constructed with floating horsehair canvas for natural movement without stiffness.",
    fabricAndCare: [
      "100% Super 120s Italian virgin wool",
      "100% Bemberg cupro lining",
      "Dry clean only",
    ],
    fitNotes: "Tailored through the shoulder with an elongated, straight torso.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Charcoal", hex: "#363636" },
      { name: "Obsidian", hex: "#0E0E0E" },
      { name: "Oxblood", hex: "#490514" },
    ],
    stockStatus: "in_stock",
    images: [
      "/images/v2/lk-blazer-sleeves.jpg",
      "/images/v2/lk-atelier-bench.jpg",
    ],
    isNewArrival: true,
    layerRole: "mid",
    tailoringType: "blazer",
    structureLevel: 4,
    formalityLevel: 4,
  },
  {
    id: "lk-tai-02",
    slug: "column-pleated-wool-trouser",
    name: "Column Pleated Wool Trouser",
    category: "Tailoring",
    subCategory: "Trousers",
    price: 15500,
    specLine: "Tropical Virgin Wool · 240 GSM",
    description:
      "High-rise, double-pleated wide-leg trousers in fluid tropical-weight wool with extended tab waistband.",
    editorialNote:
      "Designed to pool subtly at the shoe for an unbroken vertical line.",
    fabricAndCare: [
      "100% tropical virgin wool (240 gsm)",
      "Half-lined to the knee in cupro",
      "Dry clean only",
    ],
    fitNotes: "High-waisted, wide leg. True to waist size.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Ivory", hex: "#F5EFE6" },
      { name: "Obsidian", hex: "#0E0E0E" },
      { name: "Charcoal", hex: "#363636" },
    ],
    stockStatus: "in_stock",
    images: [
      "/images/v2/lk-ivory-trousers.jpg",
      "/images/v2/lk-blazer-sleeves.jpg",
    ],
    isBestseller: true,
    layerRole: "base",
    tailoringType: "trouser",
    structureLevel: 3,
    formalityLevel: 4,
  },
  {
    id: "lk-tai-03",
    slug: "atelier-poplin-shirt",
    name: "Atelier Poplin Shirt",
    category: "Tailoring",
    subCategory: "Shirts",
    price: 11200,
    specLine: "Egyptian Long-Staple Cotton",
    description:
      "Crisp high-density cotton poplin shirt featuring a concealed placket, mother-of-pearl buttons, and curved gusset hem.",
    editorialNote:
      "Woven with extra-long-staple yarn for a quiet, papery lustre.",
    fabricAndCare: [
      "100% extra-long-staple Egyptian cotton",
      "Mother-of-pearl buttons",
      "Machine wash cold gentle; line dry",
    ],
    fitNotes: "Relaxed tailoring. True to size.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Ivory", hex: "#F5EFE6" },
      { name: "Obsidian", hex: "#0E0E0E" },
    ],
    stockStatus: "in_stock",
    images: [
      "/images/v2/lk-poplin-shirts.jpg",
      "/images/v2/lk-ivory-trousers.jpg",
    ],
    isNewArrival: true,
    layerRole: "base",
    tailoringType: "shirt",
    structureLevel: 2,
    formalityLevel: 4,
  },
  {
    id: "lk-tai-04",
    slug: "verge-double-breasted-jacket",
    name: "Verge Double-Breasted Jacket",
    category: "Tailoring",
    subCategory: "Blazers",
    price: 29800,
    specLine: "78% Virgin Wool · 22% Silk",
    description:
      "Peak-lapel double-breasted jacket in fine wool-silk twill with jetted pockets and working surgeon cuffs.",
    editorialNote:
      "Balances sharp lapel geometry with an unpadded, natural shoulder.",
    fabricAndCare: [
      "78% virgin wool, 22% mulberry silk",
      "100% cupro lining",
      "Dry clean only",
    ],
    fitNotes: "Structured waist with relaxed shoulder.",
    sizes: ["S", "M", "L", "XL"],
    colours: [
      { name: "Oxblood", hex: "#490514" },
      { name: "Espresso", hex: "#3B2820" },
    ],
    stockStatus: "low_stock",
    images: [
      "/images/v2/lk-atelier-bench.jpg",
      "/images/v2/lk-blazer-sleeves.jpg",
    ],
    layerRole: "mid",
    tailoringType: "blazer",
    structureLevel: 5,
    formalityLevel: 5,
  },
  {
    id: "lk-tai-05",
    slug: "sable-tailored-waistcoat",
    name: "Sable Tailored Waistcoat",
    category: "Tailoring",
    subCategory: "Waistcoats",
    price: 13800,
    specLine: "Virgin Wool Barathea",
    description:
      "Sleeveless longline waistcoat with clean V-neckline, tonal back cinch, and welt pockets.",
    editorialNote: "Styled solo or layered beneath the Marlow Blazer.",
    fabricAndCare: [
      "100% virgin wool barathea",
      "Cupro back panel",
      "Dry clean only",
    ],
    fitNotes: "Close, tailored fit.",
    sizes: ["XS", "S", "M", "L"],
    colours: [
      { name: "Obsidian", hex: "#0E0E0E" },
      { name: "Stone", hex: "#D6CFC5" },
    ],
    stockStatus: "in_stock",
    images: [
      "/images/v2/lk-ivory-trousers.jpg",
      "/images/v2/lk-poplin-shirts.jpg",
    ],
    layerRole: "mid",
    tailoringType: "waistcoat",
    structureLevel: 3,
    formalityLevel: 3,
  },

  // KNITWEAR (5)
  {
    id: "lk-kni-01",
    slug: "cloud-cashmere-turtleneck",
    name: "Cloud Cashmere Turtleneck",
    category: "Knitwear",
    subCategory: "Turtlenecks",
    price: 18900,
    specLine: "12-Gauge Mongolian Cashmere",
    description:
      "12-gauge Mongolian cashmere turtleneck knit with seamless tubular rib collar and saddle shoulders.",
    editorialNote:
      "Brushed gently for warmth without bulk, designed to sit cleanly beneath outerwear.",
    fabricAndCare: [
      "100% Grade-A Inner Mongolian cashmere",
      "Hand wash cold with wool detergent; dry flat",
    ],
    fitNotes: "Relaxed yet refined fit. True to size.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Ivory", hex: "#F5EFE6" },
      { name: "Camel", hex: "#B89B78" },
      { name: "Obsidian", hex: "#0E0E0E" },
    ],
    stockStatus: "in_stock",
    images: [
      "/images/v2/lk-cashmere-turtle.jpg",
      "/images/v2/lk-knit-maroon-stack.jpg",
    ],
    isBestseller: true,
    layerRole: "mid",
    knitwearSpec: {
      gauge: "Mid",
      gaugeLabel: "12 GG · 3-Season",
      origin: "Inner Mongolia",
      careMatrix: {
        wash: "Air 3–4 wears; cold hand wash max 30°C",
        dry: "Press gently in towel; dry flat in shade",
        pilling: "Brush friction zones with cedar comb",
        storage: "Fold with cedar block — never hang",
      },
    },
  },
  {
    id: "lk-kni-02",
    slug: "ribbed-merino-cardigan",
    name: "Ribbed Merino Cardigan",
    category: "Knitwear",
    subCategory: "Cardigans",
    price: 16400,
    specLine: "5-Gauge Extra-Fine Merino",
    description:
      "Heavyweight 5-gauge extra-fine merino wool cardigan with deep V-neck and smoked horn buttons.",
    editorialNote:
      "Substantial enough to double as light outerwear during crisp mornings.",
    fabricAndCare: [
      "100% extra-fine Australian merino wool",
      "Hand wash cold; dry flat on towel",
    ],
    fitNotes: "Slightly oversized fit.",
    sizes: ["XS", "S", "M", "L"],
    colours: [
      { name: "Espresso", hex: "#3B2820" },
      { name: "Stone", hex: "#D6CFC5" },
      { name: "Oxblood", hex: "#490514" },
    ],
    stockStatus: "in_stock",
    images: ["/images/v2/lk-merino-cardigan.jpg", "/images/v2/lk-knit-stack.jpg"],
    isNewArrival: true,
    layerRole: "mid",
    knitwearSpec: {
      gauge: "Heavy",
      gaugeLabel: "5 GG · Outer Substitute",
      origin: "Australia",
      careMatrix: {
        wash: "Spot-clean or cold hand wash once per season",
        dry: "Reshape flat on dry towel away from heat",
        pilling: "Minimal due to tight high-twist rib",
        storage: "Fold flat on breathable cotton shelf",
      },
    },
  },
  {
    id: "lk-kni-03",
    slug: "silk-knit-crewneck",
    name: "Silk-Knit Crewneck",
    category: "Knitwear",
    subCategory: "Crewnecks",
    price: 14200,
    specLine: "70% Mulberry Silk · 30% Cashmere",
    description:
      "Fine-gauge mulberry silk and cashmere crewneck with linked collar and minimal rib cuffs.",
    editorialNote:
      "A three-season staple with a cool, fluid drape against the collarbone.",
    fabricAndCare: [
      "70% mulberry silk, 30% cashmere",
      "Hand wash cold or dry clean",
    ],
    fitNotes: "Skims the body without clinging.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Oxblood", hex: "#490514" },
      { name: "Ivory", hex: "#F5EFE6" },
    ],
    stockStatus: "in_stock",
    images: [
      "/images/v2/lk-knit-maroon-stack.jpg",
      "/images/v2/lk-cashmere-turtle.jpg",
    ],
    layerRole: "base",
    knitwearSpec: {
      gauge: "Fine",
      gaugeLabel: "16 GG · Year-Round",
      origin: "Mulberry Silk & Cashmere",
      careMatrix: {
        wash: "Gentle cold hand wash with pH-neutral soap",
        dry: "Dry flat out of direct sunlight",
        pilling: "Very low — long filament silk resists friction",
        storage: "Store folded inside tissue or cotton bag",
      },
    },
  },
  {
    id: "lk-kni-04",
    slug: "sculpted-cashmere-polo",
    name: "Sculpted Cashmere Polo",
    category: "Knitwear",
    subCategory: "Polos",
    price: 17500,
    specLine: "100% Brushed Cashmere",
    description:
      "Open-collar knit polo crafted in lofty brushed cashmere with buttonless Johnny placket.",
    editorialNote:
      "Replaces the conventional collared shirt for softer, understated tailoring.",
    fabricAndCare: ["100% cashmere", "Hand wash cold; reshape and dry flat"],
    fitNotes: "Relaxed shoulder, neat waist.",
    sizes: ["S", "M", "L", "XL"],
    colours: [
      { name: "Camel", hex: "#B89B78" },
      { name: "Charcoal", hex: "#363636" },
    ],
    stockStatus: "low_stock",
    images: ["/images/v2/lk-knit-stack.jpg", "/images/v2/lk-merino-cardigan.jpg"],
    layerRole: "mid",
    knitwearSpec: {
      gauge: "Mid",
      gaugeLabel: "12 GG · 3-Season",
      origin: "Inner Mongolia",
      careMatrix: {
        wash: "Cold hand wash sparingly",
        dry: "Shape collar carefully and dry flat",
        pilling: "Light cashmere comb after early wears",
        storage: "Fold with cedar protection",
      },
    },
  },
  {
    id: "lk-kni-05",
    slug: "essential-merino-vest",
    name: "Essential Merino Vest",
    category: "Knitwear",
    subCategory: "Vests",
    price: 9800,
    specLine: "Fine-Ribbed Merino Wool",
    description:
      "Sleeveless fine-ribbed merino tank knit with clean boat neckline and reinforced armhole binding.",
    editorialNote:
      "Engineered for effortless layering over poplin shirts or under blazers.",
    fabricAndCare: [
      "100% extra-fine merino wool",
      "Machine wash cold wool cycle; dry flat",
    ],
    fitNotes: "True to size.",
    sizes: ["XS", "S", "M", "L"],
    colours: [
      { name: "Charcoal", hex: "#363636" },
      { name: "Ivory", hex: "#F5EFE6" },
    ],
    stockStatus: "in_stock",
    images: ["/images/v2/lk-cashmere-turtle.jpg", "/images/v2/lk-knit-stack.jpg"],
    layerRole: "base",
    knitwearSpec: {
      gauge: "Fine",
      gaugeLabel: "16 GG · Layering Base",
      origin: "Australia",
      careMatrix: {
        wash: "Cold wool cycle inside mesh bag",
        dry: "Dry flat; steam lightly to refresh",
        pilling: "Low — combed extra-fine merino fibres",
        storage: "Fold neatly to protect shoulder ribs",
      },
    },
  },

  // ACCESSORIES (5)
  {
    id: "lk-acc-01",
    slug: "arc-structured-leather-tote",
    name: "Arc Structured Leather Tote",
    category: "Accessories",
    subCategory: "Bags",
    price: 34500,
    specLine: "Full-Grain Italian Calfskin",
    description:
      "Architectural north-south tote in smooth full-grain calfskin with suede-lined interior and recessed zip pocket.",
    editorialNote:
      "Sized to carry a 14-inch laptop upright while maintaining a quiet, minimal profile.",
    fabricAndCare: [
      "100% full-grain Italian calfskin",
      "Suede-bonded interior",
      "Wipe with dry soft cloth; store in dust bag",
    ],
    fitNotes: "38 cm H × 32 cm W × 13 cm D. Handle drop 24 cm.",
    sizes: ["One Size"],
    colours: [
      { name: "Oxblood", hex: "#490514" },
      { name: "Obsidian", hex: "#0E0E0E" },
      { name: "Espresso", hex: "#3B2820" },
    ],
    stockStatus: "in_stock",
    images: ["/images/v2/lk-oxblood-tote.jpg", "/images/v2/lk-cardholder.jpg"],
    isBestseller: true,
    monogram: {
      eligible: true,
      defaultFinish: "gold",
      placements: ["Upper Front Tab", "Interior Pocket"],
    },
    giftEligible: true,
    dimensions: {
      kind: "bag",
      summary: "38 × 32 × 13 cm",
      rows: [
        { label: "Height × Width × Depth", value: "38 × 32 × 13 cm" },
        { label: "Handle Drop", value: "24 cm" },
        { label: "Laptop Fit", value: 'Up to 14" upright (32 × 22 × 2 cm)' },
        { label: "Approx. Weight", value: "850 g" },
      ],
      note: "Unstructured top opening with recessed zip security pocket.",
    },
    materialCare: {
      origin: "Tuscany, Italy",
      grain: "Smooth full-grain aniline calfskin",
      patinaNote:
        "Develops a quiet satin sheen along handle grips and corners with daily handling.",
      swatches: ["#490514", "#3d0411", "#2b020c"],
      steps: [
        "Blot rain immediately with a dry cotton cloth.",
        "Stuff lightly with acid-free paper inside its dust bag.",
        "Condition annually with a neutral beeswax leather balm.",
      ],
    },
  },
  {
    id: "lk-acc-02",
    slug: "double-faced-cashmere-scarf",
    name: "Double-Faced Cashmere Scarf",
    category: "Accessories",
    subCategory: "Cashmere",
    price: 11800,
    specLine: "Brushed Mongolian Cashmere",
    description:
      "Generously proportioned brushed cashmere scarf with hand-twisted fringe and tonal selvedge.",
    editorialNote: "Teased with natural teasels for a subtle rippled sheen.",
    fabricAndCare: ["100% Mongolian cashmere", "Dry clean only"],
    fitNotes: "200 cm × 50 cm.",
    sizes: ["One Size"],
    colours: [
      { name: "Camel", hex: "#B89B78" },
      { name: "Oxblood", hex: "#490514" },
      { name: "Stone", hex: "#D6CFC5" },
    ],
    stockStatus: "in_stock",
    images: [
      "/images/v2/lk-cashmere-scarf.jpg",
      "/images/v2/lk-knit-maroon-stack.jpg",
    ],
    giftEligible: true,
    dimensions: {
      kind: "scarf",
      summary: "200 × 50 cm",
      rows: [
        { label: "Length × Width", value: "200 × 50 cm" },
        { label: "Fringe", value: "8 cm hand-twisted ends" },
        { label: "Construction", value: "Double-faced brushed twill" },
      ],
    },
    materialCare: {
      origin: "Inner Mongolia",
      grain: "Teasel-brushed 100% cashmere",
      steps: [
        "Air out overnight between wears to release moisture.",
        "Specialist dry clean once per season.",
        "Store folded with cedar wood away from direct light.",
      ],
    },
  },
  {
    id: "lk-acc-03",
    slug: "minimal-brass-buckle-belt",
    name: "Minimal Brass-Buckle Belt",
    category: "Accessories",
    subCategory: "Belts",
    price: 7600,
    specLine: "Bridle Leather · Solid Brass",
    description:
      "30 mm vegetable-tanned bridle leather belt finished with a solid sand-cast brushed brass buckle.",
    editorialNote:
      "Free of external branding; edges are hand-burnished with beeswax.",
    fabricAndCare: [
      "100% vegetable-tanned bridle leather",
      "Solid unlacquered brass hardware",
      "Condition leather annually",
    ],
    fitNotes: "Available in S (80 cm), M (90 cm), L (100 cm).",
    sizes: ["S", "M", "L"],
    colours: [
      { name: "Obsidian", hex: "#0E0E0E" },
      { name: "Espresso", hex: "#3B2820" },
    ],
    stockStatus: "in_stock",
    images: ["/images/v2/lk-belts.jpg", "/images/v2/lk-oxblood-tote.jpg"],
    monogram: {
      eligible: true,
      defaultFinish: "blind",
      placements: ["Keeper Loop", "Tail Tip (Interior)"],
    },
    giftEligible: true,
    dimensions: {
      kind: "belt",
      summary: "30 mm width · 5 holes",
      rows: [
        { label: "Strap Width", value: "30 mm" },
        { label: "Holes", value: "5 holes spaced 2.5 cm" },
        { label: "Buckle", value: "Solid unlacquered sand-cast brass" },
      ],
    },
    materialCare: {
      origin: "Full-grain bridle tannery",
      grain: "Dense vegetable-tanned harness leather",
      patinaNote:
        "Unlacquered brass darkens into a warm antique tone; bridle leather molds naturally to the waist.",
      swatches: ["#3B2820", "#2c1e18", "#1f1511"],
      steps: [
        "Hang vertically by the buckle after wear.",
        "Avoid soaking or drying near radiators.",
        "Wipe hardware gently with a dry lint-free cloth.",
      ],
    },
  },
  {
    id: "lk-acc-04",
    slug: "atelier-acetate-sunglasses",
    name: "Atelier Acetate Sunglasses",
    category: "Accessories",
    subCategory: "Eyewear",
    price: 12900,
    specLine: "Japanese Acetate · UV400",
    description:
      "Hand-beveled Japanese Takiron acetate frames with five-barrel hinges and 100% UV-protective CR-39 lenses.",
    editorialNote:
      "Balanced temple weight for all-day comfort without nose-pad marks.",
    fabricAndCare: [
      "Plant-based cellulose acetate",
      "100% UVA/UVB CR-39 tinted lenses",
      "Includes calfskin hard case and cloth",
    ],
    fitNotes: "Lens 48 mm / Bridge 21 mm / Temple 145 mm.",
    sizes: ["One Size"],
    colours: [
      { name: "Obsidian", hex: "#0E0E0E" },
      { name: "Espresso", hex: "#3B2820" },
    ],
    stockStatus: "in_stock",
    images: ["/images/v2/lk-sunglasses.jpg", "/images/v2/lk-cardholder.jpg"],
    giftEligible: true,
    dimensions: {
      kind: "eyewear",
      summary: "48 — 21 — 145 mm",
      rows: [
        { label: "Lens Width", value: "48 mm" },
        { label: "Bridge Width", value: "21 mm" },
        { label: "Temple Length", value: "145 mm" },
        { label: "Protection & Hinge", value: "UV400 CR-39 · 5-barrel steel" },
      ],
    },
    materialCare: {
      origin: "Sabae, Japan (Takiron acetate)",
      grain: "Hand-polished plant-based cellulose acetate",
      steps: [
        "Rinse lenses with lukewarm water before wiping.",
        "Store inside the supplied calfskin hard case.",
        "Avoid leaving on car dashboards or high heat.",
      ],
    },
  },
  {
    id: "lk-acc-05",
    slug: "folded-calfskin-cardholder",
    name: "Folded Calfskin Cardholder",
    category: "Accessories",
    subCategory: "Small Leather Goods",
    price: 6800,
    specLine: "Pebbled Box Calfskin Leather",
    description:
      "Single-piece folded calfskin cardholder with four card slots, contrast saddle stitching, and central folded-note sleeve.",
    editorialNote:
      "Minimal stitch lines allow the leather to mold naturally to your pocket.",
    fabricAndCare: ["100% box calfskin leather", "Blind-debossed interior mark"],
    fitNotes: "10.2 cm × 7.4 cm.",
    sizes: ["One Size"],
    colours: [
      { name: "Obsidian", hex: "#0E0E0E" },
      { name: "Oxblood", hex: "#490514" },
    ],
    stockStatus: "low_stock",
    images: ["/images/v2/lk-cardholder.jpg", "/images/v2/lk-oxblood-tote.jpg"],
    monogram: {
      eligible: true,
      defaultFinish: "blind",
      placements: ["Lower-Right Front", "Interior Fold"],
    },
    giftEligible: true,
    dimensions: {
      kind: "slg",
      summary: "10.2 × 7.4 cm",
      rows: [
        { label: "Closed Dimensions", value: "10.2 × 7.4 cm" },
        { label: "Capacity", value: "4 card slots + central folded-note sleeve" },
        { label: "Edge Finish", value: "Hand-painted beeswax edge" },
      ],
    },
    materialCare: {
      origin: "European pebbled box calf",
      grain: "Fine drum-dyed pebbled grain",
      patinaNote:
        "Resistant to micro-scratches while softening gently around stacked cards.",
      swatches: ["#141414", "#101010", "#080808"],
      steps: [
        "Avoid over-packing beyond 6 cards to keep fold flat.",
        "Buff gently with a dry flannel cloth.",
        "Keep away from dark wet denim dye transfer.",
      ],
    },
  },
];
