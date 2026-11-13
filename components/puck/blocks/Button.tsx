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
import { customBg, fontClassFor, textOr, toneBgClass } from "./shared";

export type ButtonVariant = "default" | "info" | "success" | "warning" | "danger";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";
export type ButtonAlign = "start" | "center" | "end" | "justified";
export type ButtonRadius = "none" | "sm" | "md" | "lg" | "full";
export type ButtonIcon =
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

export interface ButtonProps {
  /** متن دکمه؛ پیش‌فرض همان متن امروز است */
  text?: string;
  /** آدرس مقصد دکمه؛ نسبی یا مطلق */
  link?: string;
  /** نوع دکمه؛ هر نوع یک رنگ توپر و مستقل دارد */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** چینش؛ «تمام‌عرض» یعنی دکمه کل عرض بلوک را می‌گیرد */
  align?: ButtonAlign;
  radius?: ButtonRadius;
  /** آیکون قبل از متن رندر می‌شود */
  icon?: ButtonIcon;
  /** فونت متن دکمه */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** رنگ پس‌زمینهٔ بلوک (پریست یا هگز سفارشی) */
  background?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

/**
 * دکمه باید توپر باشد، نه کم‌رنگ؛ مثل آیکون، کلاس‌ها صریح و ثابت‌اند
 * (نام کلاس هرگز در زمان اجرا ساخته نمی‌شود تا Tailwind آن را تولید کند).
 */
const variantSolidBg: Record<ButtonVariant, string> = {
  default: "bg-zinc-900 text-white",
  info: "bg-sky-600 text-white",
  success: "bg-emerald-600 text-white",
  warning: "bg-amber-500 text-white",
  danger: "bg-rose-600 text-white",
};

const alignClass: Record<ButtonAlign, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  justified: "justify-center",
};

const sizeClass: Record<ButtonSize, string> = {
  xs: "px-2.5 py-1 text-xs",
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
  xl: "px-7 py-3.5 text-lg",
};

const iconSizeClass: Record<ButtonSize, string> = {
  xs: "size-3.5",
  sm: "size-4",
  md: "size-4",
  lg: "size-5",
  xl: "size-5",
};

const radiusClass: Record<ButtonRadius, string> = {
  none: "rounded-none",
  sm: "rounded",
  md: "rounded-lg",
  lg: "rounded-2xl",
  full: "rounded-full",
};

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
 * دکمه مستقل؛ معادل «Button» المنتور.
 * متن و آدرس مقصدش قابل ویرایش است و ظاهرش (نوع، اندازه، چینش، گردی، آیکون) از پنل می‌آید.
 */
export const Button = ({
  text,
  link,
  variant = "default",
  size = "md",
  align = "center",
  radius = "md",
  icon = "none",
  font = "sans",
  weight,
  background = "none",
}: ButtonProps) => {
  const TEXT = textOr(text, "شروع خرید");
  const LINK = textOr(link, "#products");

  const Icon = icon === "none" ? null : ICONS[icon];

  return (
    <section
      dir="rtl"
      className={cn("my-4 flex", alignClass[align], toneBgClass(background), fontClassFor(font, weight))}
      style={customBg(background)}
    >
      <a
        href={LINK}
        className={cn(
          "inline-flex items-center gap-2 font-bold transition hover:opacity-90",
          variantSolidBg[variant],
          sizeClass[size],
          radiusClass[radius],
          align === "justified" && "w-full justify-center"
        )}
      >
        {Icon ? <Icon className={cn("shrink-0", iconSizeClass[size])} aria-hidden /> : null}
        <span>{TEXT}</span>
      </a>
    </section>
  );
};
