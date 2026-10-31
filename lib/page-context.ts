import type { ComparePageData, ListingPageData, ProductPageData } from "@/components/storefront/page-data";
import { getCategory, getProduct, getProducts, sortOptions, type SortKey } from "./catalog";
import { recordPriceHistory } from "./price-history";
import { getProductDetails } from "./product-details";

/** داده صفحه محصول برای قالب Puck؛ هم ویتترین و هم پیش‌نمایش صفحه‌ساز از این می‌خوانند */
export async function loadProductPage(shop: string, id: number): Promise<ProductPageData | null> {
  const product = getProduct(id);
  if (!product) return null;
  const category = product.categories[0];
  const related = category
    ? getProducts(`category:${category}`, 13).filter((p) => p.id !== product.id)
    : [];
  return {
    kind: "product",
    product,
    details: getProductDetails(product.id),
    related,
    priceHistory: await recordPriceHistory(shop, product),
  };
}

/** داده صفحه مقایسه از روی `?ids=`؛ مشخصات فنی فقط سمت سرور در دسترس است */
export function loadComparePage(params: Record<string, string | string[] | undefined>): ComparePageData {
  const raw = Array.isArray(params.ids) ? params.ids[0] : params.ids ?? "";
  const ids = [...new Set(raw.split(",").map(Number).filter(Boolean))].slice(0, 4);
  const items = ids.flatMap((id) => {
    const product = getProduct(id);
    return product ? [{ product, specs: getProductDetails(id)?.specs ?? [] }] : [];
  });
  return { kind: "compare", items };
}

/** نمونه پیش‌فرض پیش‌نمایش در صفحه‌ساز: محصولی که هم گالری کامل دارد هم مشخصات */
export const PREVIEW_PRODUCT_ID = 177;

type Params = Record<string, string | string[] | undefined>;
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

export function loadListingPage(
  kind: "category" | "search",
  categorySlug: string | undefined,
  params: Params
): ListingPageData | null {
  const isSearch = kind === "search";
  const slug = isSearch ? null : categorySlug || "all";
  if (slug && slug !== "all" && !getCategory(slug)) return null;
  const sort = first(params.sort);
  return {
    kind: "listing",
    categorySlug: slug,
    query: first(params.q),
    sort: sortOptions.some((o) => o.value === sort) ? (sort as SortKey) : isSearch ? "bestsellers" : "newest",
    availableOnly: first(params.available) === "1",
  };
}
