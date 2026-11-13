"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Zap } from "lucide-react";
import { ProductCard } from "@/components/storefront/product-card";
import { ScrollRow } from "@/components/storefront/scroll-row";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { customBg, fontClassFor, isHexColor, manualProductsOf, pxClassFor, textOr, type Tone } from "./shared";
import type { PuckEditProps } from "./product/shared";

export interface FlashDealsProps {
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  /** زیرعنوان بخش */
  subtitle?: string;
  limit?: number;
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  showCountdown?: boolean;
  /** رنگ زمینه: رنگ برند، پریست پالت یا کد هگز سفارشی */
  bgTone?: "brand" | Tone | string;
  showSubtitle?: boolean;
  showAllLink?: boolean;
  /** فونت عنوان بخش */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** کالاهای انتخاب‌دستی (شناسه‌ها)؛ خالی یعنی همان منبع گروه محصول */
  manualProducts?: string[];
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

// TODO: عنوان و زیرعنوان واقعی این بخش بعداً از بک‌اند ادمین / page_builder API می‌آید،
// نه از فیلدهای داده در صفحه‌ساز؛ این بلاک عمداً visual-only است.
const HEADING = "پیشنهاد لحظه‌ای";
const SUBTITLE = "تخفیف‌های امروز را از دست ندهید";

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
} as const;

/**
 * نسخه‌های تیره‌ی تن‌ها تا متن سفید این بلاک روی هر رنگ خوانا بماند؛
 * تن‌های روشن shared عمداً اینجا استفاده نمی‌شوند. سایه‌ها ۷۰۰ هستند تا
 * سفید روی همه‌شان ≥ ۴٫۵ بدهد (روی ۶۰۰ کهربایی/سبز/آبی به ۴٫۵ نمی‌رسید).
 */
const bgMap: Record<"brand" | Tone, string> = {
  brand: "bg-brand",
  rose: "bg-rose-700",
  sky: "bg-sky-700",
  amber: "bg-amber-700",
  emerald: "bg-emerald-700",
  violet: "bg-violet-700",
  zinc: "bg-zinc-800",
};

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
          {i > 0 ? <span className="font-bold opacity-90">:</span> : null}
          <span className="grid h-8 min-w-8 place-items-center rounded-lg bg-white px-1 text-sm font-bold text-brand tabular-nums">
            {part}
          </span>
        </span>
      ))}
    </div>
  );
}

export const FlashDeals = ({
  heading,
  subtitle,
  limit = 10,
  radius = "lg",
  showCountdown = true,
  bgTone = "brand",
  showSubtitle = true,
  showAllLink = true,
  font = "sans",
  weight,
  manualProducts,
  puck,
}: FlashDealsProps & PuckEditProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  const products = manualProductsOf(catalog.products, manualProducts, limit) ?? getProducts("discounted", limit);
  if (!products.length) return <></>;

  const allHref = `${basePath}/category/all?sort=discount`;
  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;
  const custom = isHexColor(bgTone);
  const bgClass = custom ? "" : (bgMap[bgTone as "brand" | Tone] ?? bgMap.brand);
  // روی برند، رنگ متن از کنتراست برند می‌آید؛ روی تن‌های تیره سفید می‌ماند
  // و روی رنگ سفارشی از روشنایی همان رنگ.
  const onBg = custom ? "" : bgTone === "brand" ? "text-on-brand" : "text-white";

  return (
    <section
      id="deals"
      dir="rtl"
      className={cn("my-6 scroll-mt-32 overflow-hidden p-3 md:p-4", radiusClass, bgClass, fontClassFor(font, weight))}
      style={customBg(bgTone)}
    >
      <div className={cn("flex flex-col gap-3 md:flex-row md:items-stretch", onBg)}>
        <div className="flex shrink-0 items-center justify-between gap-3 px-2 md:w-44 md:flex-col md:justify-center md:text-center">
          <div className="flex items-center gap-2 md:flex-col">
            <span className="grid size-10 place-items-center rounded-2xl bg-white/15 md:size-14">
              <Zap className="size-6 fill-amber-300 text-amber-300 md:size-8" />
            </span>
            <div>
              <h2 className="text-lg leading-tight font-black md:text-2xl">{textOr(heading, HEADING)}</h2>
              {showSubtitle ? <p className="text-[11px] opacity-90 md:mt-1 md:text-xs">{textOr(subtitle, SUBTITLE)}</p> : null}
            </div>
          </div>
          {showCountdown ? <Countdown /> : null}
          {showAllLink ? (
            <Link href={allHref} className="hidden items-center gap-0.5 text-sm font-medium hover:opacity-90 md:flex">
              مشاهده همه <ChevronLeft className="size-4" />
            </Link>
          ) : null}
        </div>
        {/* کارت‌ها روی سطح صفحه می‌نشینند؛ کارت هر تم برای همان زمینه طراحی شده است */}
        <ScrollRow wrap={Boolean(puck?.isEditing)} className="min-w-0 flex-1 rounded-2xl bg-page p-2">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ScrollRow>
      </div>
    </section>
  );
};
