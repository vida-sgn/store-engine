import type { ThemeId } from "@/lib/themes";
import { GolbargCartPage } from "./golbarg/CartPage";
import { PixelCartPage } from "./pixel/CartPage";
import { SabzinehCartPage } from "./sabzineh/CartPage";
import { TermeCartPage } from "./terme/CartPage";

export type CartPageVariantProps = { heading: string; emptyText: string };

/** صفحه سبد اختصاصی هر تم؛ تمی که اینجا نیست صفحه سبد مارکت را می‌گیرد */
export const themeCartPages: Partial<Record<ThemeId, (props: CartPageVariantProps) => React.ReactNode>> = {
  terme: TermeCartPage,
  pixel: PixelCartPage,
  golbarg: GolbargCartPage,
  sabzineh: SabzinehCartPage,
};
