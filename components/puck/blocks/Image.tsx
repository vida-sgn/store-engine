/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { cn } from "@/lib/utils";
import { customBg, fontStyle, textOr, toneBgClass, type SectionFont } from "./shared";

export type ImageAlign = "start" | "center" | "end";
export type ImageWidth = 25 | 50 | 75 | 100;
export type ImageRadius = "none" | "sm" | "md" | "lg" | "full";
export type ImageFit = "cover" | "contain" | "fill";
export type ImageHeight = "auto" | 200 | 320 | 480;

export interface ImageProps {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** آدرس تصویر؛ پیش‌فرض همان عکس نمونهٔ امروز است */
  imageUrl?: string;
  /** متن جایگزین تصویر (alt) برای دسترس‌پذیری و سئو */
  alt?: string;
  /** زیرنویس تصویر */
  caption?: string;
  /** آدرس مقصد تصویر؛ خالی یعنی بدون لینک */
  link?: string;
  align?: ImageAlign;
  /** عرض تصویر به درصد */
  width?: ImageWidth;
  /** «دایره» تصویر را مربع و کامل گرد می‌کند */
  radius?: ImageRadius;
  objectFit?: ImageFit;
  /** ارتفاع ثابت؛ «خودکار» یعنی ارتفاع طبیعی عکس */
  height?: ImageHeight;
  showCaption?: boolean;
  /** رنگ پس‌زمینهٔ بلوک (پریست یا هگز سفارشی) */
  background?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const alignClass: Record<ImageAlign, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
};

const widthClass: Record<ImageWidth, string> = {
  25: "w-1/4",
  50: "w-1/2",
  75: "w-3/4",
  100: "w-full",
};

const radiusClass: Record<ImageRadius, string> = {
  none: "rounded-none",
  sm: "rounded",
  md: "rounded-lg",
  lg: "rounded-2xl",
  full: "rounded-full",
};

const fitClass: Record<ImageFit, string> = {
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
};

const heightClass: Record<Exclude<ImageHeight, "auto">, string> = {
  200: "h-[200px]",
  320: "h-[320px]",
  480: "h-[480px]",
};

/**
 * تصویر؛ معادل «Image» المنتور.
 * آدرس عکس، alt، زیرنویس و لینکش داده است و در بیلدر فقط ظاهرش (چینش، عرض، گردی، فیت، ارتفاع، زیرنویس) تنظیم می‌شود.
 */
export const Image = ({
  imageUrl,
  alt,
  caption,
  link,
  align = "center",
  width = 100,
  radius = "md",
  objectFit = "cover",
  height = "auto",
  showCaption = false,
  background = "none",
  font,
  weight,
}: ImageProps) => {
  const IMAGE_URL = textOr(imageUrl, "/demo/sabzineh/veg-hero.jpg");
  const CAPTION = textOr(caption, "توضیح تصویر");
  const LINK = textOr(link, "#");
  const ALT = textOr(alt, "تصویر");

  // «دایره» فقط با نسبت ۱:۱ معنا دارد، پس در این حالت ارتفاع ثابت نادیده گرفته می‌شود
  const isCircle = radius === "full";
  const frameSize = isCircle ? "aspect-square" : height === "auto" ? "" : heightClass[height];

  const picture = (
    <img src={IMAGE_URL} alt={ALT} className={cn("block h-full w-full", fitClass[objectFit])} />
  );

  return (
    <figure
      dir="rtl"
      className={cn("my-4 flex flex-col gap-2", alignClass[align], toneBgClass(background))}
      style={{ ...customBg(background), ...fontStyle(font, weight) }}
    >
      <div
        className={cn(
          // کادر حداقلی: اگر عکس لود نشود، جای خالی با alt و زمینه روشن دیده می‌شود
          "min-h-24 overflow-hidden bg-zinc-100",
          widthClass[width],
          radiusClass[radius],
          frameSize
        )}
      >
        {LINK ? (
          <a href={LINK} className="block h-full w-full">
            {picture}
          </a>
        ) : (
          picture
        )}
      </div>
      {showCaption ? <figcaption className="text-sm text-zinc-500">{CAPTION}</figcaption> : null}
    </figure>
  );
};
