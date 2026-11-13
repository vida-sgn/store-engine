"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ستون‌های شبکهٔ بوم ادیتور؛ کلاس‌ها لیترال‌اند تا Tailwind واقعاً تولیدشان کند.
 *
 * عمداً بدون پیشوند ریسپانسیو (`lg:`) هستند: بوم اندازهٔ دسکتاپ را نشان می‌دهد و
 * اگر `lg:` بگذاریم، در بوم باریک‌تر از ۱۰۲۴px هر سه گزینه «۲ ستونه» می‌شوند و
 * تغییر «تعداد ستون‌ها» هیچ اثر دیداری ندارد. با کلاس دقیق، ۲/۳/۴ همیشه همان
 * تعداد ستون را می‌دهد.
 */
const gridCols = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
} as const;

/**
 * عرض هر کارت در حالت اسکرول زنده، بر اساس «تعداد ستون‌ها».
 * `!important` لازم است تا بر `w-[168px] sm:w-[196px]` پیش‌فرض کارت غلبه کند.
 * فاصلهٔ ردیف `gap-2` (۸px) است، پس از هر عرض ۸px کم می‌شود.
 */
const liveWidth = {
  2: "lg:[&>*]:!w-[calc(50%_-_6px)]",
  3: "lg:[&>*]:!w-[calc(33.333%_-_8px)]",
  4: "lg:[&>*]:!w-[calc(25%_-_9px)]",
} as const;

/**
 * ردیف افقی قابل اسکرول با snap؛ روی موبایل با انگشت و روی دسکتاپ با دکمه‌ها.
 * در RTL جهت اسکرول منفی است، برای همین «بعدی» به سمت چپ حرکت می‌کند.
 *
 * داخل بوم ادیتور Puck اسکرول افقی در دسترس نیست (اسکرول‌بار مخفی است و دکمه‌ها
 * فقط با هاور ظاهر می‌شوند)، پس اگر بلاک بیش از عرض بوم محصول داشته باشد بقیه
 * بیرون از کادر می‌مانند. بلاک‌ها با `wrap` (از `puck.isEditing`) این حالت را
 * روشن می‌کنند: ردیف به‌جای اسکرول می‌شکند و همهٔ کارت‌ها دیده می‌شوند؛ رندر
 * فروشگاه دقیقاً همان اسکرول قبلی می‌ماند.
 *
 * از Round N `columns` هم می‌آید: «تعداد ستون‌ها» قبلاً فقط در حالت «شبکه‌ای»
 * اثر داشت و در حالت «اسکرولی» هیچ کاری نمی‌کرد. حالا در بوم، کارت‌ها در همان
 * تعداد ستون چیده می‌شوند و در فروشگاه، عرض هر کارت طوری ست می‌شود که دقیقاً
 * ۲، ۳ یا ۴ کارت در دید باشد.
 */
export function ScrollRow({
  children,
  className,
  itemClassName = "w-[168px] sm:w-[196px]",
  wrap = false,
  columns,
}: {
  children: React.ReactNode[];
  className?: string;
  itemClassName?: string;
  /** داخل ادیتور: به‌جای اسکرول، کارت‌ها در چند سطر دیده شوند */
  wrap?: boolean;
  /** تعداد کارت در هر ردیف/نما؛ خالی یعنی رفتار قبلی (عرض ثابت کارت) */
  columns?: 2 | 3 | 4;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  /** بوم + تعداد ستون: شبکهٔ واقعی با همان تعداد ستون */
  const asGrid = wrap && columns !== undefined;
  /** فروشگاه + تعداد ستون: عرض کارت‌ها طوری که N کارت در دید باشد */
  const sized = !wrap && columns !== undefined;
  const gridClass = columns === undefined ? "" : gridCols[columns];
  const widthClass = columns === undefined ? "" : liveWidth[columns];

  return (
    <div className={cn("group/row relative", className)}>
      <div
        ref={ref}
        className={cn(
          "gap-2",
          asGrid
            ? cn("grid", gridClass)
            : wrap
              ? "flex flex-wrap"
              : "flex snap-x snap-mandatory overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          sized && widthClass
        )}
      >
        {children.map((child, index) => (
          <div
            key={index}
            className={cn(
              asGrid ? "min-w-0" : "shrink-0",
              !asGrid && !wrap && "snap-start",
              !asGrid && itemClassName
            )}
          >
            {child}
          </div>
        ))}
      </div>
      {wrap ? null : (
        <>
          <button
            type="button"
            aria-label="قبلی"
            onClick={() => scroll(1)}
            className="absolute top-1/2 -right-3 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-md transition hover:text-brand md:group-hover/row:grid"
          >
            <ChevronRight className="size-5" />
          </button>
          <button
            type="button"
            aria-label="بعدی"
            onClick={() => scroll(-1)}
            className="absolute top-1/2 -left-3 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-md transition hover:text-brand md:group-hover/row:grid"
          >
            <ChevronLeft className="size-5" />
          </button>
        </>
      )}
    </div>
  );
}
