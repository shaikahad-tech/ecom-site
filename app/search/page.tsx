import type { Metadata } from "next";
import { SearchClient } from "@/components/search/SearchClient";

export const metadata: Metadata = {
  title: "Search Catalog",
  description: "Search LOWKEY garments and leather goods instantly.",
  robots: { index: false, follow: false },
};

export default function SearchPage() {
  return <SearchClient />;
}
