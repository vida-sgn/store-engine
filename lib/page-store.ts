import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Data } from "@measured/puck";
import { backendFetch, isUnavailable } from "./backend";
import { resolveShop } from "./shops";

/**
 * ذخیره‌گاه JSON صفحات منتشرشده.
 * منبع اصلی بک‌اند Go است (ماژول pagebuilder با کش Redis). فقط فروشگاه‌هایی که در بک‌اند
 * وجود ندارند (فروشگاه‌های نمایشی تم‌ها) از ذخیره‌گاه فایل‌محور `.data/pages` استفاده می‌کنند.
 */
const DATA_DIR = path.join(process.cwd(), ".data", "pages");

const slugOf = (shop: string) => resolveShop(shop)?.slug ?? shop;

function pageFilePath(shop: string, pageId: string): string {
  // کلیدها فقط حروف، عدد و خط تیره؛ تا هر ورودی دیگری مسیر فایل را دستکاری نکند
  const key = `${slugOf(shop)}-${pageId}`.replace(/[^a-zA-Z0-9_-]/g, "");
  return path.join(DATA_DIR, `${key}.json`);
}

async function readPageFile(shop: string, pageId: string): Promise<Data | null> {
  try {
    return JSON.parse(await readFile(pageFilePath(shop, pageId), "utf8")) as Data;
  } catch {
    return null;
  }
}

export async function getPageData(shop: string, pageId: string): Promise<Data | null> {
  const res = await backendFetch<Data>(slugOf(shop), `/store/pages/${encodeURIComponent(pageId)}`);
  if (res.data) return res.data;
  // فروشگاه در بک‌اند هست ولی این صفحه منتشر نشده: قالب پیش‌فرض نمایش داده می‌شود
  if (!isUnavailable(res)) return null;
  return readPageFile(shop, pageId);
}

export type SaveResult = { ok: true } | { ok: false; status: number; message: string };

/**
 * انتشار صفحه. cookie نشست ادمین است که مرورگر فرستاده؛ بک‌اند با همان دسترسی «صفحه‌ساز» را
 * بررسی می‌کند.
 */
export async function savePageData(shop: string, pageId: string, data: Data, cookie: string | null): Promise<SaveResult> {
  const res = await backendFetch(slugOf(shop), `/admin/pages/${encodeURIComponent(pageId)}`, { method: "PUT", body: JSON.stringify(data), cookie });
  if (res.status >= 200 && res.status < 300) return { ok: true };
  if (res.code === "tenant_not_found") {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(pageFilePath(shop, pageId), JSON.stringify(data, null, 2), "utf8");
    return { ok: true };
  }
  // بک‌اند خاموش یا دسترسی ناکافی: صفحه ذخیره نشده و باید به کاربر گفته شود
  return { ok: false, status: res.status || 503, message: res.message ?? "ذخیره صفحه انجام نشد" };
}

/** اعتبارسنجی حداقلی برای بدنه‌ای که ادعای Puck Data بودن دارد. */
export function isPuckData(value: unknown): value is Data {
  if (typeof value !== "object" || value === null) return false;
  const data = value as Record<string, unknown>;
  return Array.isArray(data.content) && typeof data.root === "object" && data.root !== null;
}

/** عنوان صفحه از روی props ریشه داده Puck؛ برای metadata ویتترین. */
export function getPageTitle(data: Data): string | undefined {
  const rootProps = (data as unknown as { root?: { props?: { title?: unknown } } }).root?.props;
  return typeof rootProps?.title === "string" && rootProps.title.trim() !== ""
    ? rootProps.title
    : undefined;
}

/** شناسه صفحه‌هایی که برای این فروشگاه منتشر شده‌اند (برای فهرست صفحه‌ها در پنل ادمین) */
export async function listPublishedPages(shop: string, cookie: string | null): Promise<string[]> {
  const slug = slugOf(shop);
  const res = await backendFetch<{ data: { slug: string }[] }>(slug, "/admin/pages", { cookie });
  if (res.data) return res.data.data.map((p) => p.slug);
  if (!isUnavailable(res)) return [];
  try {
    const files = await readdir(DATA_DIR);
    return files.filter((f) => f.startsWith(`${slug}-`) && f.endsWith(".json")).map((f) => f.slice(slug.length + 1, -".json".length));
  } catch {
    return [];
  }
}
