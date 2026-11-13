"use client";

import { ProductCard } from "@/components/storefront/product-card";
import { ScrollRow } from "@/components/storefront/scroll-row";
import { useStore } from "@/components/storefront/store-context";
import { type ProductSource } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import {
  SectionHeader,
  customBg,
  customGap,
  customRadius,
  fontClassFor,
  isHexColor,
  isTone,
  pxClassFor,
  sourceHref,
  textOr,
  toneSurface,
  type ProductCardVariant,
  type SectionFont,
  type SectionWeight,
  type Tone,
  manualProductsOf,
} from "./shared";
import type { PuckEditProps } from "./product/shared";

export interface ProductGridProps {
  productGroup?: ProductSource;
  limit?: number;
  /** چیدمان: شبکه (پیش‌فرض امروز) یا ریل افقی */
  layout?: "grid" | "scroll";
  /** استایل کارت محصول داخل این بلاک */
  cardVariant?: ProductCardVariant;
  columns?: 2 | 3 | 4;
  gap?: "tight" | "normal" | "wide" | "custom" | number;
  /** رنگ زمینه: شفاف، سفید، پریست پالت یا کد هگز سفارشی */
  bgTone?: "transparent" | "white" | Tone | string;
  /** رنگ هگز دلخواه (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  /** گردی گوشهٔ دلخواه به پیکسل (سازگاری با صفحه‌های Round J) */
  radiusCustom?: number;
  /** فاصلهٔ دلخواه بین کارت‌ها به پیکسل (سازگاری با صفحه‌های Round J) */
  gapCustom?: number;
  showHeading?: boolean;
  showAllLink?: boolean;
  /** عنوان بخش؛ خالی یعنی همان عنوان پیش‌فرض گروه */
  heading?: string;
  /** فونت تیتر بخش؛ پیش‌فرض فونت نمایشی تم */
  font?: SectionFont;
  /** وزن تیتر بخش؛ پیش‌فرض `font-black` */
  weight?: SectionWeight;
  /**
   * منسوخ (legacy): فقط برای صفحه‌های قدیمی ذخیره‌شده در Puck که هنوز `source` دارند
   * و `productGroup` ندارند. این پراپ در puck.config.tsx فیلد ندارد.
   */
  /** کالاهای انتخاب‌دستی (شناسه‌ها)؛ خالی یعنی همان منبع گروه محصول */
  manualProducts?: string[];
  source?: ProductSource;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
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
  /** فاصلهٔ سفارشی با استایل درون‌خطی می‌آید، پس کلاسی لازم نیست */
  custom: "",
} as const;

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
  custom: "",
} as const;

/** تن‌های روشن؛ متن این بلاک تیره است و باید روی زمینه روشن خوانده شود */
const bgMap: Record<"transparent" | "white" | Tone | "custom", string> = {
  transparent: "",
  white: "bg-white",
  rose: "bg-rose-50",
  sky: "bg-sky-50",
  amber: "bg-amber-50",
  emerald: "bg-emerald-50",
  violet: "bg-violet-50",
  zinc: "bg-zinc-100",
  /** رنگ سفارشی با استایل درون‌خطی می‌آید، پس کلاسی لازم نیست */
  custom: "",
};

export const ProductGrid = ({
  productGroup,
  limit = 8,
  layout = "grid",
  cardVariant = "theme",
  columns = 4,
  gap = "normal",
  bgTone = "transparent",
  bgCustom,
  radius = "lg",
  radiusCustom,
  gapCustom,
  showHeading = true,
  showAllLink = true,
  heading,
  font = "display",
  weight = "black",
  manualProducts,
  source,
  puck,
}: ProductGridProps & PuckEditProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  // چیدمان‌های قدیمی source نداشتند؛ پیش‌فرض جدیدترین‌هاست
  const group = productGroup ?? source ?? "newest";
  /** انتخاب دستی بر گروه محصول مقدم است؛ خالی بودنش یعنی همان رفتار قبلی */
  const products = manualProductsOf(catalog.products, manualProducts, limit) ?? getProducts(group, limit);

  const meta = GROUP_META[group] ?? FALLBACK_META;
  const gapClass = pxClassFor(gapMap, gap) || gapMap.normal;
  const custom = isHexColor(bgTone);
  const bgClass = custom ? "" : (bgMap[bgTone as "transparent" | "white" | Tone] ?? bgMap.transparent);
  // با تن، پس‌زمینه و رنگ متن با هم عوض می‌شوند تا عنوان روی زمینهٔ روشن خوانا بماند
  const surf = isTone(bgTone) ? toneSurface(bgTone) : null;
  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;

  return (
    <section
      dir="rtl"
      id="products"
      className={cn(
        "my-6",
        radiusClass,
        surf ? [surf.bg, surf.base] : bgClass,
        (bgTone !== "transparent" || custom) && "p-4 md:p-6",
        fontClassFor(font)
      )}
      style={{ ...customBg(bgTone, bgCustom), ...customRadius(radius, radiusCustom) }}
    >
      {showHeading ? (
        <SectionHeader
          title={textOr(heading, meta.heading)}
          href={showAllLink ? sourceHref(basePath, group) : undefined}
          accent={surf?.accent ?? (bgTone === "white" || custom ? "text-brand-on-light" : undefined)}
          font={font}
          weight={weight}
        />
      ) : null}
      {layout === "scroll" ? (
        <ScrollRow wrap={Boolean(puck?.isEditing)} columns={columns}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} variant={cardVariant !== "theme" ? cardVariant : undefined} />
          ))}
        </ScrollRow>
      ) : (
        <div className={cn("grid", gapClass, gridCols[columns] ?? gridCols[4])} style={customGap(gap, gapCustom)}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} variant={cardVariant !== "theme" ? cardVariant : undefined} />
          ))}
        </div>
      )}
    </section>
  );
};
