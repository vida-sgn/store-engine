"use client";

import { cn } from "@/lib/utils";
import { tones, type Tone } from "./shared";

export type TextEditorAlign = "start" | "center" | "end";
export type TextEditorSize = "sm" | "md" | "lg";
export type TextEditorFont = "sans" | "display";
export type TextEditorColumns = 1 | 2 | 3;
export type TextEditorGap = "sm" | "md" | "lg";

export interface TextEditorProps {
  align?: TextEditorAlign;
  /** رنگ متن، فقط از پالت مشترک tones */
  tone?: Tone;
  /** اندازه متن و ارتفاع خط */
  size?: TextEditorSize;
  /** فونت متن یا فونت تیتر تم */
  font?: TextEditorFont;
  /** تقسیم متن به ستون‌های روزنامه‌ای */
  columns?: TextEditorColumns;
  /** فاصله بین ستون‌ها */
  gap?: TextEditorGap;
}

const alignClass: Record<TextEditorAlign, string> = {
  start: "text-right",
  center: "text-center",
  end: "text-left",
};

/** اندازه‌ها لیترال‌اند تا Tailwind همه را تولید کند */
const sizeClass: Record<TextEditorSize, string> = {
  sm: "text-sm leading-7",
  md: "text-[15px] leading-8",
  lg: "text-lg leading-9",
};

const fontClass: Record<TextEditorFont, string> = {
  sans: "font-sans",
  display: "font-display",
};

const columnsClass: Record<TextEditorColumns, string> = {
  1: "",
  2: "columns-2",
  3: "columns-3",
};

const gapClass: Record<TextEditorGap, string> = {
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8",
};

/** از پالت مشترک فقط کلاس رنگ متن را برمی‌داریم */
const toneText = (tone: Tone) =>
  tones[tone]
    .split(" ")
    .filter((c) => c.startsWith("text-"))
    .join(" ");

/**
 * ویرایشگر متن؛ معادل «Text Editor» المنتور.
 * متنش داده است و در بیلدر فقط ظاهرش (چینش، رنگ، اندازه، فونت، ستون‌ها، فاصله) تنظیم می‌شود.
 *
 * «حرف اول بزرگ» (drop cap) عمداً حذف شده است: پیاده‌سازی با `::first-letter` در
 * خط فارسی حرف اول را از کلمه جدا می‌کند و متن را ناخوانا می‌کند.
 */
export const TextEditor = ({
  align = "start",
  tone = "zinc",
  size = "md",
  font = "sans",
  columns = 1,
  gap = "md",
}: TextEditorProps) => {
  // TODO(backend): متن واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شود
  const SAMPLE_BODY =
    "فروشگاه نمونه کارش را با چند قلم لوازم خانگی شروع کرد و امروز هزاران کالا در دسته‌های لوازم برقی، سلامت و سبک زندگی دارد. هر سفارش پیش از بسته‌بندی بررسی می‌شود و در سریع‌ترین زمان به دست شما می‌رسد.\n\nاگر پیش از خرید سؤالی دارید یا بعد از دریافت کالا به راهنمایی نیاز پیدا کردید، کارشناسان ما هر روز از ۹ صبح تا ۹ شب پاسخ می‌دهند. رضایت شما مهم‌ترین معیار ما برای ادامهٔ کار است.";

  const paragraphs = SAMPLE_BODY.split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section dir="rtl" className={cn("my-4", alignClass[align])}>
      <div
        className={cn(
          sizeClass[size],
          fontClass[font],
          toneText(tone),
          columnsClass[columns],
          columns > 1 && gapClass[gap]
        )}
      >
        {paragraphs.map((paragraph, i) => (
          <p key={i} className="mb-4 last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};
