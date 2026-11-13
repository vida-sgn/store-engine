"use client";

import { ProductCard } from "@/components/storefront/product-card";
import { ScrollRow } from "@/components/storefront/scroll-row";
import { useStore } from "@/components/storefront/store-context";
import { type ProductSource } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { SectionHeader, customBg, fontClassFor, isHexColor, isTone, manualProductsOf, pxClassFor, sourceHref, textOr, toneSurface, type ProductCardVariant, type SectionFont, type SectionWeight, type Tone } from "./shared";
import type { PuckEditProps } from "./product/shared";

export interface ProductCarouselProps {
  productGroup?: ProductSource;
  limit?: number;
  /** چیدمان: ریل افقی (پیش‌فرض امروز) یا شبکهٔ چندستونه */
  layout?: "scroll" | "grid";
  /** تعداد ستون‌ها در حالت شبکه */
  columns?: 2 | 3 | 4;
  /** استایل کارت محصول داخل این بلاک */
  cardVariant?: ProductCardVariant;
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  /** رنگ زمینه: سفید، پریست پالت یا کد هگز سفارشی */
  bgTone?: "white" | Tone | string;
  showSubtitle?: boolean;
  showAllLink?: boolean;
  /** عنوان بخش؛ خالی یعنی همان عنوان پیش‌فرض گروه */
  heading?: string;
  /** زیرعنوان بخش؛ خالی یعنی همان زیرعنوان پیش‌فرض گروه */
  subtitle?: string;
  /** فونت تیتر بخش؛ پیش‌فرض فونت نمایشی تم */
  font?: SectionFont;
  /** وزن تیتر بخش؛ پیش‌فرض `font-black` */
  weight?: SectionWeight;
  /**
   * منسوخ (legacy): فقط برای صفحه‌های قدیمی ذخیره‌شده در Puck که هنوز `source` دارند
   * و `productGroup` ندارند. این پراپ در puck.config.tsx فیلد ندارد و باید حذف بماند.
   */
  /** کالاهای انتخاب‌دستی (شناسه‌ها)؛ خالی یعنی همان منبع گروه محصول */
  manualProducts?: string[];
  source?: ProductSource;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

// TODO: عنوان و زیرعنوان واقعی هر گروه بعداً از بک‌اند ادمین / page_builder API می‌آید؛
// این بلاک عمداً visual-only است و متن‌ها فعلاً داخل خودش نگه داشته می‌شوند.
const GROUP_META: Record<string, { heading: string; subtitle: string }> = {
  bestsellers: { heading: "پرفروش‌ترین محصولات", subtitle: "انتخاب بیشتر مشتری‌های مثلث مارکت" },
  newest: { heading: "تازه‌های مثلث مارکت", subtitle: "" },
  discounted: { heading: "تخفیف‌دارها", subtitle: "" },
  "category:lighting": { heading: "دنیای نور و روشنایی", subtitle: "پنل‌های هوشمند، چراغ‌های شارژی و خورشیدی" },
  "category:health": { heading: "سلامت و مراقبت پوست", subtitle: "بخور سرد، میکرودرم و تنس عضلانی" },
};

const FALLBACK_META = { heading: "محصولات", subtitle: "" };

/** ستون‌های شبکه؛ کلاس‌ها لیترال‌اند و در زمان اجرا ساخته نمی‌شوند */
const gridCols = {
  2: "grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
} as const;

/** تن‌های روشن؛ متن این بلاک تیره است و باید روی زمینه روشن خوانده شود */
const bgMap: Record<"white" | Tone, string> = {
  white: "bg-white",
  rose: "bg-rose-50",
  sky: "bg-sky-50",
  amber: "bg-amber-50",
  emerald: "bg-emerald-50",
  violet: "bg-violet-50",
  zinc: "bg-zinc-100",
};

export const ProductCarousel = ({
  productGroup,
  limit = 12,
  layout = "scroll",
  columns = 4,
  cardVariant = "theme",
  radius = "lg",
  bgTone = "white",
  showSubtitle = true,
  showAllLink = true,
  heading,
  subtitle,
  font = "display",
  weight = "black",
  manualProducts,
  source,
  puck,
}: ProductCarouselProps & PuckEditProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  const group = productGroup ?? source ?? "bestsellers";
  /** انتخاب دستی بر گروه محصول مقدم است */
  const products = manualProductsOf(catalog.products, manualProducts, limit) ?? getProducts(group, limit);
  if (!products.length) return <></>;

  const meta = GROUP_META[group] ?? FALLBACK_META;
  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;
  const custom = isHexColor(bgTone);
  const bgClass = custom ? "" : (bgMap[bgTone as "white" | Tone] ?? bgMap.white);
  // با تن، پس‌زمینه و رنگ متن با هم عوض می‌شوند تا عنوان روی زمینهٔ روشن خوانا بماند
  const surf = isTone(bgTone) ? toneSurface(bgTone) : null;

  return (
    <section
      dir="rtl"
      className={cn("my-6 p-4 md:p-6", radiusClass, surf ? [surf.bg, surf.base] : bgClass, fontClassFor(font))}
      style={customBg(bgTone)}
    >
      <SectionHeader
        title={textOr(heading, meta.heading)}
        subtitle={showSubtitle ? textOr(subtitle, meta.subtitle) : undefined}
        href={showAllLink ? sourceHref(basePath, group) : undefined}
        accent={surf?.accent ?? (bgTone === "white" || custom ? "text-brand-on-light" : undefined)}
        font={font}
        weight={weight}
      />
      {layout === "grid" ? (
        <div className={cn("grid gap-3", gridCols[columns] ?? gridCols[4])}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} className="ring-1 ring-zinc-100" variant={cardVariant !== "theme" ? cardVariant : undefined} />
          ))}
        </div>
      ) : (
        <ScrollRow wrap={Boolean(puck?.isEditing)} columns={columns}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} className="ring-1 ring-zinc-100" variant={cardVariant !== "theme" ? cardVariant : undefined} />
          ))}
        </ScrollRow>
      )}
    </section>
  );
};
