/**
 * کاتالوگ نمونه مثلث مارکت.
 * داده‌ها (نام، قیمت، تخفیف، موجودی و تصویر) از فروشگاه فعلی mosalasmarket.com
 * برداشته شده‌اند تا بازطراحی با محصولات واقعی دیده شود؛ با اتصال بک‌اند Go
 * این ماژول با درخواست API جایگزین می‌شود و امضای توابع ثابت می‌ماند.
 */

export interface Category {
  slug: string;
  title: string;
  /** شناسه محصولی که تصویرش نماینده دسته است */
  coverProductId: number;
}

export interface Product {
  id: number;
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
}

const IMAGE_BASE = "https://mosalasmarket.com/upload/image/";

export const categories: Category[] = [
  { slug: "health", title: "ابزار سلامت", coverProductId: 173 },
  { slug: "massager", title: "ماساژور", coverProductId: 177 },
  { slug: "kitchen", title: "خانه و آشپزخانه", coverProductId: 154 },
  { slug: "climate", title: "سرمایشی و گرمایشی", coverProductId: 164 },
  { slug: "appliances", title: "لوازم برقی", coverProductId: 167 },
  { slug: "lighting", title: "روشنایی و چراغ", coverProductId: 99 },
  { slug: "personal", title: "لوازم شخصی برقی", coverProductId: 144 },
  { slug: "digital", title: "کالای دیجیتال", coverProductId: 60 },
  { slug: "toys", title: "سرگرمی و ورزش", coverProductId: 178 },
];

// [id, title, image, price, compareAt, stock, categories, salesRank?]
type Row = [number, string, string, number, number, number, string[], number?];

