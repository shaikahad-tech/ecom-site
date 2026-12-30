import {
  CATEGORIES,
  PRODUCTS,
  type Category,
  type Product,
  type SizeCode,
} from "../data/products";

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export interface CatalogFilter {
  category?: Category;
  sub?: string;
  size?: SizeCode;
  colour?: string;
  maxPrice?: number;
  sort?: SortOption;
  query?: string;
  warmth?: 1 | 2 | 3 | 4;
  waterRepellent?: boolean;
  monogrammable?: boolean;
}

const SIZE_ORDER: readonly SizeCode[] = ["XS", "S", "M", "L", "XL", "One Size"];
const VALID_SORTS: readonly SortOption[] = [
  "featured",
  "price-asc",
  "price-desc",
  "newest",
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category,
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAvailableSizes(
  products: readonly Product[] = PRODUCTS,
): SizeCode[] {
  const set = new Set<SizeCode>();
  for (const p of products) {
    for (const s of p.sizes) set.add(s);
  }
  return Array.from(set).sort(
    (a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b),
  );
}

export function getAvailableColours(
  products: readonly Product[] = PRODUCTS,
): { name: string; hex: string }[] {
  const map = new Map<string, string>();
  for (const p of products) {
    for (const c of p.colours) {
      if (!map.has(c.name)) map.set(c.name, c.hex);
    }
  }
  return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
}

export function filterAndSortProducts(
  filter: CatalogFilter,
  products: readonly Product[] = PRODUCTS,
): Product[] {
  const q = filter.query?.trim().toLowerCase() ?? "";
  const targetColour = filter.colour?.toLowerCase();
  const targetSub = filter.sub?.toLowerCase();

  const filtered = products.filter((p) => {
    if (filter.category && p.category !== filter.category) return false;
    if (targetSub && p.subCategory.toLowerCase() !== targetSub) return false;
    if (filter.size && !p.sizes.includes(filter.size)) return false;
    if (
      targetColour &&
      !p.colours.some((c) => c.name.toLowerCase() === targetColour)
    ) {
      return false;
    }
    if (typeof filter.maxPrice === "number" && p.price > filter.maxPrice) {
      return false;
    }
    if (
      filter.warmth &&
      p.outerwearSpec?.warmth !== filter.warmth
    ) {
      return false;
    }
    if (
      filter.waterRepellent &&
      p.outerwearSpec?.water !== "Water-repellent"
    ) {
      return false;
    }
    if (filter.monogrammable && !p.monogram?.eligible) {
      return false;
    }
    if (q) {
      const haystack = `${p.name} ${p.category} ${p.subCategory} ${p.specLine} ${p.description} ${p.colours
        .map((c) => c.name)
        .join(" ")}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (filter.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      sorted.sort(
        (a, b) =>
          Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)),
      );
      break;
    case "featured":
    default:
      sorted.sort(
        (a, b) =>
          Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)),
      );
      break;
  }

  return sorted;
}

export function parseCatalogFilterFromParams(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
): CatalogFilter {
  const get = (key: string): string | undefined => {
    if (params instanceof URLSearchParams) {
      return params.get(key) ?? undefined;
    }
    const raw = params[key];
    return Array.isArray(raw) ? raw[0] : raw;
  };

  const catRaw = get("category")?.trim().toLowerCase();
  const category = CATEGORIES.find((c) => c.toLowerCase() === catRaw);

  const sizeRaw = get("size")?.trim().toLowerCase();
  const size = SIZE_ORDER.find((s) => s.toLowerCase() === sizeRaw);

  const maxPriceRaw = get("maxPrice");
  const maxPriceNum = maxPriceRaw ? Number(maxPriceRaw) : undefined;
  const maxPrice =
    typeof maxPriceNum === "number" &&
    Number.isFinite(maxPriceNum) &&
    maxPriceNum > 0
      ? maxPriceNum
      : undefined;

  const warmthRaw = Number(get("warmth"));
  const warmth =
    warmthRaw === 1 || warmthRaw === 2 || warmthRaw === 3 || warmthRaw === 4
      ? warmthRaw
      : undefined;

  const sortRaw = get("sort");
  const sort =
    sortRaw && VALID_SORTS.includes(sortRaw as SortOption)
      ? (sortRaw as SortOption)
      : "featured";

  return {
    category,
    sub: get("sub")?.trim() || undefined,
    size,
    colour: get("colour")?.trim() || undefined,
    maxPrice,
    sort,
    query: get("q")?.trim() || undefined,
    warmth,
    waterRepellent: get("weather") === "repellent" || undefined,
    monogrammable: get("monogram") === "1" || undefined,
  };
}
