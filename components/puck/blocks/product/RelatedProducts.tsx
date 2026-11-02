"use client";

import { ProductCard } from "@/components/storefront/product-card";
import { ScrollRow } from "@/components/storefront/scroll-row";
import { useProductPage } from "@/components/storefront/page-data";
import { useStore } from "@/components/storefront/store-context";
import { SectionHeader } from "../shared";
import { NeedsContext } from "./shared";

export interface RelatedProductsProps {
  heading: string;
  limit: number;
}

export const RelatedProducts = ({ heading, limit }: RelatedProductsProps) => {
  const page = useProductPage();
  const { basePath } = useStore();
  if (!page) return <NeedsContext label="کالاهای مشابه" />;

  const products = page.related.slice(0, limit);
  if (!products.length) return <></>;
  const category = page.product.categories[0];

  return (
    <section dir="rtl" className="my-4 rounded-3xl bg-surface p-4 md:p-6">
      <SectionHeader title={heading} href={category ? `${basePath}/category/${category}` : undefined} />
      <ScrollRow>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} className="ring-1 ring-black/5" />
        ))}
      </ScrollRow>
    </section>
  );
};
