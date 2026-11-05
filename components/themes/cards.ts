import type { Product } from "@/lib/catalog";
import type { ThemeId } from "@/lib/themes";
import { GolbargProductCard } from "./golbarg/ProductCard";
import { PixelProductCard } from "./pixel/ProductCard";
import { SabzinehProductCard } from "./sabzineh/ProductCard";
import { TermeProductCard } from "./terme/ProductCard";

export type CardProps = { product: Product; className?: string };

/** کارت محصول اختصاصی هر تم؛ تمی که اینجا نیست کارت مارکت را می‌گیرد */
export const themeCards: Partial<Record<ThemeId, (props: CardProps) => React.ReactNode>> = {
  terme: TermeProductCard,
  pixel: PixelProductCard,
  golbarg: GolbargProductCard,
  sabzineh: SabzinehProductCard,
};
