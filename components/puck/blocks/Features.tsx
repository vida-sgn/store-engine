import React from "react";
import { cn } from "@/lib/utils";
import { customBg, fontClassFor, isTone, textOr, tones, type Tone } from "./shared";

export type FeatureItem = {
  emoji: string;
  title: string;
  text: string;
};

export interface FeaturesProps {
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  /** رنگ زمینه: پریست پالت یا کد هگز سفارشی */
  tone?: Tone | string;
  columns?: 2 | 3 | 4;
  /** فونت متن بخش */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /**
   * آیتم‌های مزیت‌ها. وقتی خالی/نباشد، همان سه مزیت ثابت امروز رندر می‌شود
   * تا صفحه‌های منتشرشدهٔ قبلی دقیقاً مثل قبل بمانند.
   */
  items?: FeatureItem[];
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const colsMap: Record<2 | 3 | 4, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

// TODO(backend): عنوان و آیتم‌های واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شوند
const HEADING = "چرا ما؟";

/** سه مزیت پیش‌فرض؛ همان متن‌هایی که بلاک از قبل داشت */
const DEFAULT_ITEMS: FeatureItem[] = [
  { emoji: "🚚", title: "ارسال سریع", text: "سفارش‌ها حداکثر تا ۲۴ ساعت بعد ارسال می‌شوند" },
  { emoji: "🛡️", title: "ضمانت اصالت", text: "تمام کالاها اورجینال و دارای گارانتی معتبر هستند" },
  { emoji: "↩️", title: "بازگشت آسان", text: "تا ۷ روز فرصت دارید سفارش را بدون دلیل پس بدهید" },
];

export const Features = ({
  heading,
  tone = "zinc",
  columns = 3,
  font = "sans",
  weight,
  items,
}: FeaturesProps) => {
  const list = items?.length ? items : DEFAULT_ITEMS;

  if (!list.length) return <></>;

  return (
    <section
      className={cn("my-6 rounded-3xl px-4 py-8 md:px-8", isTone(tone) ? tones[tone] : "", fontClassFor(font, weight))}
      style={customBg(tone)}
      dir="rtl"
    >
      {textOr(heading, HEADING) ? (
        <h2 className="mb-8 text-center text-2xl font-bold">
          {textOr(heading, HEADING)}
        </h2>
      ) : null}
      <div className={cn("grid gap-6", colsMap[columns ?? 3] ?? colsMap[3])}>
        {list.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white/60 p-6 text-center transition hover:bg-white/80"
          >
            <div className="mb-3 text-4xl">{item.emoji}</div>
            <h3 className="mb-2 font-bold">{item.title}</h3>
            <p className="text-sm leading-6 opacity-70">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
