"use client";

import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { type ProductSource } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { SectionHeader, isTone, sourceHref, toneSurface, type SectionFont, type SectionWeight, type Tone } from "./shared";

export interface ProductGridProps {
  productGroup?: ProductSource;
  limit?: number;
  columns?: 2 | 3 | 4;
  gap?: "tight" | "normal" | "wide";
  bgTone?: "transparent" | "white" | Tone;
  radius?: "md" | "lg";
  showHeading?: boolean;
  showAllLink?: boolean;
  /** فونت تیتر بخش؛ پیش‌فرض فونت نمایشی تم */
  font?: SectionFont;
  /** وزن تیتر بخش؛ پیش‌فرض `font-black` */
  weight?: SectionWeight;
  /**
   * منسوخ (legacy): فقط برای صفحه‌های قدیمی ذخیره‌شده در Puck که هنوز `source` دارند
   * و `productGroup` ندارند. این پراپ در puck.config.tsx فیلد ندارد.
   */
  source?: ProductSource;
}

// TODO: عنوان واقعی هر گروه بعداً از بک‌اند ادمین / page_builder API می‌آید؛
// این بلاک عمداً visual-only است. (عنوان «جدیدترین‌ها» در این بلاک با کاروسل فرق دارد.)
const GROUP_META: Record<string, { heading: string }> = {
  bestsellers: { heading: "پرفروش‌ترین محصولات" },
  newest: { heading: "جدیدترین محصولات" },
  discounted: { heading: "تخفیف‌دارها" },
  "category:lighting": { heading: "دنیای نور و روشنایی" },
  "category:health": { heading: "سلامت و مراقبت پوست" },
};

const FALLBACK_META = { heading: "محصولات" };

const gridCols: Record<2 | 3 | 4, string> = {
  2: "grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
};

const gapMap = {
  tight: "gap-2",
  normal: "gap-2 md:gap-3",
  wide: "gap-3 md:gap-4",
} as const;

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
} as const;

/** تن‌های روشن؛ متن این بلاک تیره است و باید روی زمینه روشن خوانده شود */
const bgMap: Record<"transparent" | "white" | Tone, string> = {
  transparent: "",
  white: "bg-white",
  rose: "bg-rose-50",
  sky: "bg-sky-50",
  amber: "bg-amber-50",
  emerald: "bg-emerald-50",
  violet: "bg-violet-50",
  zinc: "bg-zinc-100",
};

export const ProductGrid = ({
  productGroup,
  limit = 8,
  columns = 4,
  gap = "normal",
  bgTone = "transparent",
  radius = "lg",
  showHeading = true,
  showAllLink = true,
  font = "display",
  weight = "black",
  source,
}: ProductGridProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  // چیدمان‌های قدیمی source نداشتند؛ پیش‌فرض جدیدترین‌هاست
  const group = productGroup ?? source ?? "newest";
  const products = getProducts(group, limit);

  const meta = GROUP_META[group] ?? FALLBACK_META;
  const gapClass = gapMap[gap] ?? gapMap.normal;
  const bgClass = bgMap[bgTone] ?? bgMap.transparent;
  // با تن، پس‌زمینه و رنگ متن با هم عوض می‌شوند تا عنوان روی زمینهٔ روشن خوانا بماند
  const surf = isTone(bgTone) ? toneSurface(bgTone) : null;
  const radiusClass = radiusMap[radius] ?? radiusMap.lg;

  return (
    <section
      dir="rtl"
      id="products"
      className={cn("my-6", radiusClass, surf ? [surf.bg, surf.base] : bgClass, bgTone !== "transparent" ? "p-4 md:p-6" : undefined)}
    >
      {showHeading ? (
        <SectionHeader
          title={meta.heading}
          href={showAllLink ? sourceHref(basePath, group) : undefined}
          accent={surf?.accent ?? (bgTone === "white" ? "text-brand-on-light" : undefined)}
          font={font}
          weight={weight}
        />
      ) : null}
      <div className={cn("grid", gapClass, gridCols[columns] ?? gridCols[4])}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
