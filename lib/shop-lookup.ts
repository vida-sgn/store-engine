import { backendFetch } from "./backend";
import { rememberShop, resolveShop, type Shop } from "./shops";

/** همان قاعده نشانی فروشگاه در بک‌اند؛ ورودی‌های دیگر اصلاً به بک‌اند فرستاده نمی‌شوند */
const SLUG_PATTERN = /^[a-z][a-z0-9-]{1,28}[a-z0-9]$/;

/**
 * فروشگاه را پیدا می‌کند: اول فهرست ثابت فرانت‌اند، بعد بک‌اند (فروشگاه‌هایی که کاربران از
 * وب‌سایت ساخته‌اند). فروشگاه پیداشده در رجیستری ثبت می‌شود تا توابع همگام هم آن را بشناسند.
 * فقط سمت سرور.
 */
export async function findShop(idOrSlug: string): Promise<Shop | undefined> {
  const known = resolveShop(idOrSlug);
  if (known) return known;
  if (!SLUG_PATTERN.test(idOrSlug)) return undefined;
  const res = await backendFetch<{ data: { slug: string; title: string } }>("", `/platform/shops/${idOrSlug}`);
  if (!res.data) return undefined;
  // فروشگاه‌های ساخته‌شده در وب‌سایت با همان نشانی‌شان در آدرس پنل شناخته می‌شوند
  const shop: Shop = { id: res.data.data.slug, slug: res.data.data.slug, title: res.data.data.title, themeId: "market" };
  rememberShop(shop);
  return shop;
}
