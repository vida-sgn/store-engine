"use client";

import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { type ProductSource } from "@/lib/catalog";
import { SectionHeader, sourceHref } from "./shared";

export interface ProductGridProps {
  heading: string;
  columns: 2 | 3 | 4;
  source: ProductSource;
  limit: number;
}

const gridCols: Record<ProductGridProps["columns"], string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
};

export const ProductGrid = ({ heading, columns, source, limit }: ProductGridProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  // چیدمان‌های قدیمی source نداشتند؛ پیش‌فرض جدیدترین‌هاست
  const products = getProducts(source ?? "newest", limit ?? 8);

  return (
    <section className="my-6" dir="rtl" id="products">
      {heading ? <SectionHeader title={heading} href={sourceHref(basePath, source ?? "newest")} /> : null}
      <div className={`grid gap-2 md:gap-3 ${gridCols[columns] ?? gridCols[4]}`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
