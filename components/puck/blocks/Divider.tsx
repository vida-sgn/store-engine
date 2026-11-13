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
import { customBg, customInk, fontStyle, isTone, textOr, toneBgClass, tones, type SectionFont, type Tone } from "./shared";

export type DividerStyle = "solid" | "double" | "dotted" | "dashed";
export type DividerWeight = "thin" | "medium" | "thick";
export type DividerWidth = 25 | 50 | 75 | 100;
export type DividerAlign = "start" | "center" | "end";
export type DividerGap = "sm" | "md" | "lg";
export type DividerCenter = "none" | "text" | "icon";
export type DividerIcon =
  | "none"
  | "arrow-left"
  | "arrow-right"
  | "shopping-cart"
  | "phone"
  | "search"
  | "heart"
  | "star"
  | "check"
  | "download"
  | "external-link";

export interface DividerProps {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  style?: DividerStyle;
  /** ضخامت خط: نازک/متوسط/ضخیم = ۱/۲/۴ پیکسل */
  weight?: DividerWeight;
  /** طول خط به درصد */
  width?: DividerWidth;
  /** محل قرارگیری خط در سطر */
  align?: DividerAlign;
  /** رنگ خط؛ پریست پالت یا کد هگز سفارشی */
  tone?: Tone | string;
  /** فاصله بالا و پایین خط */
  gap?: DividerGap;
  /** عنصر وسط خط: بدون / متن / آیکون */
  center?: DividerCenter;
  /** فقط وقتی center روی icon است استفاده می‌شود */
  icon?: DividerIcon;
  /** متن وسط خط؛ پیش‌فرض همان متن امروز است */
  centerText?: string;
  /** رنگ پس‌زمینهٔ بلوک (پریست یا هگز سفارشی) */
  background?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const styleClass: Record<DividerStyle, string> = {
  solid: "border-solid",
  double: "border-double",
  dotted: "border-dotted",
  dashed: "border-dashed",
};

const weightClass: Record<DividerWeight, string> = {
  thin: "border-t",
  medium: "border-t-2",
  thick: "border-t-4",
};

/** «دوخطی» تا وقتی عرض ≥ ۳ پیکسل نباشد دو خط نمی‌کشد؛ پس برای double حداقل ۳ پیکسل می‌دهیم */
const doubleWeightClass: Record<DividerWeight, string> = {
  thin: "border-t-[3px]",
  medium: "border-t-[3px]",
  thick: "border-t-4",
};

const borderWidthClass = (style: DividerStyle, weight: DividerWeight) =>
  style === "double" ? doubleWeightClass[weight] : weightClass[weight];

const widthClass: Record<DividerWidth, string> = {
  25: "w-1/4",
  50: "w-1/2",
  75: "w-3/4",
  100: "w-full",
};

const alignClass: Record<DividerAlign, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

const gapClass: Record<DividerGap, string> = {
  sm: "my-2",
  md: "my-4",
  lg: "my-8",
};

/** از پالت مشترک فقط کلاس رنگ متن را برمی‌داریم؛ رنگ خط با border-current از همین رنگ می‌آید */
const toneText = (tone: unknown) =>
  isTone(tone)
    ? tones[tone]
        .split(" ")
        .filter((c) => c.startsWith("text-"))
        .join(" ")
    : "";

const ICONS = {
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  "shopping-cart": ShoppingCart,
  phone: Phone,
  search: Search,
  heart: Heart,
  star: Star,
  check: Check,
  download: Download,
  "external-link": ExternalLink,
} as const;

/**
 * جداکننده؛ معادل «Divider» المنتور.
 * متن وسط خط، رنگ و پس‌زمینه‌اش از پنل می‌آید؛ ظاهرش (استایل، ضخامت، طول، چینش، فاصله) هم همان‌جاست.
 */
export const Divider = ({
  style = "solid",
  weight = "thin",
  width = 100,
  align = "center",
  tone = "zinc",
  gap = "md",
  center = "none",
  icon = "none",
  centerText,
  background = "none",
  font,
}: DividerProps) => {
  const CENTER_TEXT = textOr(centerText, "پیشنهاد ویژه");

  /**
   * انتخاب آیکون به‌تنهایی هم باید اثر داشته باشد: تا پیش از این اگر `center` روی
   * «بدون عنصر» می‌ماند، انتخاب آیکون هیچ چیزی را عوض نمی‌کرد. حالا آیکون در دو
   * حالت وسط خط می‌آید: وقتی `center` روی «آیکون» است، یا وقتی `center` خالی است
   * ولی کاربر آیکونی انتخاب کرده. با `center = icon` و آیکون خالی، ستاره می‌آید
   * تا انتخاب «آیکون» هرگز بی‌اثر نماند.
   */
  const showIcon = center === "icon" || (center === "none" && icon !== "none");
  const showText = center === "text";
  const hasCenter = showIcon || showText;
  const CenterIcon = showIcon ? ICONS[icon === "none" ? "star" : icon] : null;

  const lineClass = cn(
    "flex-1 border-current",
    borderWidthClass(style, weight),
    styleClass[style],
    toneText(tone)
  );

  return (
    <section
      dir="rtl"
      className={cn("flex", gapClass[gap], alignClass[align], toneBgClass(background))}
      style={{ ...customBg(background), ...customInk(tone), ...fontStyle(font) }}
    >
      <div className={cn("flex items-center", widthClass[width], hasCenter && "gap-3")}>
        <div className={lineClass} />
        {hasCenter ? (
          <>
            <span className={cn("shrink-0 text-sm font-bold", toneText(tone))}>
              {CenterIcon ? <CenterIcon className="size-5" aria-hidden /> : CENTER_TEXT}
            </span>
            <div className={lineClass} />
          </>
        ) : null}
      </div>
    </section>
  );
};
