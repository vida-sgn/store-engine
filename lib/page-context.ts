import type { ComparePageData, ListingPageData, ProductPageData } from "@/components/storefront/page-data";
import { getCatalog, sortOptions, type Product, type SortKey } from "./catalog";
import { recordPriceHistory } from "./price-history";
import { getProductDetails, type ProductDetails } from "./product-details";
import { resolveShop } from "./shops";

const slugOf = (shop: string) => resolveShop(shop)?.slug ?? shop;

/**
 * جزئیات صفحه محصول: مثلث مارکت از فایل استخراج‌شده سایت فعلی می‌خواند و
 * کاتالوگ‌های نمونه تم‌ها جزئیات را روی خود کالا دارند.
 */
function detailsFor(shopSlug: string, product: Product): ProductDetails {
  const extracted = shopSlug === "mosalas" ? getProductDetails(product.id) : null;
  if (extracted) return extracted;
  return {
    code: "",
    titleEn: "",
    images: product.images?.length ? product.images : [product.image],
    summary: product.summary ?? "",
    highlights: product.highlights ?? [],
    specs: product.specs ?? [],
    content: [],
    videos: [],
  };
}

/** داده صفحه محصول برای قالب Puck؛ هم ویتترین و هم پیش‌نمایش صفحه‌ساز از این می‌خوانند */
export async function loadProductPage(shop: string, id: number): Promise<ProductPageData | null> {
  const slug = slugOf(shop);
  const catalog = getCatalog(slug);
  const product = catalog.getProduct(id);
  if (!product) return null;
  const category = product.categories[0];
  const related = category
    ? catalog.getProducts(`category:${category}`, 13).filter((p) => p.id !== product.id)
    : [];
  return {
    kind: "product",
    product,
    details: detailsFor(slug, product),
    related,
    priceHistory: await recordPriceHistory(slug, product),
  };
}

/** داده صفحه مقایسه از روی `?ids=`؛ مشخصات فنی فقط سمت سرور در دسترس است */
export function loadComparePage(shop: string, params: Record<string, string | string[] | undefined>): ComparePageData {
  const slug = slugOf(shop);
  const catalog = getCatalog(slug);
  const raw = Array.isArray(params.ids) ? params.ids[0] : params.ids ?? "";
  const ids = [...new Set(raw.split(",").map(Number).filter(Boolean))].slice(0, 4);
  const items = ids.flatMap((id) => {
    const product = catalog.getProduct(id);
    return product ? [{ product, specs: detailsFor(slug, product).specs }] : [];
  });
  return { kind: "compare", items };
}

/** نمونه پیش‌فرض پیش‌نمایش در صفحه‌ساز: کالایی که گالری و مشخصات کامل دارد */
export function previewProductId(shop: string): number {
  const slug = slugOf(shop);
  return slug === "mosalas" ? 177 : getCatalog(slug).products[0]?.id ?? 0;
}

/** چند کالای نمونه برای پیش‌نمایش صفحه مقایسه */
export function previewCompareIds(shop: string): string {
  const slug = slugOf(shop);
  return slug === "mosalas" ? "177,147,140" : getCatalog(slug).products.slice(0, 3).map((p) => p.id).join(",");
}

type Params = Record<string, string | string[] | undefined>;
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

export function loadListingPage(
  shop: string,
  kind: "category" | "search",
  categorySlug: string | undefined,
  params: Params
): ListingPageData | null {
  const isSearch = kind === "search";
  const slug = isSearch ? null : categorySlug || "all";
  if (slug && slug !== "all" && !getCatalog(slugOf(shop)).getCategory(slug)) return null;
  const sort = first(params.sort);
  return {
    kind: "listing",
    categorySlug: slug,
    query: first(params.q),
    sort: sortOptions.some((o) => o.value === sort) ? (sort as SortKey) : isSearch ? "bestsellers" : "newest",
    availableOnly: first(params.available) === "1",
  };
}
