"use client";

import { cn } from "@/lib/utils";
import { tones, type Tone } from "./shared";

export type HeadingSize = "small" | "medium" | "large" | "xl" | "xxl";
export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "span" | "p";

export interface HeadingProps {
  /** راست / وسط / چپ */
  align?: "start" | "center" | "end";
  size?: HeadingSize;
  /** تگ HTML تیتر؛ برای سئو H1..H6 و برای تیترهای غیرساختاری div/span/p */
  tag?: HeadingTag;
  /** رنگ متن، فقط از پالت مشترک tones */
  tone?: Tone;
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

/**
 * از پالت مشترک فقط کلاس رنگ متن را برمی‌داریم؛ هر tone همیشه «bg-… text-…» است.
 *
 * تنِ «خاکستری» رنگ خنثی و پیش‌فرض است، پس رنگش را از والد می‌گیرد (`text-inherit`):
 * روی زمینهٔ روشن همان مشکی می‌شود، و روی تم تیره یا داخل کانتینر رنگی، رنگ خوانای
 * همان سطح. رنگ ثابت zinc-900 روی تم تیره متن را ناخوانا می‌کرد (۱٫۰۸ روی #0b0f17).
 */
const toneText = (tone: Tone) =>
  tone === "zinc" ? "text-inherit" : tones[tone].split(" ").filter((c) => c.startsWith("text-")).join(" ");

/**
 * تیتر/سربرگ مستقل؛ معادل «Heading» المنتور.
 * متن و لینکش داده است و در بیلدر فقط ظاهرش (چینش، اندازه، تگ، رنگ) تنظیم می‌شود.
 */
export const Heading = ({ align = "center", size = "medium", tag = "h2", tone = "zinc" }: HeadingProps) => {
  // TODO(backend): متن و لینک واقعی این تیتر بعداً از پنل مدیریت و API خوانده می‌شوند
  const TITLE = "عنوان";
  const LINK = "#";

  const Tag = tag;
  const content = LINK ? (
    <a href={LINK} className="hover:underline">
      {TITLE}
    </a>
  ) : (
    TITLE
  );

  return (
    <section dir="rtl" className={cn("my-4", alignClass[align])}>
      <Tag className={cn("font-black leading-tight", sizeClass[size], toneText(tone))}>{content}</Tag>
    </section>
  );
};
