"use client";

import { cn } from "@/lib/utils";
import { tones, type Tone } from "./shared";

export type TextEditorAlign = "start" | "center" | "end";
export type TextEditorDropCapStyle = "simple" | "stacked" | "framed";
export type TextEditorColumns = 1 | 2 | 3;
export type TextEditorGap = "sm" | "md" | "lg";

export interface TextEditorProps {
  align?: TextEditorAlign;
  /** رنگ متن، فقط از پالت مشترک tones */
  tone?: Tone;
  /** بزرگ و تزئینی کردن حرف اول پاراگراف اول */
  dropCap?: boolean;
  /** فقط وقتی dropCap روشن است اثر دارد */
  dropCapStyle?: TextEditorDropCapStyle;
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

/** پس‌زمینهٔ «کادر رنگی» همان رنگ متنِ tone است؛ literal نوشته می‌شود تا Tailwind تولیدش کند */
const toneDropCapBg: Record<Tone, string> = {
  rose: "first-letter:bg-rose-950",
  sky: "first-letter:bg-sky-950",
  amber: "first-letter:bg-amber-950",
  emerald: "first-letter:bg-emerald-950",
  violet: "first-letter:bg-violet-950",
  zinc: "first-letter:bg-zinc-900",
};

const dropCapBase =
  "first-letter:float-start first-letter:me-2 first-letter:font-black first-letter:leading-none first-letter:text-5xl";

const dropCapClass = (style: TextEditorDropCapStyle, tone: Tone) => {
  if (style === "stacked") {
    return cn(
      dropCapBase,
      "first-letter:rounded first-letter:px-2 first-letter:py-1 first-letter:text-white",
      toneDropCapBg[tone]
    );
  }
  if (style === "framed") {
    return cn(
      dropCapBase,
      "first-letter:rounded first-letter:border-2 first-letter:border-current first-letter:px-2 first-letter:py-1"
    );
  }
  return dropCapBase;
};

/**
 * ویرایشگر متن؛ معادل «Text Editor» المنتور.
 * متنش داده است و در بیلدر فقط ظاهرش (چینش، رنگ، حرف اول بزرگ، ستون‌ها، فاصله) تنظیم می‌شود.
 */
export const TextEditor = ({
  align = "start",
  tone = "zinc",
  dropCap = false,
  dropCapStyle = "simple",
  columns = 1,
  gap = "md",
}: TextEditorProps) => {
  // TODO(backend): متن واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شود
  const SAMPLE_BODY =
    "متن خود را اینجا بنویسید. این یک پاراگراف نمونه است که نحوه نمایش متن‌های طولانی را نشان می‌دهد.\n\nپاراگراف دوم برای نمایش ستون‌ها و حرف اول بزرگ به کار می‌رود.";

  const paragraphs = SAMPLE_BODY.split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section dir="rtl" className={cn("my-4", alignClass[align])}>
      <div
        className={cn(
          "text-[15px] leading-8",
          toneText(tone),
          columnsClass[columns],
          columns > 1 && gapClass[gap]
        )}
      >
        {paragraphs.map((paragraph, i) => (
          <p
            key={i}
            className={cn("mb-4 last:mb-0", dropCap && i === 0 && dropCapClass(dropCapStyle, tone))}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
};
