import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { resolveShop, type Shop } from "./shops";
import { isThemeId, type ThemeId } from "./themes";

/**
 * تم انتخاب‌شده هر فروشگاه در پنل ادمین (`.data/themes`).
 * تا وقتی ادمین تمی انتخاب نکرده، تم پیش‌فرض رجیستری فروشگاه‌ها استفاده می‌شود؛
 * در نسخه نهایی این مقدار از بک‌اند Go می‌آید.
 */
const DATA_DIR = path.join(process.cwd(), ".data", "themes");

function themeFilePath(shop: Shop): string {
  return path.join(DATA_DIR, `${shop.slug.replace(/[^a-zA-Z0-9_-]/g, "")}.json`);
}

export async function getShopThemeId(shopIdOrSlug: string): Promise<ThemeId | null> {
  const shop = resolveShop(shopIdOrSlug);
  if (!shop) return null;
  try {
    const saved = JSON.parse(await readFile(themeFilePath(shop), "utf8")) as { themeId?: unknown };
    return isThemeId(saved.themeId) ? saved.themeId : shop.themeId;
  } catch {
    return shop.themeId;
  }
}

/** فروشگاه با تمی که ادمین انتخاب کرده؛ ویتترین و API همه از این می‌خوانند */
export async function resolveShopWithTheme(shopIdOrSlug: string): Promise<Shop | undefined> {
  const shop = resolveShop(shopIdOrSlug);
  if (!shop) return undefined;
  return { ...shop, themeId: (await getShopThemeId(shop.slug)) ?? shop.themeId };
}

export async function saveShopThemeId(shop: Shop, themeId: ThemeId): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(themeFilePath(shop), JSON.stringify({ themeId }, null, 2), "utf8");
}
