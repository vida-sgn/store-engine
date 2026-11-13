/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { customBg, customGap, fontClassFor, pxClassFor, sectionWeightClass, textOr, toneSurface, type SectionFont, type SectionWeight, type Tone } from "./shared";

export interface ImageTilesProps {
  /** portrait: عکس عمودی (پوشاک)، square: کارت گرد (سوپرمارکت/گجت)، circle: دایره (آرایشی) */
  shape?: "portrait" | "square" | "circle";
  columns?: 4 | 6 | 8;
  gap?: "tight" | "normal" | "wide" | "custom" | number;
  /** فاصلهٔ سفارشی بین کاشی‌ها (px)؛ فقط وقتی `gap` روی `custom` است */
  gapCustom?: number;
  showHeading?: boolean;
  showLabel?: boolean;
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** فونت تیتر بخش؛ پیش‌فرض فونت نمایشی تم */
  font?: SectionFont;
  /** وزن تیتر بخش؛ پیش‌فرض `font-bold` (همان تیتر قبلی) */
  weight?: SectionWeight;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

// TODO: عنوان واقعی این بخش بعداً از بک‌اند ادمین می‌آید؛
// این بلاک عمداً visual-only است و متن فعلاً داخل خودش نگه داشته می‌شود.
const HEADING = "خرید بر اساس دسته";

const cols = { 4: "md:grid-cols-4", 6: "md:grid-cols-6", 8: "md:grid-cols-8" };

const gapMap = {
  tight: "gap-2 md:gap-3",
  normal: "gap-3 md:gap-4",
  wide: "gap-4 md:gap-6",
  custom: "",
} as const;

/** کاشی‌های تصویری دسته‌ها؛ داده همیشه از کاتالوگ فروشگاه می‌آید، نه از صفحه‌ساز */
export const ImageTiles = ({
  shape = "portrait",
  columns = 4,
  gap = "normal",
  gapCustom,
  showHeading = true,
  showLabel = true,
  heading,
  background = "none",
  bgCustom,
  font = "display",
  weight = "bold",
}: ImageTilesProps) => {
  const { basePath, catalog } = useStore();
  const tiles = catalog.categories.map((c) => ({
    image: catalog.categoryCover(c),
    label: c.title,
    href: `${basePath}/category/${c.slug}`,
  }));
  const gapClass = pxClassFor(gapMap, gap) || gapMap.normal;
  // در حالت سفارشی، پالت و رنگ متنش کنار می‌رود و رنگ inline جایش می‌نشیند
  const surf = toneSurface(background);
  // رنگ سفارشی به‌صورت inline می‌نشیند تا کلاس‌های پریست را override کند
  const customStyle = customBg(background, bgCustom);

  return (
    <section dir="rtl" className={cn("my-10 flex flex-col gap-6", surf && [surf.bg, surf.base])} style={customStyle}>
      {showHeading ? (
        <h2
          className={cn(
            "text-center text-xl tracking-tight text-balance sm:text-2xl",
            fontClassFor(font),
            sectionWeightClass[weight]
          )}
        >
          {textOr(heading, HEADING)}
        </h2>
      ) : null}
      <div
        className={cn(
          "grid",
          gapClass,
          shape === "portrait" ? "grid-cols-2" : "grid-cols-3",
          cols[columns] ?? cols[4]
        )}
        style={customGap(gap, gapCustom)}
      >
        {tiles.map((t, i) => (
          <Link key={i} href={t.href} className="group flex flex-col items-center gap-3 text-center">
            <span
              className={cn(
                "block w-full overflow-hidden transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_28px_rgb(0_0_0/0.10)]",
                shape === "portrait" && "aspect-[3/4]",
                shape === "square" && "aspect-square rounded-2xl",
                shape === "circle" && "aspect-square rounded-full ring-4 ring-black/5"
              )}
            >
              {t.image ? (
                <img src={t.image} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <span className="block size-full bg-zinc-200" />
              )}
            </span>
            {showLabel ? (
              <span className="line-clamp-2 text-sm leading-6 font-semibold text-balance transition-colors duration-200 group-hover:text-brand md:text-[15px]">
                {t.label}
              </span>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  );
};
