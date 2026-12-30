import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LOWKEY — Quiet Luxury Apparel & Leather Goods",
    short_name: "LOWKEY",
    description:
      "Understated, architectural garments and calfskin accessories crafted in small batches from natural fibres.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#490514",
  };
}
