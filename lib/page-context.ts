import type { ComparePageData, ListingPageData, ProductPageData } from "@/components/storefront/page-data";
import { sortOptions, type Product, type SortKey } from "./catalog";
import { loadCatalog } from "./catalog/remote";
import { recordPriceHistory } from "./price-history";
import { getProductDetails, type ProductDetails } from "./product-details";
import { resolveShop } from "./shops";

const slugOf = (shop: string) => resolveShop(shop)?.slug ?? shop;

/**
 * جزئیات صفحه محصول. فیلدهای خود کالا (که ادمین در پنل ویرایش می‌کند) اولویت دارند؛ محتوای
 * استخراج‌شده سایت فعلی مثلث مارکت فقط بخش‌هایی را پر می‌کند که بک‌اند هنوز ندارد
 * (توضیحات ساخت‌یافته و ویدئوها) یا خالی مانده‌اند.
 */
function detailsFor(shopSlug: string, product: Product): ProductDetails {
  // کالای بک‌اند با کد کالا به محتوای قدیمی وصل می‌شود؛ کالای کاتالوگ نمونه (بدون کد) با شناسه
  const legacyId = product.legacyId ?? (product.sku === undefined ? product.id : undefined);
  const extracted = shopSlug === "mosalas" && legacyId ? getProductDetails(legacyId) : null;
  const images = product.images?.length ? product.images : extracted?.images.length ? extracted.images : [product.image];
  return {
    code: product.sku ?? extracted?.code ?? "",
    titleEn: extracted?.titleEn ?? "",
    images,
    summary: product.summary || extracted?.summary || "",
    highlights: product.highlights?.length ? product.highlights : (extracted?.highlights ?? []),
    specs: product.specs?.length ? product.specs : (extracted?.specs ?? []),
    content: extracted?.content ?? [],
    videos: extracted?.videos ?? [],
  };
}

/** داده صفحه محصول برای قالب Puck؛ هم ویتترین و هم پیش‌نمایش صفحه‌ساز از این می‌خوانند */
export async function loadProductPage(shop: string, id: number): Promise<ProductPageData | null> {
  const slug = slugOf(shop);
  const catalog = await loadCatalog(slug);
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
export async function loadComparePage(shop: string, params: Record<string, string | string[] | undefined>): Promise<ComparePageData> {
  const slug = slugOf(shop);
  const catalog = await loadCatalog(slug);
  const raw = Array.isArray(params.ids) ? params.ids[0] : params.ids ?? "";
  const ids = [...new Set(raw.split(",").map(Number).filter(Boolean))].slice(0, 4);
  const items = ids.flatMap((id) => {
    const product = catalog.getProduct(id);
    return product ? [{ product, specs: detailsFor(slug, product).specs }] : [];
  });
  return { kind: "compare", items };
}

/** نمونه پیش‌فرض پیش‌نمایش در صفحه‌ساز: کالایی که گالری و مشخصات کامل دارد */
export async function previewProductId(shop: string): Promise<number> {
  const slug = slugOf(shop);
  const catalog = await loadCatalog(slug);
  // ۱۷۷ ماساژور تفنگی است که گالری، ویدئو و مشخصات کامل دارد
  return (slug === "mosalas" ? catalog.getProduct(177)?.id : undefined) ?? catalog.products[0]?.id ?? 0;
}

/** چند کالای نمونه برای پیش‌نمایش صفحه مقایسه */
export async function previewCompareIds(shop: string): Promise<string> {
  const slug = slugOf(shop);
  const catalog = await loadCatalog(slug);
  const preferred = slug === "mosalas" ? [177, 147, 140].flatMap((id) => catalog.getProduct(id) ?? []) : [];
  return (preferred.length ? preferred : catalog.products.slice(0, 3)).map((p) => p.id).join(",");
}

type Params = Record<string, string | string[] | undefined>;
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

export async function loadListingPage(
  shop: string,
  kind: "category" | "search",
  categorySlug: string | undefined,
  params: Params
): Promise<ListingPageData | null> {
  const isSearch = kind === "search";
  const slug = isSearch ? null : categorySlug || "all";
  if (slug && slug !== "all" && !(await loadCatalog(slugOf(shop))).getCategory(slug)) return null;
  const sort = first(params.sort);
  return {
    kind: "listing",
    categorySlug: slug,
    query: first(params.q),
    sort: sortOptions.some((o) => o.value === sort) ? (sort as SortKey) : isSearch ? "bestsellers" : "newest",
    availableOnly: first(params.available) === "1",
  };
}
