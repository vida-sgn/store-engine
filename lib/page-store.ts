import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Data } from "@measured/puck";
import { resolveShop } from "./shops";

/**
 * ذخیره‌گاه فایل‌محور برای JSON صفحات منتشرشده (`.data/pages`).
 * جایگزین موقت localStorage است تا ویتترین بتواند سمت سرور (SDUI واقعی)
 * همان داده‌ای را رندر کند که ادمین منتشر کرده؛ در نسخه نهایی
 * این ماژول با بک‌اند Go جایگزین می‌شود.
 */
const DATA_DIR = path.join(process.cwd(), ".data", "pages");

function pageFilePath(shop: string, pageId: string): string {
  // ادمین با id و ویتترین با slug صدا می‌زند؛ هر دو باید به یک فایل برسند
  shop = resolveShop(shop)?.slug ?? shop;
  // کلیدها فقط حروف، عدد و خط تیره؛ تا هر ورودی دیگری مسیر فایل را دستکاری نکند
  const key = `${shop}-${pageId}`.replace(/[^a-zA-Z0-9_-]/g, "");
  return path.join(DATA_DIR, `${key}.json`);
}

export async function getPageData(shop: string, pageId: string): Promise<Data | null> {
  try {
    const raw = await readFile(pageFilePath(shop, pageId), "utf8");
    return JSON.parse(raw) as Data;
  } catch {
    return null;
  }
}

export async function savePageData(shop: string, pageId: string, data: Data): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(pageFilePath(shop, pageId), JSON.stringify(data, null, 2), "utf8");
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
export async function listPublishedPages(shop: string): Promise<string[]> {
  const slug = resolveShop(shop)?.slug ?? shop;
  try {
    const files = await readdir(DATA_DIR);
    return files
      .filter((f) => f.startsWith(`${slug}-`) && f.endsWith(".json"))
      .map((f) => f.slice(slug.length + 1, -".json".length));
  } catch {
    return [];
  }
}
