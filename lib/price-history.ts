import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Product } from "./catalog";

export interface PricePoint {
  /** تاریخ میلادی YYYY-MM-DD */
  date: string;
  price: number;
  compareAt?: number;
}

/**
 * تاریخچه واقعی قیمت هر کالا (`.data/price-history`).
 * داده ساختگی نداریم: هر بار صفحه محصول باز می‌شود قیمت فعلی با آخرین ثبت مقایسه
 * و فقط در صورت تغییر (یا اولین بار) یک نقطه اضافه می‌شود؛ پس نمودار از روز
 * راه‌اندازی به بعد پر می‌شود. با اتصال بک‌اند، همین قرارداد از API می‌آید.
 */
const DATA_DIR = path.join(process.cwd(), ".data", "price-history");

function fileFor(shop: string) {
  return path.join(DATA_DIR, `${shop.replace(/[^a-zA-Z0-9_-]/g, "")}.json`);
}

async function readAll(shop: string): Promise<Record<string, PricePoint[]>> {
  try {
    return JSON.parse(await readFile(fileFor(shop), "utf8")) as Record<string, PricePoint[]>;
  } catch {
    return {};
  }
}

export async function recordPriceHistory(shop: string, product: Product): Promise<PricePoint[]> {
  const all = await readAll(shop);
  const history = all[product.id] ?? [];
  const last = history.at(-1);

  if (!last || last.price !== product.price || last.compareAt !== product.compareAt) {
    history.push({
      // تاریخ محلی فروشگاه، نه UTC؛ وگرنه نیمه‌شب تهران روز قبل ثبت می‌شود
      date: new Date().toLocaleDateString("sv-SE"),
      price: product.price,
      ...(product.compareAt ? { compareAt: product.compareAt } : {}),
    });
    all[product.id] = history;
    try {
      await mkdir(DATA_DIR, { recursive: true });
      await writeFile(fileFor(shop), JSON.stringify(all), "utf8");
    } catch {
      // ثبت نشد؛ نمودار با همان نقاط قبلی نمایش داده می‌شود
    }
  }
  return history;
}
