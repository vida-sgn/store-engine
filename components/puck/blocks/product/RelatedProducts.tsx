"use client";

import { ProductCard } from "@/components/storefront/product-card";
import { ScrollRow } from "@/components/storefront/scroll-row";
import { useProductPageOrSample } from "./sample";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { SectionHeader, customBg, customRadius, isTone, toneSurface, type SectionFont, type SectionWeight, type Tone } from "../shared";
import { NeedsContext, type PuckEditProps } from "./shared";

export interface RelatedProductsProps {
  limit?: number;
  radius?: "md" | "lg" | "custom";
  /** گردی سفارشی گوشه‌ها (px)؛ فقط وقتی `radius` روی `custom` است */
  radiusCustom?: number;
  bgTone?: "surface" | "white" | Tone | "custom";
  /** کد هگز پس‌زمینهٔ سفارشی؛ رنگ متن خودکار بر اساس روشنایی انتخاب می‌شود */
  bgCustom?: string;
  showHeading?: boolean;
  showAllLink?: boolean;
  /** فونت تیتر بخش؛ پیش‌فرض فونت نمایشی تم */
  font?: SectionFont;
  /** وزن تیتر بخش؛ پیش‌فرض `font-black` */
  weight?: SectionWeight;
}

// TODO: عنوان واقعی این بخش بعداً از بک‌اند ادمین / page_builder API می‌آید؛
// این بلاک عمداً visual-only است و متن فعلاً داخل خودش نگه داشته می‌شود.
const HEADING = "کالاهای مشابه";

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
  custom: "",
} as const;

/** تن‌های روشن؛ متن این بلاک تیره است و باید روی زمینه روشن خوانده شود */
const bgMap: Record<"surface" | "white" | Tone | "custom", string> = {
  surface: "bg-surface",
  white: "bg-white",
  rose: "bg-rose-50",
  sky: "bg-sky-50",
  amber: "bg-amber-50",
  emerald: "bg-emerald-50",
  violet: "bg-violet-50",
  zinc: "bg-zinc-100",
  custom: "",
};

export const RelatedProducts = ({
  limit = 12,
  radius = "lg",
  radiusCustom,
  bgTone = "surface",
  bgCustom,
  showHeading = true,
  showAllLink = true,
  font = "display",
  weight = "black",
  puck,
}: RelatedProductsProps & PuckEditProps) => {
  const page = useProductPageOrSample(Boolean(puck?.isEditing));
  const { basePath } = useStore();
  if (!page) return <NeedsContext label="کالاهای مشابه" />;

  const products = page.related.slice(0, limit);
  if (!products.length) return <></>;
  const category = page.product.categories[0];

  const radiusClass = radiusMap[radius] ?? radiusMap.lg;
  const bgClass = bgMap[bgTone] ?? bgMap.surface;
  // با تن، پس‌زمینه و رنگ متن با هم عوض می‌شوند تا عنوان روی زمینهٔ روشن خوانا بماند
  const surf = isTone(bgTone) ? toneSurface(bgTone) : null;

  return (
    <section
      dir="rtl"
      className={cn("my-4 p-4 md:p-6", radiusClass, surf ? [surf.bg, surf.base] : bgClass)}
      style={{ ...customBg(bgTone, bgCustom), ...customRadius(radius, radiusCustom) }}
    >
      {showHeading ? (
        <SectionHeader
          title={HEADING}
          href={showAllLink && category ? `${basePath}/category/${category}` : undefined}
          accent={surf?.accent ?? (bgTone === "white" ? "text-brand-on-light" : undefined)}
          font={font}
          weight={weight}
        />
      ) : null}
      <ScrollRow wrap={Boolean(puck?.isEditing)}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} className="ring-1 ring-black/5" />
        ))}
      </ScrollRow>
    </section>
  );
};
