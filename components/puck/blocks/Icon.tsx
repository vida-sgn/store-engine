"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  Heart,
  Phone,
  Search,
  ShoppingCart,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { customBg, customInk, isHexColor, isTone, textOr, toneBgClass, tones, type Tone } from "./shared";

export type IconName =
  | "star"
  | "heart"
  | "check"
  | "phone"
  | "shopping-cart"
  | "search"
  | "arrow-left"
  | "arrow-right"
  | "download"
  | "external-link";

export type IconView = "default" | "stacked" | "framed";
export type IconShape = "circle" | "square";
export type IconAlign = "start" | "center" | "end";
export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";
export type IconRotate = 0 | 45 | 90 | 180;

export interface IconProps {
  /** آیکون نمایش‌داده‌شده */
  icon?: IconName;
  /** پیش‌فرض (بدون کادر) / پشته‌شده (کادر توپر) / قاب‌دار (خط دور) */
  view?: IconView;
  /** فقط وقتی view پشته‌شده یا قاب‌دار است معنی دارد */
  shape?: IconShape;
  align?: IconAlign;
  /** رنگ: پریست پالت یا کد هگز سفارشی */
  tone?: Tone | string;
  size?: IconSize;
  rotate?: IconRotate;
  /** آدرس مقصد آیکون؛ خالی یعنی بدون لینک */
  link?: string;
  /** رنگ پس‌زمینهٔ بلوک (پریست یا هگز سفارشی) */
  background?: string;
}

const alignClass: Record<IconAlign, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

const shapeClass: Record<IconShape, string> = {
  circle: "rounded-full",
  square: "rounded-lg",
};

const iconSizeClass: Record<IconSize, string> = {
  xs: "size-4",
  sm: "size-5",
  md: "size-6",
  lg: "size-8",
  xl: "size-12",
};

const boxClass: Record<IconSize, string> = {
  xs: "p-1.5",
  sm: "p-2",
  md: "p-2.5",
  lg: "p-3",
  xl: "p-4",
};

/** چرخش فقط با کلاس‌های literal؛ ۰ یعنی بدون چرخش */
const rotateClass: Record<IconRotate, string> = {
  0: "",
  45: "rotate-45",
  90: "rotate-90",
  180: "rotate-180",
};

/** از پالت مشترک فقط کلاس رنگ متن را برمی‌داریم؛ هگز سفارشی استایل درون‌خطی می‌گیرد */
const toneText = (tone: unknown) =>
  isTone(tone)
    ? tones[tone]
        .split(" ")
        .filter((c) => c.startsWith("text-"))
        .join(" ")
    : "";

/**
 * پس‌زمینهٔ «کادر توپر» همان رنگ متنِ tone است (text-rose-950 → bg-rose-950).
 * literal نوشته می‌شود تا Tailwind تولیدش کند؛ ساختن نام کلاس در زمان اجرا کار نمی‌کند.
 */
const toneSolidBg: Record<Tone, string> = {
  rose: "bg-rose-950",
  sky: "bg-sky-950",
  amber: "bg-amber-950",
  emerald: "bg-emerald-950",
  violet: "bg-violet-950",
  zinc: "bg-zinc-900",
};

const ICONS = {
  star: Star,
  heart: Heart,
  check: Check,
  phone: Phone,
  "shopping-cart": ShoppingCart,
  search: Search,
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  download: Download,
  "external-link": ExternalLink,
} as const;

/** استایل کادر بسته به حالت نمایش؛ shape و padding فقط در حالت‌های کادردار اعمال می‌شوند */
const boxStyle = (view: IconView, shape: IconShape, tone: unknown, size: IconSize) => {
  if (view === "stacked") {
    // رنگ سفارشی (هگز) کلاس bg ندارد؛ پس‌زمینه‌اش با استایل درون‌خطی می‌آید
    return cn("text-white", isTone(tone) ? toneSolidBg[tone] : "", shapeClass[shape], boxClass[size]);
  }
  if (view === "framed") {
    return cn("border-2 border-current", toneText(tone), shapeClass[shape], boxClass[size]);
  }
  return toneText(tone);
};

/**
 * آیکون مستقل؛ معادل «Icon» المنتور.
 * آیکون، لینک، رنگ و پس‌زمینه‌اش از پنل می‌آید و ظاهرش (حالت نمایش، شکل، چینش، اندازه، چرخش) تنظیم می‌شود.
 */
export const Icon = ({
  icon = "star",
  view = "default",
  shape = "circle",
  align = "center",
  tone = "zinc",
  size = "md",
  rotate = 0,
  link,
  background = "none",
}: IconProps) => {
  const LINK = textOr(link, "#");

  const Glyph = ICONS[icon];

  return (
    <section
      dir="rtl"
      className={cn("my-4 flex", alignClass[align], toneBgClass(background))}
      style={customBg(background)}
    >
      <a
        href={LINK}
        className={cn(
          "inline-flex items-center justify-center transition hover:opacity-90",
          boxStyle(view, shape, tone, size)
        )}
        style={
          view === "stacked" && isHexColor(tone)
            ? { backgroundColor: tone, color: "#ffffff" }
            : customInk(tone)
        }
      >
        <Glyph className={cn("shrink-0", iconSizeClass[size], rotateClass[rotate])} aria-hidden />
      </a>
    </section>
  );
};
