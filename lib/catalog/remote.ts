import { cache } from "react";
import { backendFetch } from "../backend";
import { legacyIdForCode } from "../product-details";
import { createCatalog, type Catalog, type Category, type Product } from "./core";
import { getCatalog } from "./index";

/**
 * کاتالوگ ویتترین از بک‌اند Go. خروجی همان شکل کاتالوگ‌های نمونه را دارد تا بلاک‌ها و تم‌ها
 * بدون تغییر کار کنند. فروشگاهی که در بک‌اند نیست (فروشگاه‌های نمایشی تم‌ها) یا وقتی بک‌اند
 * خاموش است، کاتالوگ نمونه فرانت‌اند استفاده می‌شود.
 */

export interface CatalogData {
  categories: Category[];
  products: Product[];
  /** api: داده واقعی بک‌اند (خرید فعال)؛ sample: داده نمونه (فقط نمایش) */
  source: "api" | "sample";
}

interface ApiVariant {
  id: number;
  color_name: string;
  color_hex: string;
  size: string;
  guarantee_name: string;
  price: number;
  stock: number;
  is_default: boolean;
}

interface ApiProduct {
  id: number;
  title: string;
  slug: string;
  sku: string;
  brand: string;
  summary: string;
  images: string[];
  highlights: string[];
  specs: { key: string; value: string }[];
  price: number;
  compare_at_price: number | null;
  is_inquiry: boolean;
  stock: number;
  sold: number;
  categories: string[];
  tags: string[];
  variants: ApiVariant[];
}

interface ApiCatalog {
  categories: { id: number; slug: string; name: string; image: string }[];
  products: ApiProduct[];
}

const variantName = (v: ApiVariant) => [v.color_name, v.size, v.guarantee_name].filter(Boolean).join(" / ") || "پیش‌فرض";

function toProduct(p: ApiProduct, salesRank: number | undefined): Product {
  // «افزودن به سبد» تنوع پیش‌فرض را می‌خرد؛ اگر تمام شده باشد اولین تنوع موجود
  const inStock = (v: ApiVariant) => v.stock > 0;
  const buyable = p.variants.find((v) => v.is_default && inStock(v)) ?? p.variants.find(inStock) ?? p.variants.find((v) => v.is_default) ?? p.variants[0];
  const colors = [...new Map(p.variants.filter((v) => v.color_name).map((v) => [v.color_name, { name: v.color_name, hex: v.color_hex || "#d4d4d8" }])).values()];
  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    variantId: buyable?.id,
    legacyId: legacyIdForCode(p.sku),
    inquiry: p.is_inquiry || undefined,
    title: p.title,
    image: p.images[0] ?? "",
    images: p.images,
    price: buyable?.price ?? p.price,
    compareAt: p.compare_at_price && p.compare_at_price > p.price ? p.compare_at_price : undefined,
    // کالای استعلامی قابل خرید نیست، پس مثل ناموجود رفتار می‌کند
    stock: p.is_inquiry ? 0 : (buyable?.stock ?? 0),
    categories: p.categories,
    salesRank,
    brand: p.brand || undefined,
    summary: p.summary,
    highlights: p.highlights,
    specs: p.specs.map((s) => [s.key, s.value]),
    tags: p.tags.length ? p.tags : undefined,
    colors: colors.length ? colors : undefined,
    variantLabel: p.variants.length > 1 ? "تنوع" : undefined,
    variants: p.variants.length > 1 ? p.variants.map((v) => ({ id: v.id, name: variantName(v), price: v.price, stock: v.stock })) : undefined,
  };
}

function fromApi(api: ApiCatalog): CatalogData {
  // رتبه فروش از تعداد فروش واقعی؛ کالای فروش‌نرفته رتبه ندارد
  const ranks = new Map(
    [...api.products]
      .filter((p) => p.sold > 0)
      .sort((a, b) => b.sold - a.sold)
      .map((p, i) => [p.id, i + 1])
  );
  const products = api.products.map((p) => toProduct(p, ranks.get(p.id)));
  const categories = api.categories.map((c) => ({
    slug: c.slug,
    title: c.name,
    image: c.image || undefined,
    coverProductId: products.find((p) => p.categories.includes(c.slug))?.id ?? 0,
  }));
  return { categories, products, source: "api" };
}

/** داده کاتالوگ فروشگاه؛ در طول یک درخواست فقط یک بار از بک‌اند خوانده می‌شود */
export const loadCatalogData = cache(async (shopSlug: string): Promise<CatalogData> => {
  const res = await backendFetch<{ data: ApiCatalog }>(shopSlug, "/store/catalog");
  if (res.data) return fromApi(res.data.data);
  const sample = getCatalog(shopSlug);
  return { categories: sample.categories, products: sample.products, source: "sample" };
});

export const loadCatalog = cache(async (shopSlug: string): Promise<Catalog> => {
  const data = await loadCatalogData(shopSlug);
  return createCatalog(data.categories, data.products);
});

const CLIENT_SUMMARY_LENGTH = 300;

/** نسخه سبک برای فرستادن به مرورگر: متن کامل معرفی فقط در صفحه خود محصول لازم است */
export function forClient(data: CatalogData): CatalogData {
  return { ...data, products: data.products.map((p) => (p.summary && p.summary.length > CLIENT_SUMMARY_LENGTH ? { ...p, summary: `${p.summary.slice(0, CLIENT_SUMMARY_LENGTH)}…` } : p)) };
}
