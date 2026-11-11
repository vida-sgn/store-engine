"use client";

import { useMemo } from "react";
import { useProductPage, type ProductPageData } from "@/components/storefront/page-data";
import { useStore } from "@/components/storefront/store-context";

/**
 * دادهٔ صفحه محصول برای بلاک‌های صفحه محصول.
 *
 * در فروشگاه، محصول همیشه از آدرس همان صفحه می‌آید (`useProductPage`) و همین
 * رفتار دست‌نخورده می‌ماند. داخل بوم ادیتور که آدرس محصولی وجود ندارد، بلاک
 * قبلاً فقط یک راهنمای «فقط در قالب محصول داده می‌گیرد» نشان می‌داد و در نتیجه
 * هیچ‌کدام از تنظیماتش قابل دیدن نبود؛ اینجا برای همان حالت یک محصول نمونه از
 * کاتالوگ فروشگاه ساخته می‌شود تا تنظیمات در ادیتور واقعاً رندر شوند.
 *
 * `inEditor` همان `puck.isEditing` است که Puck به بلاک می‌دهد؛ بوم ادیتور iframe
 * بدون اسکریپت است و کامپوننت‌ها با درخت React خود ادیتور رندر می‌شوند، پس این
 * پراپ تنها نشانهٔ قابل‌اعتماد است.
 *
 * بیرون از ادیتور مقدار قبلی (`null`) برمی‌گردد و بلاک همان راهنما را نشان می‌دهد.
 */
export function useProductPageOrSample(inEditor = false): ProductPageData | null {
  const page = useProductPage();
  const { catalog } = useStore();

  return useMemo(() => {
    if (page || !inEditor) return page;
    const product = catalog.products[0];
    if (!product) return null;
    const category = product.categories[0];
    return {
      kind: "product",
      product,
      details: {
        code: "",
        titleEn: "",
        images: product.images?.length ? product.images : [product.image],
        summary: product.summary ?? "",
        highlights: product.highlights ?? [],
        specs: product.specs ?? [],
        content: [],
        videos: [],
      },
      related: category
        ? catalog.getProducts(`category:${category}`, 13).filter((p) => p.id !== product.id)
        : [],
      priceHistory: [],
    };
  }, [page, inEditor, catalog]);
}
