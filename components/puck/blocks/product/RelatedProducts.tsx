"use client";

import { ProductCard } from "@/components/storefront/product-card";
import { ScrollRow } from "@/components/storefront/scroll-row";
import { useProductPageOrSample } from "./sample";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { SectionHeader, customBg, customRadius, fontClassFor, isHexColor, isTone, manualProductsOf, pxClassFor, textOr, toneSurface, type ProductCardVariant, type SectionFont, type SectionWeight, type Tone } from "../shared";
import { NeedsContext, type PuckEditProps } from "./shared";

export interface RelatedProductsProps {
  limit?: number;
  /** چیدمان: ریل افقی (پیش‌فرض امروز) یا شبکهٔ چندستونه */
  layout?: "scroll" | "grid";
  /** تعداد ستون‌ها در حالت شبکه */
  columns?: 2 | 3 | 4;
  /** استایل کارت محصول داخل این بلاک */
  cardVariant?: ProductCardVariant;
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  /** گردی سفارشی گوشه‌ها (px)؛ سازگاری با صفحه‌های Round J */
  radiusCustom?: number;
  /** رنگ زمینه: سطحی، سفید، پریست پالت یا کد هگز سفارشی */
  bgTone?: "surface" | "white" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  showHeading?: boolean;
  showAllLink?: boolean;
  /** فونت تیتر بخش؛ پیش‌فرض فونت نمایشی تم */
  font?: SectionFont;
  /** وزن تیتر بخش؛ پیش‌فرض `font-black` */
  weight?: SectionWeight;
  /** کالاهای انتخاب‌دستی (شناسه‌ها)؛ خالی یعنی همان منبع گروه محصول */
  manualProducts?: string[];
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

// TODO: عنوان واقعی این بخش بعداً از بک‌اند ادمین / page_builder API می‌آید؛
// این بلاک عمداً visual-only است و متن فعلاً داخل خودش نگه داشته می‌شود.
const HEADING = "کالاهای مشابه";

/** ستون‌های شبکه؛ کلاس‌ها لیترال‌اند و در زمان اجرا ساخته نمی‌شوند */
const gridCols = {
  2: "grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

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
  layout = "scroll",
  columns = 4,
  cardVariant = "theme",
  radius = "lg",
  radiusCustom,
  bgTone = "surface",
  bgCustom,
  heading,
  showHeading = true,
  showAllLink = true,
  font = "display",
  weight = "black",
  manualProducts,
  puck,
}: RelatedProductsProps & PuckEditProps) => {
  const page = useProductPageOrSample(Boolean(puck?.isEditing));
  const { basePath, catalog } = useStore();
  if (!page) return <NeedsContext label="کالاهای مشابه" />;

  /** انتخاب دستی بر «هم‌دسته» مقدم است */
  const products = manualProductsOf(catalog.products, manualProducts, limit) ?? page.related.slice(0, limit);
  if (!products.length) return <></>;
  const category = page.product.categories[0];

  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;
  const custom = isHexColor(bgTone);
  const bgClass = custom ? "" : (bgMap[bgTone as "surface" | "white" | Tone] ?? bgMap.surface);
  // با تن، پس‌زمینه و رنگ متن با هم عوض می‌شوند تا عنوان روی زمینهٔ روشن خوانا بماند
  const surf = isTone(bgTone) ? toneSurface(bgTone) : null;

  return (
    <section
      dir="rtl"
      className={cn("my-4 p-4 md:p-6", radiusClass, surf ? [surf.bg, surf.base] : bgClass, fontClassFor(font))}
      style={{ ...customBg(bgTone, bgCustom), ...customRadius(radius, radiusCustom) }}
    >
      {showHeading ? (
        <SectionHeader
          title={textOr(heading, HEADING)}
          href={showAllLink && category ? `${basePath}/category/${category}` : undefined}
          accent={surf?.accent ?? (bgTone === "white" || custom ? "text-brand-on-light" : undefined)}
          font={font}
          weight={weight}
        />
      ) : null}
      {layout === "grid" ? (
        <div className={cn("grid gap-3", gridCols[columns] ?? gridCols[4])}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} className="ring-1 ring-black/5" variant={cardVariant} />
          ))}
        </div>
      ) : (
        <ScrollRow wrap={Boolean(puck?.isEditing)} columns={columns}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} className="ring-1 ring-black/5" variant={cardVariant} />
          ))}
        </ScrollRow>
      )}
    </section>
  );
};
