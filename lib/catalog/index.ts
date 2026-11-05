import { golbargCatalog } from "./golbarg";
import { mosalasCatalog } from "./mosalas";
import { pixelCatalog } from "./pixel";
import { sabzinehCatalog } from "./sabzineh";
import { termeCatalog } from "./terme";
import type { Catalog, ProductSource } from "./core";

export * from "./core";

/** کاتالوگ هر فروشگاه با slug آن؛ فروشگاه‌های بدون کاتالوگ از نمونه مثلث مارکت استفاده می‌کنند */
const catalogs: Record<string, Catalog> = {
  mosalas: mosalasCatalog,
  terme: termeCatalog,
  pixel: pixelCatalog,
  golbarg: golbargCatalog,
  sabzineh: sabzinehCatalog,
};

export function getCatalog(shopSlug: string): Catalog {
  return catalogs[shopSlug] ?? mosalasCatalog;
}

/**
 * گزینه‌های «منبع محصولات» در صفحه‌ساز. پیکربندی Puck ایستاست، پس دسته‌های همه
 * فروشگاه‌ها با نامشان آمده‌اند؛ دسته‌ای که در فروشگاه جاری نیست فهرست خالی می‌دهد.
 */
export const productSourceOptions: { label: string; value: ProductSource }[] = [
  { label: "پرفروش‌ترین‌ها", value: "bestsellers" },
  { label: "تخفیف‌دارها", value: "discounted" },
  { label: "جدیدترین‌ها", value: "newest" },
  ...Object.values(catalogs).flatMap((catalog) =>
    catalog.categories.map((c) => ({ label: `دسته: ${c.title}`, value: `category:${c.slug}` as const }))
  ),
].filter((option, i, all) => all.findIndex((o) => o.value === option.value) === i) as { label: string; value: ProductSource }[];
