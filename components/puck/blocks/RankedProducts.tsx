/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { SectionHeader, customBg, fontClassFor, isHexColor, isTone, manualProductsOf, pxClassFor, textOr, toneSurface, type SectionFont, type SectionWeight, type Tone } from "./shared";

export interface RankedProductsProps {
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  limit?: number;
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  /** رنگ زمینه: سفید، پریست پالت یا کد هگز سفارشی */
  bgTone?: "white" | Tone | string;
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
const HEADING = "پرفروش‌ترین کالاها";

const ROWS = 3;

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

export const RankedProducts = ({
  heading,
  manualProducts,
  limit = 12,
  radius = "lg",
  bgTone = "white",
  showHeading = true,
  showAllLink = true,
  font = "display",
  weight = "black",
}: RankedProductsProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  const products = manualProductsOf(catalog.products, manualProducts, limit) ?? getProducts("bestsellers", limit);
  if (!products.length) return <></>;

  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;
  const custom = isHexColor(bgTone);
  const bgClass = custom ? "" : (bgMap[bgTone as "white" | Tone] ?? bgMap.white);
  // با تن، پس‌زمینه و رنگ متن با هم عوض می‌شوند تا عنوان روی زمینهٔ روشن خوانا بماند
  const surf = isTone(bgTone) ? toneSurface(bgTone) : null;

  // ستون‌های سه‌تایی؛ روی موبایل افقی اسکرول می‌شوند و روی دسکتاپ کنار هم می‌نشینند
  const columns = Array.from({ length: Math.ceil(products.length / ROWS) }, (_, i) =>
    products.slice(i * ROWS, i * ROWS + ROWS)
  );

  return (
    <section
      dir="rtl"
      className={cn("my-6 p-4 md:p-6", radiusClass, surf ? [surf.bg, surf.base] : bgClass, fontClassFor(font))}
      style={customBg(bgTone)}
    >
      {showHeading ? (
        <SectionHeader
          title={textOr(heading, HEADING)}
          href={showAllLink ? `${basePath}/category/all?sort=bestsellers` : undefined}
          accent={surf?.accent ?? (bgTone === "white" || custom ? "text-brand-on-light" : undefined)}
          font={font}
          weight={weight}
        />
      ) : null}
      <div className="flex snap-x gap-4 overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
        {columns.map((column, c) => (
          <ol key={c} className="flex w-[78%] shrink-0 snap-start flex-col divide-y divide-zinc-100 sm:w-[46%] lg:w-auto">
            {column.map((product, r) => (
              <li key={product.id}>
                <Link
                  href={`${basePath}/product/${product.id}`}
                  className="group flex items-center gap-3 py-3"
                >
                  <img
                    src={product.image}
                    alt=""
                    loading="lazy"
                    className="size-16 shrink-0 rounded-xl bg-zinc-50 object-contain p-1 mix-blend-multiply"
                  />
                  <span className={cn("w-6 shrink-0 text-center text-2xl font-black", surf ? surf.accent : "text-brand-on-light")}>
                    {formatNumber(c * ROWS + r + 1)}
                  </span>
                  <span className="line-clamp-2 text-[13px] leading-6 text-zinc-700 group-hover:text-brand">
                    {product.title}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        ))}
      </div>
    </section>
  );
};
