export interface Shop {
  id: string;
  slug: string;
  title: string;
}

/**
 * رجیستری فروشگاه‌های نمونه.
 * در نسخه نهایی این لیست از بک‌اند Go خوانده می‌شود؛
 * اینجا نقش مرجع مشترک بین پنل ادمین (shopId) و ویتترین (shopSlug) را بازی می‌کند.
 */
export const shops: Shop[] = [
  { id: "1", slug: "demo", title: "فروشگاه نمونه" },
];

/** فروشگاه را هم با id و هم با slug پیدا می‌کند تا پنل ادمین و ویتترین به یک منبع برسند. */
export function resolveShop(idOrSlug: string): Shop | undefined {
  return shops.find((shop) => shop.id === idOrSlug || shop.slug === idOrSlug);
}
