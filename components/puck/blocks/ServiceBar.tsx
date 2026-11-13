"use client";

import { BadgeCheck, CreditCard, Gift, Headset, RotateCcw, ShieldCheck, Truck, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { customBg, fontClassFor, isHexColor, isTone, pxClassFor, toneSurface, type Tone } from "./shared";

export const serviceIcons = {
  truck: Truck,
  badge: BadgeCheck,
  card: CreditCard,
  return: RotateCcw,
  support: Headset,
  shield: ShieldCheck,
  wallet: Wallet,
  gift: Gift,
} as const;

export const serviceIconOptions: { label: string; value: keyof typeof serviceIcons }[] = [
  { label: "ارسال", value: "truck" },
  { label: "اصالت", value: "badge" },
  { label: "اقساط", value: "card" },
  { label: "بازگشت کالا", value: "return" },
  { label: "پشتیبانی", value: "support" },
  { label: "گارانتی", value: "shield" },
  { label: "کیف پول", value: "wallet" },
  { label: "هدیه", value: "gift" },
];

export interface ServiceItem {
  icon: keyof typeof serviceIcons;
  title: string;
}

export interface ServiceBarProps {
  iconSize?: "small" | "medium" | "large";
  gap?: "tight" | "normal" | "wide";
  /** رنگ زمینه: سفید، پریست پالت یا کد هگز سفارشی */
  bgTone?: "white" | Tone | string;
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  showTitle?: boolean;
  /** فونت عنوان تعهدها */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** تعهدها؛ خالی یعنی همان پنج تعهد پیش‌فرض امروز */
  items?: ServiceItem[];
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

// TODO: تعهدهای واقعی فروشگاه بعداً از بک‌اند ادمین می‌آید؛
// این بلاک عمداً visual-only است و متن‌ها فعلاً داخل خودش نگه داشته می‌شوند.
const ITEMS: ServiceItem[] = [
  { icon: "truck", title: "ارسال سریع برای فردا" },
  { icon: "card", title: "خرید اقساطی با اسنپ‌پی" },
  { icon: "return", title: "۷ روز ضمانت بازگشت کالا" },
  { icon: "badge", title: "ضمانت اصل بودن کالا" },
  { icon: "support", title: "پشتیبانی سریع" },
];

const iconSizeMap = {
  small: { box: "size-9", icon: "size-4", title: "text-[10px] leading-5 md:text-[11px]" },
  medium: { box: "size-11", icon: "size-5", title: "text-[11px] leading-5 md:text-xs" },
  large: { box: "size-14", icon: "size-6", title: "text-xs leading-5 md:text-sm" },
} as const;

const gapMap = {
  tight: "gap-1",
  normal: "gap-2",
  wide: "gap-4",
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

/** نوار تعهدهای فروشگاه؛ هم زیر بخش خرید صفحه محصول و هم در صفحه اصلی کاربرد دارد */
export const ServiceBar = ({
  iconSize = "medium",
  gap = "normal",
  bgTone = "white",
  radius = "lg",
  showTitle = true,
  font = "sans",
  weight,
  items,
}: ServiceBarProps) => {
  const list = items?.length ? items : ITEMS;
  if (!list.length) return <></>;

  const sz = iconSizeMap[iconSize] ?? iconSizeMap.medium;
  const gapClass = gapMap[gap] ?? gapMap.normal;
  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;
  const custom = isHexColor(bgTone);
  const bgClass = custom ? "" : (bgMap[bgTone as "white" | Tone] ?? bgMap.white);
  // با تن، پس‌زمینه و رنگ متن با هم عوض می‌شوند تا عنوان روی زمینهٔ روشن خوانا بماند
  const surf = isTone(bgTone) ? toneSurface(bgTone) : null;

  return (
    <section
      dir="rtl"
      className={cn("my-4 px-4 py-5", radiusClass, surf ? [surf.bg, surf.base] : bgClass, fontClassFor(font, weight))}
      style={customBg(bgTone)}
    >
      <ul
        className={cn(
          "flex snap-x overflow-x-auto [scrollbar-width:none] md:justify-around [&::-webkit-scrollbar]:hidden",
          gapClass
        )}
      >
        {list.map((item, i) => {
          const Icon = serviceIcons[item.icon] ?? BadgeCheck;
          return (
            <li key={i} className="flex w-24 shrink-0 snap-start flex-col items-center gap-2 text-center md:w-auto md:flex-row md:text-start">
              <span className={cn("grid place-items-center rounded-2xl bg-brand/10 text-brand-text", sz.box)}>
                <Icon className={sz.icon} />
              </span>
              {showTitle ? (
                <span className={cn("font-medium", surf ? "" : "text-zinc-600", sz.title)}>{item.title}</span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