const rows: Row[] = [
  [180, "دستگاه میکرودرم خانگی HY3", "2026/1793461756.webp", 700000, 700000, 100, ["health"]],
  [179, "دستگاه میکرودرم و لایه‌بردار مخزن‌دار مدل 7079", "2026/1793458213.webp", 7000000, 7000000, 100, ["health", "massager"]],
  [178, "کیسه بوکس دیواری موزیکال با دستکش", "2026/1791380298.webp", 7200000, 8000000, 18, ["digital", "toys"], 4],
  [177, "ماساژور تفنگی بلوآیدیا مدل BLD326", "2026/1791229070.webp", 3800000, 3800000, 100, ["massager"], 6],
  [174, "دستگاه بخور سرد اولتراسونیک ماتسو MA-3355 ظرفیت ۲.۷ لیتر", "2026/1789245922.webp", 6980000, 6980000, 4, ["health"]],
  [173, "دستگاه بخور سرد اولتراسونیک ماتسو MA-3366 ظرفیت ۲.۲ لیتر", "2026/1789245170.webp", 7750000, 7750000, 5, ["health"]],
  [172, "دستگاه بخور سرد اولتراسونیک ماتسو MA-3344 ظرفیت ۲.۶ لیتر", "2026/1789243442.webp", 6980000, 6980000, 4, ["health"]],
  [171, "بخور سرد و رطوبت‌ساز یونیک مکس UHM-112 ظرفیت ۲.۸ لیتر", "2026/1789132764.webp", 4900000, 5000000, 18, ["health"]],
  [170, "درما رولر میکرونیدلینگ دستی Derma Roller System", "2026/1788448725.webp", 238000, 238000, 16, ["health"]],
  [169, "دستگاه بخور سرد اولتراسونیک یونیک مکس UHM-250 ظرفیت ۲.۸ لیتر", "2026/1788354494.webp", 4700000, 5000000, 40, ["health", "appliances"], 9],
  [151, "کلاه تسکین سردرد و میگرن مدل RELIFE HAT", "2026/1779317448.webp", 599950, 650000, 8, ["massager"], 14],
  [150, "ماساژور و بادکش هوشمند GUASHA Instrument", "2026/1778970582.webp", 1575000, 1575000, 0, ["massager"]],
  [148, "ماساژور زانو و کتف حرارتی ۳ کاره", "2026/1777984013.webp", 3045000, 3045000, 0, ["massager"]],
  [147, "ماساژور تفنگی حرفه‌ای شارژی KH820 گرم و سرد", "2026/1777932251.webp", 3202500, 3202500, 0, ["massager"]],
  [140, "ماساژور تفنگی Yx720s قوی، کم‌صدا و شارژی", "2026/1773592368.webp", 870450, 870450, 0, ["massager"]],
  [154, "مخلوط‌کن و آسیاب ۲ در ۱ جیپاس GSB44044UK-CR", "2026/1780338192.webp", 16490000, 17000000, 10, ["kitchen", "appliances"]],
  [137, "تخت بادی خودرو Car Air Bed مدل b01", "2026/1770831428.webp", 5160000, 6000000, 6, ["kitchen"], 12],
  [73, "مینی جت فن شارژی مدل ZY7400-PRO/SE", "2025/1751732236.webp", 2598000, 2598000, 35, ["kitchen", "appliances"], 3],
  [57, "کتری برقی سانی مدل GK-168", "2025/1742928383.webp", 2400000, 2500000, 20, ["kitchen"], 5],
  [56, "زیرسیگاری هوشمند مکنده دود AS-08 (تصفیه هوا)", "2025/1742120492.webp", 690000, 690000, 3, ["kitchen"], 2],
  [168, "کتری برقی دسینی ۲ لیتری استیل ۱۸۰۰ وات", "2026/1788344403.webp", 2425500, 2425500, 0, ["kitchen", "personal"]],
  [167, "کتری برقی سیلورکرست مدل 3030C", "2026/1788268099.webp", 2900000, 2900000, 0, ["kitchen", "appliances"]],
  [165, "خردکن و غذاساز ۶ کاره سیلورکرست ۳.۸ لیتری MZ-2021", "2026/1788166938.webp", 5140000, 5140000, 0, ["kitchen", "appliances"]],
  [164, "پنکه مه‌پاش شارژی Mini Portable Cooling Fan", "2026/1786360431.webp", 1599000, 1599000, 98, ["climate"]],
  [156, "پنکه ایستاده فیلیپس CX5535 خنک‌کننده و کم‌صدا", "2026/1782131989.webp", 38040000, 40000000, 1, ["climate"], 11],
  [63, "پنکه مه‌پاش رومیزی مدل ۲ فن", "2025/1745270960.webp", 2415000, 2415000, 1, ["climate"], 8],
  [53, "بخاری و اجاق گاز دوکاره یانچوان yc-808b", "2025/1739442895.webp", 9750000, 9750000, 2, ["climate"], 15],
  [5, "پنکه رومیزی I Lite مدل IT-366", "2026/1778963539.webp", 1155000, 1155000, 12, ["climate"]],
  [155, "پنکه رومیزی فیلیپس CX2050 فوق کم‌صدا", "2026/1781987849.webp", 15120000, 15120000, 0, ["climate"]],
  [152, "پنکه شارژی رومیزی FAN LITHIUM", "2026/1779929004.webp", 3465000, 3465000, 0, ["climate"]],
  [125, "دستگاه تنس عضلانی بلوآیدیا مدل BLD-610", "2025/1765615713.webp", 1468000, 1468000, 86, ["appliances", "health"], 10],
  [122, "قلیان مسافرتی برند هوکا", "2025/1763936600.webp", 2976750, 2976750, 36, ["appliances", "personal"], 1],
  [166, "کتری برقی سیلورکرست SCS-3030B ظرفیت ۲ لیتر", "2026/1788258684.webp", 3750000, 3750000, 0, ["appliances"]],
  [102, "پنل LED دیواری هوشمند مثلثی ۸ تکه", "2025/1756339556.webp", 8200000, 8200000, 87, ["lighting"], 7],
  [101, "پنل LED دیواری هوشمند مثلثی ۶ تکه", "2025/1756339556.webp", 7998500, 8500000, 90, ["lighting"], 13],
  [100, "پنل LED دیواری هوشمند شش‌ضلعی ۸ تکه", "2025/1756071581.webp", 7507500, 7507500, 93, ["lighting"]],
  [99, "پنل LED دیواری هوشمند شش‌ضلعی ۱۰ تکه", "2025/1756164175.webp", 9439500, 9439500, 77, ["lighting"]],
  [98, "پنل LED دیواری هوشمند شش‌ضلعی ۶ تکه", "2025/1756071536.webp", 7600000, 7600000, 3, ["lighting"]],
  [79, "چراغ پله‌ای خورشیدی کاملاً ضدآب", "2025/1752259267.webp", 588000, 588000, 5, ["lighting"]],
  [65, "چراغ فانوسی شارژی Lantern Light", "2025/1748211648.webp", 1288000, 1288000, 10, ["lighting"]],
  [64, "چراغ نخی مغناطیسی رومیزی Auge Night", "2025/1748040308.webp", 1560000, 1560000, 10, ["lighting"]],
  [74, "هولدر دوچرخه و موتور مدل L-605", "2025/1751759637.webp", 532350, 532350, 0, ["digital"]],
  [60, "بیسیم واکی‌تاکی باوفنگ BF-888s (بسته ۲ عددی)", "2025/1744455904.webp", 4026750, 4026750, 0, ["digital"]],
  [47, "بیسیم ژاپنی TYT Th-UV8000D", "2025/1738603437.webp", 10783500, 10783500, 0, ["digital"]],
  [163, "دستگاه بوکس هوشمند دیواری موزیکال با هدف LED", "2026/1785496106.webp", 7524000, 7600000, 10, ["toys"]],
  [158, "بوکس هوشمند دیواری بلوتوثی تمرین سرعت و واکنش", "2026/1783589497.webp", 4620000, 4620000, 0, ["toys"]],
  [160, "جت فن شارژی ویولنت مدل ۴۸ ولت", "2026/1783990633.webp", 2450000, 2450000, 0, ["personal"]],
  [159, "واترجت شارژی شستشوی دهان و دندان A12", "2026/1783968937.webp", 2205000, 2205000, 0, ["personal"]],
  [146, "میکرودرم خانگی ۵ سری مدل 8826", "2026/1776460870.webp", 720000, 720000, 0, ["personal"]],
  [144, "مسواک برقی سونیک مدل Ex9", "2026/1776455067.webp", 580000, 580000, 0, ["personal"]],
  [121, "برس مو مدل DPS1006", "2025/1761601151.webp", 3087000, 3087000, 0, ["personal"]],
];

