"use client";

import { cn } from "@/lib/utils";
import { customBg, customInk, fontClassFor, isTone, textOr, toneBgClass, tones, type Tone } from "./shared";

export type HeadingSize = "small" | "medium" | "large" | "xl" | "xxl";
export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "span" | "p";
export type HeadingFont = "sans" | "display";
export type HeadingWeight = "medium" | "bold" | "black";

export interface HeadingProps {
  /** متن تیتر؛ پیش‌فرض همان متن امروز است */
  title?: string;
  /** آدرس مقصد تیتر؛ خالی یعنی تیتر بدون لینک */
  link?: string;
  /** راست / وسط / چپ */
  align?: "start" | "center" | "end";
  size?: HeadingSize;
  /** تگ HTML تیتر؛ برای سئو H1..H6 و برای تیترهای غیرساختاری div/span/p */
  tag?: HeadingTag;
  /** رنگ متن: پریست پالت یا کد هگز سفارشی */
  tone?: Tone | string;
  /** فونت متن یا فونت تیتر تم */
  font?: HeadingFont;
  /** وزن فونت */
  weight?: HeadingWeight;
  /** رنگ پس‌زمینهٔ بخش: پریست پالت یا کد هگز سفارشی */
  background?: string;
}

const alignClass: Record<NonNullable<HeadingProps["align"]>, string> = {
  start: "text-right",
  center: "text-center",
  end: "text-left",
};

const sizeClass: Record<HeadingSize, string> = {
  small: "text-lg",
  medium: "text-2xl",
  large: "text-3xl",
  xl: "text-4xl",
  xxl: "text-5xl",
};

const weightClass: Record<HeadingWeight, string> = {
  medium: "font-semibold",
  bold: "font-bold",
  black: "font-black",
};

/**
 * از پالت مشترک فقط کلاس رنگ متن را برمی‌داریم؛ هر tone همیشه «bg-… text-…» است.
 *
 * تنِ «خاکستری» رنگ خنثی و پیش‌فرض است، پس رنگش را از والد می‌گیرد (`text-inherit`):
 * روی زمینهٔ روشن همان مشکی می‌شود، و روی تم تیره یا داخل کانتینر رنگی، رنگ خوانای
 * همان سطح. رنگ ثابت zinc-900 روی تم تیره متن را ناخوانا می‌کرد (۱٫۰۸ روی #0b0f17).
 */
const toneText = (tone: unknown) =>
  isTone(tone) && tone !== "zinc"
    ? tones[tone]
        .split(" ")
        .filter((c) => c.startsWith("text-"))
        .join(" ")
    : "text-inherit";

/**
 * تیتر/سربرگ مستقل؛ معادل «Heading» المنتور.
 * متن، لینک، رنگ و پس‌زمینه‌اش از پنل بیلدر می‌آید؛ تا وقتی کاربر چیزی را عوض
 * نکند دقیقاً همان متن و ظاهر قبلی رندر می‌شود.
 */
export const Heading = ({
  title,
  link,
  align = "center",
  size = "medium",
  tag = "h2",
  tone = "zinc",
  font = "display",
  weight = "bold",
  background = "none",
}: HeadingProps) => {
  const TITLE = textOr(title, "عنوان بخش جدید");
  const LINK = textOr(link, "#");

  const Tag = tag;
  const content = LINK ? (
    <a href={LINK} className="hover:underline">
      {TITLE}
    </a>
  ) : (
    TITLE
  );

  return (
    <section
      dir="rtl"
      className={cn("my-4", alignClass[align], toneBgClass(background), fontClassFor(font))}
      style={customBg(background)}
    >
      <Tag
        className={cn("leading-tight", sizeClass[size], fontClassFor(font), weightClass[weight], toneText(tone))}
        style={customInk(tone)}
      >
        {content}
      </Tag>
    </section>
  );
};
