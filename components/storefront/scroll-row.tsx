"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ردیف افقی قابل اسکرول با snap؛ روی موبایل با انگشت و روی دسکتاپ با دکمه‌ها.
 * در RTL جهت اسکرول منفی است، برای همین «بعدی» به سمت چپ حرکت می‌کند.
 *
 * داخل بوم ادیتور Puck اسکرول افقی در دسترس نیست (اسکرول‌بار مخفی است و دکمه‌ها
 * فقط با هاور ظاهر می‌شوند)، پس اگر بلاک بیش از عرض بوم محصول داشته باشد بقیه
 * بیرون از کادر می‌مانند. بلاک‌ها با `wrap` (از `puck.isEditing`) این حالت را
 * روشن می‌کنند: ردیف به‌جای اسکرول می‌شکند و همهٔ کارت‌ها دیده می‌شوند؛ رندر
 * فروشگاه دقیقاً همان اسکرول قبلی می‌ماند.
 */
export function ScrollRow({
  children,
  className,
  itemClassName = "w-[168px] sm:w-[196px]",
  wrap = false,
}: {
  children: React.ReactNode[];
  className?: string;
  itemClassName?: string;
  /** داخل ادیتور: به‌جای اسکرول، کارت‌ها در چند سطر دیده شوند */
  wrap?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className={cn("group/row relative", className)}>
      <div
        ref={ref}
        className={cn(
          "flex gap-2",
          wrap
            ? "flex-wrap"
            : "snap-x snap-mandatory overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        {children.map((child, index) => (
          <div key={index} className={cn("shrink-0", !wrap && "snap-start", itemClassName)}>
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
