import { themes, themeVars, type ThemeDef, type ThemeId } from "./themes";

export interface ShopTheme {
  /** رنگ اصلی برند (دکمه‌ها، برچسب‌ها، لینک‌ها) */
  brand: string;
  /** رنگ تیره مکمل برای نوار بالا و پس‌زمینه‌های پررنگ */
  brandInk: string;
}

/** نوار و باکس اسنپ‌پی خود فروشگاه؛ متن و لوگوها همان نسخه سایت فعلی‌اند */
export interface SnappPayBranding {
  topBarText: string;
  headerLogo: string;
  productLogo: string;
}

export interface Shop {
  id: string;
  slug: string;
  title: string;
  logo?: string;
  tagline?: string;
  phone?: string;
  announcement?: string;
  snappPay?: SnappPayBranding;
  /** تم آماده فروشگاه (lib/themes)؛ ساختار هدر، کارت‌ها و صفحه‌ها از آن می‌آید */
  themeId: ThemeId;
  /** بازنویسی رنگ‌های تم برای برند فروشگاه */
  theme?: Partial<ShopTheme>;
  /** فروشگاه نمونه برای نمایش تم‌ها؛ قیمت و کالاهایش واقعی نیستند */
  demo?: boolean;
}

/**
 * رجیستری فروشگاه‌های نمونه.
 * در نسخه نهایی این لیست از بک‌اند Go خوانده می‌شود؛
 * اینجا نقش مرجع مشترک بین پنل ادمین (shopId) و ویتترین (shopSlug) را بازی می‌کند.
 */
export const shops: Shop[] = [
  { id: "1", slug: "demo", title: "فروشگاه نمونه", themeId: "market", theme: { brand: "#4f46e5", brandInk: "#1e1b4b" }, demo: true },
  {
    id: "2",
    slug: "mosalas",
    title: "مثلث مارکت",
    logo: "https://mosalasmarket.com/upload/image/2026/1791643925.webp",
    tagline: "لوازم برقی، سلامت و سبک زندگی",
    snappPay: {
      topBarText: "الان از فروشگاه اینترنتی مثلث مارکت بخر، بعدا پرداخت کن!",
      headerLogo: "https://mosalasmarket.com/img/snappay-header.webp",
      productLogo: "https://mosalasmarket.com/img/snapppay-product.png",
    },
    themeId: "market",
  },
  { id: "3", slug: "terme", title: "ترمه", tagline: "پوشاک، کیف و کفش", themeId: "terme", demo: true },
  { id: "4", slug: "pixel", title: "پیکسل", tagline: "موبایل، گجت و لوازم جانبی", themeId: "pixel", demo: true },
  { id: "5", slug: "golbarg", title: "گلبرگ", tagline: "آرایشی، بهداشتی و مراقبت پوست", themeId: "golbarg", demo: true },
  { id: "6", slug: "sabzineh", title: "سبزینه", tagline: "سوپرمارکت آنلاین", themeId: "sabzineh", demo: true },
];

/**
 * فروشگاه‌هایی که از وب‌سایت ویترینو ساخته شده‌اند و در فهرست بالا نیستند. سرور بعد از پیدا
 * کردنشان در بک‌اند (lib/shop-lookup) و مرورگر با کامپوننت RegisterShop اینجا ثبتشان می‌کند تا
 * resolveShop همگام برای آن‌ها هم جواب بدهد.
 */
const dynamicShops = new Map<string, Shop>();

export function rememberShop(shop: Shop): void {
  dynamicShops.set(shop.slug, shop);
}

/** فروشگاه را هم با id و هم با slug پیدا می‌کند تا پنل ادمین و ویتترین به یک منبع برسند. */
export function resolveShop(idOrSlug: string): Shop | undefined {
  return shops.find((shop) => shop.id === idOrSlug || shop.slug === idOrSlug) ?? dynamicShops.get(idOrSlug);
}

export function shopTheme(shop: Shop): ThemeDef {
  return themes[shop.themeId];
}

/** متغیرهای CSS رنگ و فونت فروشگاه: تم انتخابی به‌علاوه رنگ‌های اختصاصی برند */
export function shopThemeVars(shop: Shop): Record<string, string> {
  return themeVars(themes[shop.themeId], shop.theme);
}
