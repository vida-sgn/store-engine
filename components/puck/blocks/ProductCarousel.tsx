"use client";

import { ProductCard } from "@/components/storefront/product-card";
import { ScrollRow } from "@/components/storefront/scroll-row";
import { useStore } from "@/components/storefront/store-context";
import { type ProductSource } from "@/lib/catalog";
import { SectionHeader, sourceHref } from "./shared";

export interface ProductCarouselProps {
  heading: string;
  subtitle: string;
  source: ProductSource;
  limit: number;
}

export const ProductCarousel = ({ heading, subtitle, source, limit }: ProductCarouselProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  const products = getProducts(source, limit);
  if (!products.length) return <></>;

  return (
    <section dir="rtl" className="my-6 rounded-3xl bg-white p-4 md:p-6">
      <SectionHeader title={heading} subtitle={subtitle} href={sourceHref(basePath, source)} />
      <ScrollRow>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} className="ring-1 ring-zinc-100" />
        ))}
      </ScrollRow>
    </section>
  );
};
