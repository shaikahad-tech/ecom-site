export interface FullLook {
  id: string;
  title: string;
  subtitle: string;
  productIds: readonly string[];
  image: string;
}

export const TAILORING_FULL_LOOKS: readonly FullLook[] = [
  {
    id: "look-column-suit",
    title: "The Column Suit",
    subtitle: "Marlow Single-Breasted Blazer + Column Pleated Trouser",
    productIds: ["lk-tai-01", "lk-tai-02"],
    image: "/images/v2/lk-blazer-sleeves.jpg",
  },
  {
    id: "look-atelier-three-piece",
    title: "The Three-Piece Atelier",
    subtitle: "Marlow Blazer + Sable Waistcoat + Column Trouser",
    productIds: ["lk-tai-01", "lk-tai-05", "lk-tai-02"],
    image: "/images/v2/lk-ivory-trousers.jpg",
  },
  {
    id: "look-evening-oxblood",
    title: "The Evening Oxblood",
    subtitle: "Verge Double-Breasted Jacket + Column Trouser + Poplin Shirt",
    productIds: ["lk-tai-04", "lk-tai-02", "lk-tai-03"],
    image: "/images/v2/lk-poplin-shirts.jpg",
  },
];

export const CAPSULE_LOOKS: Record<string, readonly string[]> = {
  "lk-out-01": ["lk-kni-01", "lk-tai-02", "lk-acc-01"],
  "lk-out-02": ["lk-tai-03", "lk-tai-02", "lk-acc-04"],
  "lk-out-03": ["lk-kni-03", "lk-tai-02", "lk-acc-03"],
  "lk-out-04": ["lk-kni-05", "lk-tai-02", "lk-acc-05"],
  "lk-tai-01": ["lk-tai-02", "lk-tai-03", "lk-acc-03"],
  "lk-tai-02": ["lk-tai-01", "lk-kni-01", "lk-acc-03"],
  "lk-tai-03": ["lk-tai-02", "lk-tai-05", "lk-acc-01"],
  "lk-tai-04": ["lk-tai-02", "lk-tai-03", "lk-acc-05"],
  "lk-tai-05": ["lk-tai-03", "lk-tai-02", "lk-acc-01"],
  "lk-kni-01": ["lk-out-01", "lk-tai-02", "lk-acc-02"],
  "lk-kni-02": ["lk-tai-03", "lk-tai-02", "lk-acc-01"],
  "lk-kni-03": ["lk-tai-01", "lk-tai-02", "lk-acc-04"],
  "lk-kni-04": ["lk-tai-02", "lk-out-02", "lk-acc-03"],
  "lk-kni-05": ["lk-tai-03", "lk-tai-01", "lk-acc-05"],
  "lk-acc-01": ["lk-out-01", "lk-tai-01", "lk-kni-01"],
  "lk-acc-02": ["lk-out-01", "lk-kni-01", "lk-tai-02"],
  "lk-acc-03": ["lk-tai-02", "lk-tai-01", "lk-tai-03"],
  "lk-acc-04": ["lk-out-02", "lk-tai-03", "lk-tai-02"],
  "lk-acc-05": ["lk-tai-04", "lk-tai-02", "lk-acc-03"],
};
