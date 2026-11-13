"use client";

import { cn } from "@/lib/utils";
import { customBg, fontClassFor, isTone, textOr, tones, type Tone } from "./shared";

export interface TextColumnsProps {
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  align?: "start" | "center" | "end";
  /** رنگ زمینه: پریست پالت یا کد هگز سفارشی */
  tone?: Tone | string;
  columns?: 2 | 3 | 4;
  gap?: "tight" | "normal" | "wide";
  showHeading?: boolean;
  /** فونت متن بخش */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /**
   * ستون‌ها؛ از پنل قابل افزودن/ویرایش‌اند. وقتی خالی باشد چهار تعهد پیش‌فرض
   * امروز رندر می‌شود تا صفحه‌های قدیمی دقیقاً مثل قبل بمانند.
   */
  items?: { title: string; text: string }[];
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

// TODO(backend): عنوان واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شود
const HEADING = "چرا ما؟";

/**
 * چهار تعهد پیش‌فرض؛ همان متن‌هایی که بلاک از قبل داشت. با فیلد «ستون‌ها» در پنل
 * قابل ویرایش و افزودن‌اند و تا وقتی کاربر چیزی عوض نکند دقیقاً همین‌ها رندر می‌شوند.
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
  heading,
  align = "start",
  tone = "zinc",
  columns = 4,
  gap = "normal",
  showHeading = true,
  font = "sans",
  weight,
  items,
}: TextColumnsProps) => {
  const list = items?.length ? items : ITEMS;
  if (!list.length) return <></>;
  const alignment = alignMap[align] ?? alignMap.start;
  const TITLE = textOr(heading, HEADING);

  return (
    <div
      className={cn(
        "my-10 rounded-3xl px-6 py-8",
        isTone(tone) ? (tones[tone] ?? tones.zinc) : "",
        fontClassFor(font, weight)
      )}
      style={customBg(tone)}
    >
      {showHeading && TITLE ? (
        <h2 className={cn("mb-6 text-xl font-bold", alignment.text)}>{TITLE}</h2>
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
