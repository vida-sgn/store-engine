"use client";

import { createContext, useContext } from "react";
import type { Product, SortKey } from "@/lib/catalog";
import type { PricePoint } from "@/lib/price-history";
import type { ProductDetails } from "@/lib/product-details";

export type ProductPageData = {
  kind: "product";
  product: Product;
  details: ProductDetails | null;
  related: Product[];
  priceHistory: PricePoint[];
};

export type CompareItem = { product: Product; specs: [string, string][] };

export type ComparePageData = {
  kind: "compare";
  items: CompareItem[];
};

export type ListingPageData = {
  kind: "listing";
  /** slug دسته، "all" برای همه کالاها یا null برای جستجو */
  categorySlug: string | null;
  query: string;
  sort: SortKey;
  availableOnly: boolean;
};

export type PageData = ProductPageData | ListingPageData | ComparePageData;

const PageDataContext = createContext<PageData | null>(null);

/**
 * داده صفحه‌های قالبی (محصول، دسته/جستجو) را به بلاک‌های Puck می‌رساند.
 * چیدمان این صفحه‌ها یک بار در صفحه‌ساز طراحی می‌شود و برای همه محصولات/دسته‌ها
 * با داده همان آدرس رندر می‌شود.
 */
export function PageDataProvider({ value, children }: { value: PageData | null; children: React.ReactNode }) {
  return <PageDataContext.Provider value={value}>{children}</PageDataContext.Provider>;
}

export function useProductPage(): ProductPageData | null {
  const data = useContext(PageDataContext);
  return data?.kind === "product" ? data : null;
}

export function useComparePage(): ComparePageData | null {
  const data = useContext(PageDataContext);
  return data?.kind === "compare" ? data : null;
}

export function useListingPage(): ListingPageData | null {
  const data = useContext(PageDataContext);
  return data?.kind === "listing" ? data : null;
}
