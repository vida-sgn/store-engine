import type { ListingPageData, ProductPageData } from "@/components/storefront/page-data";
import { getCategory, getProduct, getProducts, sortOptions, type SortKey } from "./catalog";
import { getProductDetails } from "./product-details";

/** داده صفحه محصول برای قالب Puck؛ هم ویتترین و هم پیش‌نمایش صفحه‌ساز از این می‌خوانند */
export function loadProductPage(id: number): ProductPageData | null {
  const product = getProduct(id);
  if (!product) return null;
  const category = product.categories[0];
  const related = category
    ? getProducts(`category:${category}`, 13).filter((p) => p.id !== product.id)
    : [];
  return { kind: "product", product, details: getProductDetails(product.id), related };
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
