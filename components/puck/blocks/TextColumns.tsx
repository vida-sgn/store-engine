"use client";

import { cn } from "@/lib/utils";
import { tones, type Tone } from "./shared";

export interface TextColumnsProps {
  align?: "start" | "center" | "end";
  tone?: Tone;
  columns?: 2 | 3 | 4;
  gap?: "tight" | "normal" | "wide";
  showHeading?: boolean;
  /**
   * پراپ داخلی و قدیمی؛ فقط برای این است که سه سید قالبی متن اختصاصی خودشان را
   * نگه دارند. در puck.config تعریف نشده و بلاک‌های تازه از ITEMS استفاده می‌کنند.
   */
  items?: { title: string; text: string }[];
}

// TODO(backend): عنوان واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شود
const HEADING = "چرا ما؟";

/**
 * چهار تعهد پیش‌فرض؛ متن‌ها ثابت‌اند و از ادیتور قابل ویرایش نیستند
 * TODO(backend): ستون‌های واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شوند
 */
const ITEMS: { title: string; text: string }[] = [
  { title: "ارسال سریع", text: "تحویل ۲۴ ساعته در تهران" },
  { title: "ضمانت اصل بودن", text: "کالای اورجینال با گارانتی" },
  { title: "پشتیبانی سریع", text: "پاسخ در کمتر از ۵ دقیقه" },
  { title: "پرداخت امن", text: "درگاه بانکی معتبر" },
];

const alignMap: Record<NonNullable<TextColumnsProps["align"]>, { text: string; items: string }> = {
  start: { text: "text-start", items: "items-start" },
  center: { text: "text-center", items: "items-center" },
  end: { text: "text-end", items: "items-end" },
};

const colsMap: Record<NonNullable<TextColumnsProps["columns"]>, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-4",
};

const gapMap: Record<NonNullable<TextColumnsProps["gap"]>, string> = {
  tight: "gap-4",
  normal: "gap-6",
  wide: "gap-8",
};

/** ردیف تعهدها یا مزیت‌ها به صورت ستون‌های متنی ساده با خط جداکننده */
export const TextColumns = ({
  align = "start",
  tone = "zinc",
  columns = 4,
  gap = "normal",
  showHeading = true,
  items,
}: TextColumnsProps) => {
  const list = items ?? ITEMS;
  if (!list.length) return <></>;
  const alignment = alignMap[align] ?? alignMap.start;

  return (
    <div className={cn("my-10 rounded-3xl px-6 py-8", tones[tone] ?? tones.zinc)}>
      {showHeading && HEADING ? (
        <h2 className={cn("mb-6 text-xl font-bold", alignment.text)}>{HEADING}</h2>
      ) : null}
      <section
        dir="rtl"
        className={cn("grid", colsMap[columns] ?? colsMap[4], gapMap[gap] ?? gapMap.normal, alignment.text)}
      >
        {list.map((item, i) => (
          <div key={i} className={cn("flex flex-col gap-1", alignment.items)}>
            <strong className="text-[15px]">{item.title}</strong>
            <span className="text-[13px] opacity-70">{item.text}</span>
          </div>
        ))}
      </section>
    </div>
  );
};