export const products: Product[] = rows.map(
  ([id, title, image, price, compareAt, stock, cats, salesRank]) => ({
    id,
    title,
    image: IMAGE_BASE + image,
    price,
    compareAt: compareAt > price ? compareAt : undefined,
    stock,
    categories: cats,
    salesRank,
  })
);

export type ProductSource = "bestsellers" | "discounted" | "newest" | `category:${string}`;

export const productSourceOptions: { label: string; value: ProductSource }[] = [
  { label: "پرفروش‌ترین‌ها", value: "bestsellers" },
  { label: "تخفیف‌دارها", value: "discounted" },
  { label: "جدیدترین‌ها", value: "newest" },
  ...categories.map((c) => ({ label: `دسته: ${c.title}`, value: `category:${c.slug}` as const })),
];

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

export function getProducts(source: ProductSource, limit = 12): Product[] {
  if (source === "bestsellers") {
    return sortProducts(products.filter((p) => p.salesRank), "bestsellers").slice(0, limit);
  }
  if (source === "discounted") {
    return sortProducts(products.filter((p) => p.compareAt && p.stock > 0), "discount").slice(0, limit);
  }
  if (source.startsWith("category:")) {
    const slug = source.slice("category:".length);
    return sortProducts(products.filter((p) => p.categories.includes(slug)), "newest").slice(0, limit);
  }
  return sortProducts(products, "newest").slice(0, limit);
}

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function categoryCover(category: Category): string {
  return getProduct(category.coverProductId)?.image ?? "";
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) => p.title.toLowerCase().includes(q));
}

const numberFormat = new Intl.NumberFormat("fa-IR");

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}
