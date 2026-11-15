import { getCatalog } from "@/lib/catalog";
import { themeList } from "@/lib/themes";

/** فروشگاه نمایشی هر قالب؛ قالب «مارکت» با مثلث مارکت نمایش داده می‌شود */
const demoShop: Record<string, string> = { market: "mosalas" };

export interface ShowcaseTheme {
  id: string;
  name: string;
  storeType: string;
  description: string;
  brand: string;
  page: string;
  dark: boolean;
  /** نشانی فروشگاه نمایشی زنده این قالب */
  demoHref: string;
  images: string[];
}

/** قالب‌های آماده با تصویر و لینک دموی زنده؛ از همان تعریف تم‌های خود فروشگاه‌ساز خوانده می‌شود */
export function showcaseThemes(): ShowcaseTheme[] {
  return themeList.map((theme) => {
    const slug = demoShop[theme.id] ?? theme.id;
    const catalog = getCatalog(slug);
    const images = catalog.categories.map((c) => catalog.categoryCover(c)).filter(Boolean).slice(0, 3);
    return {
      id: theme.id,
      name: theme.name,
      storeType: theme.storeType,
      description: theme.description,
      brand: theme.brand,
      page: theme.page,
      dark: Boolean(theme.dark),
      demoHref: `/store/${slug}`,
      images,
    };
  });
}
