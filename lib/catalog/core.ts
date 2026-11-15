export interface Category {
  slug: string;
  title: string;
  /** شناسه محصولی که تصویرش نماینده دسته است */
  coverProductId: number;
  /** تصویر اختصاصی دسته؛ اگر نباشد تصویر محصول نماینده استفاده می‌شود */
  image?: string;
}

/** یک گزینه قابل انتخاب کالا: نسخه گجت، حجم محصول آرایشی، وزن خوراکی و … */
export interface ProductVariant {
  /** شناسه تنوع در بک‌اند؛ کاتالوگ‌های نمونه ندارند */
  id?: number;
  /** موجودی همین تنوع (فقط کاتالوگ بک‌اند) */
  stock?: number;
  name: string;
  note?: string;
  /** قیمت این گزینه؛ اگر نباشد همان قیمت کالا */
  price?: number;
}

export interface Product {
  id: number;
  /** فیلدهای کاتالوگ بک‌اند: نامک، کد کالا و تنوعی که «افزودن به سبد» می‌خرد */
  slug?: string;
  sku?: string;
  variantId?: number;
  /** قیمت استعلامی؛ خرید آنلاین ندارد */
  inquiry?: boolean;
  /** شناسه محتوای استخراج‌شده سایت فعلی برای همین کالا (از روی کد کالا پیدا می‌شود) */
  legacyId?: number;
  title: string;
  image: string;
  /** قیمت نهایی (تومان) */
  price: number;
  /** قیمت قبل از تخفیف؛ فقط وقتی بیشتر از price باشد */
  compareAt?: number;
  stock: number;
  categories: string[];
  /** رتبه فروش؛ عدد کمتر یعنی پرفروش‌تر */
  salesRank?: number;

  // فیلدهای غنی کاتالوگ‌های نمونه تم‌ها (مثلث مارکت این‌ها را از product-details می‌گیرد)
  images?: string[];
  brand?: string;
  summary?: string;
  highlights?: string[];
  specs?: [string, string][];
  colors?: { name: string; hex: string }[];
  sizes?: string[];
  soldOutSizes?: string[];
  variantLabel?: string;
  variants?: ProductVariant[];
  /** برچسب‌های کوتاه روی کارت (مناسب پوست خشک، نویزگیر و …) */
  tags?: string[];
  /** واحد فروش خوراکی‌ها (۱ کیلوگرم، بسته ۱۰ عددی) */
  unit?: string;
  isNew?: boolean;
}

export type ProductSource = "bestsellers" | "discounted" | "newest" | `category:${string}`;

export type SortKey = "newest" | "bestsellers" | "cheapest" | "expensive" | "discount";

export const sortOptions: { label: string; value: SortKey }[] = [
  { label: "جدیدترین", value: "newest" },
  { label: "پرفروش‌ترین", value: "bestsellers" },
  { label: "ارزان‌ترین", value: "cheapest" },
  { label: "گران‌ترین", value: "expensive" },
  { label: "بیشترین تخفیف", value: "discount" },
];

export function discountPercent(p: Product): number {
  return p.compareAt ? Math.round(((p.compareAt - p.price) / p.compareAt) * 100) : 0;
}

const byStockFirst = (a: Product, b: Product) => Number(b.stock > 0) - Number(a.stock > 0);

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const sorted = [...list];
  switch (sort) {
    case "bestsellers":
      sorted.sort((a, b) => (a.salesRank ?? 999) - (b.salesRank ?? 999));
      break;
    case "cheapest":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "expensive":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "discount":
      sorted.sort((a, b) => discountPercent(b) - discountPercent(a));
      break;
    default:
      sorted.sort((a, b) => b.id - a.id);
  }
  // کالای ناموجود همیشه ته لیست می‌رود تا کاربر اول چیزی ببیند که می‌تواند بخرد
  return sorted.sort(byStockFirst);
}

const numberFormat = new Intl.NumberFormat("fa-IR");

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

export interface Catalog {
  categories: Category[];
  products: Product[];
  getProducts(source: ProductSource, limit?: number): Product[];
  getProduct(id: number): Product | undefined;
  getCategory(slug: string): Category | undefined;
  categoryCover(category: Category): string;
  searchProducts(query: string): Product[];
}

/** کاتالوگ هر فروشگاه از فهرست دسته‌ها و کالاهایش ساخته می‌شود؛ امضا با اتصال API ثابت می‌ماند */
export function createCatalog(categories: Category[], products: Product[]): Catalog {
  const getProduct = (id: number) => products.find((p) => p.id === id);
  return {
    categories,
    products,
    getProducts(source, limit = 12) {
      if (source === "bestsellers") {
        const ranked = products.filter((p) => p.salesRank);
        return sortProducts(ranked.length ? ranked : products, "bestsellers").slice(0, limit);
      }
      if (source === "discounted") {
        return sortProducts(products.filter((p) => p.compareAt && p.stock > 0), "discount").slice(0, limit);
      }
      if (source.startsWith("category:")) {
        const slug = source.slice("category:".length);
        return sortProducts(products.filter((p) => p.categories.includes(slug)), "newest").slice(0, limit);
      }
      return sortProducts(products, "newest").slice(0, limit);
    },
    getProduct,
    getCategory: (slug) => categories.find((c) => c.slug === slug),
    categoryCover: (category) => category.image ?? getProduct(category.coverProductId)?.image ?? "",
    searchProducts(query) {
      const q = query.trim().toLowerCase();
      if (!q) return [];
      // برند و برچسب‌ها هم جستجو می‌شوند تا «پوست خشک» یا «5G» کالاهای مرتبط را پیدا کند
      return products.filter((p) => [p.title, p.brand ?? "", ...(p.tags ?? [])].some((t) => t.toLowerCase().includes(q)));
    },
  };
}
