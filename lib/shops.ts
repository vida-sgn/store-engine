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
  theme: ShopTheme;
}

const defaultTheme: ShopTheme = { brand: "#4f46e5", brandInk: "#1e1b4b" };

/**
 * رجیستری فروشگاه‌های نمونه.
 * در نسخه نهایی این لیست از بک‌اند Go خوانده می‌شود؛
 * اینجا نقش مرجع مشترک بین پنل ادمین (shopId) و ویتترین (shopSlug) را بازی می‌کند.
 */
export const shops: Shop[] = [
  { id: "1", slug: "demo", title: "فروشگاه نمونه", theme: defaultTheme },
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
    theme: { brand: "#d7263d", brandInk: "#5b0f1b" },
  },
];

/** فروشگاه را هم با id و هم با slug پیدا می‌کند تا پنل ادمین و ویتترین به یک منبع برسند. */
export function resolveShop(idOrSlug: string): Shop | undefined {
  return shops.find((shop) => shop.id === idOrSlug || shop.slug === idOrSlug);
}
