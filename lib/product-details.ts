import raw from "./product-details.json";
import type { ProductVideo } from "./video";

export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; rows: string[][] };

export interface ProductDetails {
  code: string;
  titleEn: string;
  images: string[];
  summary: string;
  highlights: string[];
  specs: [string, string][];
  content: ContentBlock[];
  videos: ProductVideo[];
}

/**
 * جزئیات کامل محصولات (گالری، ویژگی‌ها، جدول مشخصات و توضیحات ساخت‌یافته).
 * از HTML توضیحات mosalasmarket.com استخراج شده و به‌جای HTML خام، بلاک‌های امن
 * نگه داشته می‌شود تا ویتترین بدون dangerouslySetInnerHTML رندرشان کند.
 * فقط سمت سرور import می‌شود تا حجمش وارد باندل کلاینت نشود.
 */
const details = raw as unknown as Record<string, ProductDetails>;

export function getProductDetails(id: number): ProductDetails | null {
  return details[id] ?? null;
}
