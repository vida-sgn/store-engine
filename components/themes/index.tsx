import { StoreFooter } from "@/components/storefront/store-footer";
import { StoreHeader } from "@/components/storefront/store-header";
import type { ThemeId } from "@/lib/themes";
import { GolbargFooter } from "./golbarg/Footer";
import { GolbargHeader } from "./golbarg/Header";
import { PixelFooter } from "./pixel/Footer";
import { SabzinehFooter } from "./sabzineh/Footer";
import { SabzinehHeader } from "./sabzineh/Header";
import { PixelHeader } from "./pixel/Header";
import { TermeFooter } from "./terme/Footer";
import { TermeHeader } from "./terme/Header";

export type HeaderShop = {
  title: string;
  logo?: string;
  tagline?: string;
  announcement?: string;
};

type HeaderComponent = (props: { shop: HeaderShop }) => React.ReactNode;
type FooterComponent = (props: { title: string; basePath: string; shopSlug: string }) => React.ReactNode;

/**
 * هدر و پاورقی هر تم. هر تم ساختار خودش را دارد؛ تمی که هنوز نسخه اختصاصی
 * ندارد از هدر و پاورقی مارکت استفاده می‌کند.
 */
const headers: Partial<Record<ThemeId, HeaderComponent>> = {
  market: StoreHeader,
  terme: TermeHeader,
  pixel: PixelHeader,
  golbarg: GolbargHeader,
  sabzineh: SabzinehHeader,
};

const footers: Partial<Record<ThemeId, FooterComponent>> = {
  market: StoreFooter,
  terme: TermeFooter,
  pixel: PixelFooter,
  golbarg: GolbargFooter,
  sabzineh: SabzinehFooter,
};

export function ThemeHeader({ themeId, shop }: { themeId: ThemeId; shop: HeaderShop }) {
  const Header = headers[themeId] ?? StoreHeader;
  return <Header shop={shop} />;
}

export function ThemeFooter({
  themeId,
  ...props
}: {
  themeId: ThemeId;
  title: string;
  basePath: string;
  shopSlug: string;
}) {
  const Footer = footers[themeId] ?? StoreFooter;
  return <Footer {...props} />;
}
