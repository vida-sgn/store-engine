import type { ProductMainProps } from "@/components/puck/blocks/product/ProductMain";
import type { ThemeId } from "@/lib/themes";
import { GolbargProductMain } from "./golbarg/ProductMain";
import { PixelProductMain } from "./pixel/ProductMain";
import { SabzinehProductMain } from "./sabzineh/ProductMain";
import { TermeProductMain } from "./terme/ProductMain";

/** بخش اصلی صفحه محصول اختصاصی هر تم؛ تمی که اینجا نیست چیدمان مارکت را می‌گیرد */
export const themeProductMains: Partial<Record<ThemeId, (props: ProductMainProps) => React.ReactNode>> = {
  terme: TermeProductMain,
  pixel: PixelProductMain,
  golbarg: GolbargProductMain,
  sabzineh: SabzinehProductMain,
};
