"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Zap } from "lucide-react";
import { ProductCard } from "@/components/storefront/product-card";
import { ScrollRow } from "@/components/storefront/scroll-row";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export interface FlashDealsProps {
  limit?: number;
  radius?: "md" | "lg";
  showCountdown?: boolean;
}

// TODO: عنوان و زیرعنوان واقعی این بخش بعداً از بک‌اند ادمین / page_builder API می‌آید،
// نه از فیلدهای داده در صفحه‌ساز؛ این بلاک عمداً visual-only است.
const HEADING = "پیشنهاد لحظه‌ای";
const SUBTITLE = "تخفیف‌های امروز را از دست ندهید";

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
} as const;

/** شمارش معکوس تا پایان امروز؛ تا قبل از mount خط‌تیره نشان می‌دهد تا با رندر سرور ناهمخوان نشود */
function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(24, 0, 0, 0);
      setRemaining(Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000)));
    };
    const id = setInterval(tick, 1000);
    const first = setTimeout(tick, 0);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, []);

  const parts =
    remaining === null
      ? ["--", "--", "--"]
      : [Math.floor(remaining / 3600), Math.floor((remaining % 3600) / 60), remaining % 60].map((n) =>
          formatNumber(n).padStart(2, "۰")
        );

  return (
    <div dir="ltr" className="flex items-center gap-1" aria-label="زمان باقی‌مانده">
      {parts.map((part, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 ? <span className="font-bold text-white/70">:</span> : null}
          <span className="grid h-8 min-w-8 place-items-center rounded-lg bg-white px-1 text-sm font-bold text-brand tabular-nums">
            {part}
          </span>
        </span>
      ))}
    </div>
  );
}

export const FlashDeals = ({ limit = 10, radius = "lg", showCountdown = true }: FlashDealsProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  const products = getProducts("discounted", limit);
  if (!products.length) return <></>;

  const allHref = `${basePath}/category/all?sort=discount`;
  const radiusClass = radiusMap[radius] ?? radiusMap.lg;

  return (
    <section
      id="deals"
      dir="rtl"
      className={cn("my-6 scroll-mt-32 overflow-hidden bg-brand p-3 md:p-4", radiusClass)}
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-stretch">
        <div className="flex shrink-0 items-center justify-between gap-3 px-2 text-white md:w-44 md:flex-col md:justify-center md:text-center">
          <div className="flex items-center gap-2 md:flex-col">
            <span className="grid size-10 place-items-center rounded-2xl bg-white/15 md:size-14">
              <Zap className="size-6 fill-amber-300 text-amber-300 md:size-8" />
            </span>
            <div>
              <h2 className="text-lg leading-tight font-black md:text-2xl">{HEADING}</h2>
              <p className="text-[11px] text-white/80 md:mt-1 md:text-xs">{SUBTITLE}</p>
            </div>
          </div>
          {showCountdown ? <Countdown /> : null}
          <Link href={allHref} className="hidden items-center gap-0.5 text-sm font-medium text-white/90 hover:text-white md:flex">
            مشاهده همه <ChevronLeft className="size-4" />
          </Link>
        </div>
        <ScrollRow className="min-w-0 flex-1">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ScrollRow>
      </div>
    </section>
  );
};
