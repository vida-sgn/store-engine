/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";

import { SectionHeader, customBg, customGap, customRadius, pxClassFor, textOr, toneBgClass, type SectionFont, type SectionWeight } from "./shared";

export interface CategoryStripProps {
  variant?: "circles" | "tiles";
  size?: "small" | "medium" | "large";
  gap?: "tight" | "normal" | "wide" | "custom" | number;
  /** فاصلهٔ سفارشی بین دسته‌ها (px)؛ سازگاری با صفحه‌های Round J */
  gapCustom?: number;
  showTitle?: boolean;
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  /** گردی سفارشی گوشه‌ها (px)؛ سازگاری با صفحه‌های Round J */
  radiusCustom?: number;
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  /** رنگ پس‌زمینهٔ بخش: پریست پالت یا کد هگز سفارشی */
  background?: string;
  /** فونت تیتر بخش؛ پیش‌فرض فونت نمایشی تم */
  font?: SectionFont;
  /** وزن تیتر بخش؛ پیش‌فرض `font-black` */
  weight?: SectionWeight;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

// TODO: عنوان واقعی این بخش بعداً از بک‌اند ادمین / page_builder API می‌آید؛
// این بلاک عمداً visual-only است و متن فعلاً داخل خودش نگه داشته می‌شود.
const HEADING = "دسته‌بندی کالاها";

/** اندازه فقط روی حالت دایره‌ای اثر دارد؛ کاشی‌ها همیشه عرض سلول شبکه را پر می‌کنند */
const sizeMap = {
  small: {
    item: "w-[64px] md:w-[80px]",
    circle: "size-[56px] md:size-[68px]",
    title: "text-[10px] leading-4 md:text-[11px]",
  },
  medium: {
    item: "w-[76px] md:w-[96px]",
    circle: "size-[68px] md:size-[84px]",
    title: "text-[11px] leading-4 md:text-xs",
  },
  large: {
    item: "w-[96px] md:w-[112px]",
    circle: "size-[84px] md:size-[100px]",
    title: "text-xs leading-5 md:text-sm",
  },
} as const;

const circleGapMap = {
  tight: "gap-2",
  normal: "gap-4",
  wide: "gap-6",
  custom: "",
} as const;

const tileGapMap = {
  tight: "gap-1",
  normal: "gap-2",
  wide: "gap-3",
  custom: "",
} as const;

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
  custom: "",
} as const;

export const CategoryStrip = ({
  variant = "circles",
  size = "medium",
  gap = "normal",
  gapCustom,
  showTitle = true,
  radius = "lg",
  radiusCustom,
  heading,
  background = "none",
  font = "display",
  weight = "black",
}: CategoryStripProps) => {
  const { basePath, catalog } = useStore();
  const { categories, categoryCover } = catalog;
  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;
  // رنگ/گردی سفارشی inline می‌نشیند تا کلاس‌های پریست را override کند
  const radiusStyle = customRadius(radius, radiusCustom);
  const gapStyle = customGap(gap, gapCustom);
  const TITLE = textOr(heading, HEADING);
  /** پس‌زمینهٔ سفارشی روی همان سطح بلاک می‌نشیند و کلاس bg-white را override می‌کند */
  const surface = customBg(background);

  if (variant === "tiles") {
    const tileGapClass = pxClassFor(tileGapMap, gap) || tileGapMap.normal;

    return (
      <section
        dir="rtl"
        className={cn("my-4 bg-white p-4 md:p-6", radiusClass, toneBgClass(background))}
        style={{ ...surface, ...radiusStyle }}
      >
        <SectionHeader title={TITLE} font={font} weight={weight} />
        <div
          className={cn("grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9", tileGapClass)}
          style={gapStyle}
        >
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`${basePath}/category/${category.slug}`}
              className={cn(
                "group flex flex-col items-center gap-2 bg-zinc-50 p-3 text-center transition hover:bg-brand/5",
                radiusClass
              )}
              style={radiusStyle}
            >
              <img
                src={categoryCover(category)}
                alt=""
                loading="lazy"
                className="aspect-square w-full object-contain mix-blend-multiply transition duration-300 group-hover:scale-105"
              />
              {showTitle ? (
                <span className="text-xs font-medium text-zinc-700 group-hover:text-brand">{category.title}</span>
              ) : null}
            </Link>
          ))}
        </div>
      </section>
    );
  }

  const sz = sizeMap[size] ?? sizeMap.medium;
  const circleGapClass = pxClassFor(circleGapMap, gap) || circleGapMap.normal;

  return (
    // حالت دایره‌ای هم یک سطح دارد تا «گوشه‌ها» رویش واقعاً دیده شود؛
    // justify-center جای justify-between را گرفته چون با justify-between فضای آزاد
    // بین آیتم‌ها پخش می‌شد و تنظیم «فاصله» هیچ اثری نداشت.
    <section
      dir="rtl"
      className={cn("my-4 bg-white p-4 ring-1 ring-zinc-100 md:p-6", radiusClass, toneBgClass(background))}
      style={{ ...surface, ...radiusStyle }}
    >
      {/* متن دسترس‌پذیری؛ عنوان بصری این حالت مخفی است */}
      <h2 className="sr-only">{TITLE}</h2>
      <ul
        className={cn(
          "flex justify-center overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          circleGapClass
        )}
        style={gapStyle}
      >
        {categories.map((category) => (
          <li key={category.slug} className="shrink-0">
            <Link
              href={`${basePath}/category/${category.slug}`}
              className={cn("group flex flex-col items-center gap-2 text-center", sz.item)}
            >
              <span
                className={cn(
                  "grid place-items-center overflow-hidden rounded-full bg-white ring-1 ring-zinc-200 transition group-hover:ring-2 group-hover:ring-brand",
                  sz.circle
                )}
              >
                <img
                  src={categoryCover(category)}
                  alt=""
                  loading="lazy"
                  className="size-[78%] object-contain mix-blend-multiply transition duration-300 group-hover:scale-110"
                />
              </span>
              {showTitle ? (
                <span className={cn("font-medium text-zinc-700 group-hover:text-brand", sz.title)}>
                  {category.title}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
