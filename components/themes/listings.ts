import type { ProductListingProps } from "@/components/puck/blocks/ProductListing";
import type { ThemeId } from "@/lib/themes";
import { GolbargListing } from "./golbarg/Listing";
import { PixelListing } from "./pixel/Listing";
import { SabzinehListing } from "./sabzineh/Listing";
import { TermeListing } from "./terme/Listing";

/** صفحه دسته/جستجوی اختصاصی هر تم؛ تمی که اینجا نیست چیدمان مارکت را می‌گیرد */
export const themeListings: Partial<Record<ThemeId, (props: ProductListingProps) => React.ReactNode>> = {
  terme: TermeListing,
  pixel: PixelListing,
  golbarg: GolbargListing,
  sabzineh: SabzinehListing,
};
