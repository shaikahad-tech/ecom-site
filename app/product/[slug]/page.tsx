import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { ProductDetailsClient } from "@/components/product/ProductDetailsClient";
import { ProductCard } from "@/components/product/ProductCard";
import { CompleteTheLook } from "@/components/product/CompleteTheLook";
import { RecentlyViewedStrip } from "@/components/product/RecentlyViewedStrip";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Piece Not Found" };
  }
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | LOWKEY`,
      description: product.description,
      images: [{ url: product.images[0], alt: product.name }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <ProductDetailsClient key={product.id} product={product} />

      <CompleteTheLook product={product} />

      <section className="mt-16 border-t border-[var(--lk-grey-200)] pt-12">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
          Complementary Pieces
        </p>
        <h2 className="mt-2 font-serif text-3xl font-normal text-[var(--lk-black)]">
          You May Also Consider
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <RecentlyViewedStrip excludeId={product.id} />
    </div>
  );
}
