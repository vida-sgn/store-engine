import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { findShop } from "./shop-lookup";
import type { Shop, ShopTheme } from "./shops";
import { isThemeId, type ThemeId } from "./themes";

export interface StoredThemeConfig {
  themeId: ThemeId;
  customColors?: Partial<ShopTheme>;
}

const DATA_DIR = path.join(process.cwd(), ".data", "themes");

function themeFilePath(shop: Shop): string {
  return path.join(DATA_DIR, `${shop.slug.replace(/[^a-zA-Z0-9_-]/g, "")}.json`);
}

function sanitizeHex(val: unknown): string | undefined {
  return typeof val === "string" && /^#[0-9a-fA-F]{6}$/.test(val.trim()) ? val.trim() : undefined;
}

export async function getShopThemeConfig(shopIdOrSlug: string): Promise<StoredThemeConfig | null> {
  const shop = await findShop(shopIdOrSlug);
  if (!shop) return null;
  try {
    const raw = JSON.parse(await readFile(themeFilePath(shop), "utf8")) as Record<string, unknown>;
    const themeId = isThemeId(raw.themeId) ? raw.themeId : shop.themeId;
    const rawColors = (raw.customColors as Record<string, unknown> | undefined) ?? {};
    const brand = sanitizeHex(rawColors.brand);
    const brandInk = sanitizeHex(rawColors.brandInk);
    return {
      themeId,
      customColors: brand || brandInk ? { ...(brand ? { brand } : {}), ...(brandInk ? { brandInk } : {}) } : shop.theme,
    };
  } catch {
    return { themeId: shop.themeId, customColors: shop.theme };
  }
}

export async function getShopThemeId(shopIdOrSlug: string): Promise<ThemeId | null> {
  const cfg = await getShopThemeConfig(shopIdOrSlug);
  return cfg?.themeId ?? null;
}

/** فروشگاه به همراه تم و رنگ‌های سفارشی که ادمین انتخاب کرده */
export async function resolveShopWithTheme(shopIdOrSlug: string): Promise<Shop | undefined> {
  const shop = await findShop(shopIdOrSlug);
  if (!shop) return undefined;
  const cfg = await getShopThemeConfig(shop.slug);
  return {
    ...shop,
    themeId: cfg?.themeId ?? shop.themeId,
    theme: cfg?.customColors ?? shop.theme,
  };
}

export async function saveShopThemeId(
  shop: Shop,
  themeId: ThemeId,
  customColors?: Partial<ShopTheme> | null
): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const current = await getShopThemeConfig(shop.slug);
  const nextColors = customColors === null ? undefined : (customColors ?? current?.customColors);
  await writeFile(
    themeFilePath(shop),
    JSON.stringify({ themeId, ...(nextColors ? { customColors: nextColors } : {}) }, null, 2),
    "utf8"
  );
}