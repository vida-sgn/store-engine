/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { customBg, fontStyle, resolveHref, textOr, toneBgClass, type SectionFont, type Tone } from "../shared";

export type ArchHeroProps = {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** تصویر مدل */
  imageUrl?: string;
  /** بالانویس کوچک */
  eyebrow?: string;
  /** تیتر بنر */
  title?: string;
  /** توضیح کوتاه */
  body?: string;
  /** متن دکمهٔ اصلی */
  ctaText?: string;
  /** آدرس دکمهٔ اصلی */
  link?: string;
  /** متن دکمهٔ دوم */
  secondaryText?: string;
  /** آدرس دکمهٔ دوم */
  secondaryLink?: string;
  /** شکل قاب عکس */
  frameShape?: "arch" | "pill" | "rounded";
  /** جای عکس نسبت به متن */
  imageSide?: "start" | "end";
  /** نمایش دکمهٔ دوم */
  showSecondaryCta?: boolean;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const archFrame = {
  arch: "rounded-t-full",
  pill: "rounded-full",
  rounded: "rounded-[2rem]",
} as const;

const archColumns = {
  end: "md:grid-cols-[1.1fr_1fr]",
  start: "md:grid-cols-[1fr_1.1fr]",
} as const;

/** بنر گلبرگ: عکس در قاب طاقی کنار تیتر بزرگ و دو دکمه */
export const ArchHero = ({
  background = "none",
  imageUrl,
  eyebrow,
  title,
  body,
  ctaText,
  link,
  secondaryText,
  secondaryLink,
  frameShape = "arch",
  imageSide = "end",
  showSecondaryCta = true,
  font,
  weight,
}: ArchHeroProps) => {
  const IMAGE = textOr(imageUrl, "/demo/golbarg/model.jpg");
  const EYEBROW = textOr(eyebrow, "روتین پاییزی");
  const TITLE = textOr(title, "پوستِ آرام، درخششِ روزانه");
  const TEXT = textOr(
    body,
    "سرم آبرسان، کرم غنی و ضدآفتاب سبک برای روزهای سرد؛ با دو نمونه رایگان در هر سفارش."
  );
  const CTA_TEXT = textOr(ctaText, "خرید مراقبت از پوست");
  const LINK = textOr(link, "category/skincare");
  const SECONDARY_TEXT = textOr(secondaryText, "پرفروش‌ترین‌ها");
  const SECONDARY_LINK = textOr(secondaryLink, "category/all?sort=bestsellers");

  const { basePath } = useStore();
  /** با پس‌زمینهٔ سفارشی، متن‌های رنگیِ ثابت جای خود را به رنگ خوانای همان پس‌زمینه می‌دهند */
  const surface = customBg(background);
  return (
    <section
      dir="rtl"
      className={cn(
        "my-6 grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-[#fbe4e0] p-6 text-[#3a1f2b] md:p-12",
        archColumns[imageSide],
        toneBgClass(background)
      )}
      style={{ ...surface, ...fontStyle(font, weight) }}
    >
      <div className="flex flex-col gap-4">
        {EYEBROW ? <span className="self-start rounded-full bg-white px-3 py-1 text-xs font-bold text-brand">{EYEBROW}</span> : null}
        <h1 className="font-display text-5xl leading-[1.15] font-bold md:text-7xl">{TITLE}</h1>
        {TEXT ? <p className={cn("max-w-md text-[15px] leading-8", surface ? "" : "text-[#6b4f57]")}>{TEXT}</p> : null}
        <div className="mt-2 flex flex-wrap gap-2">
          {CTA_TEXT ? (
            <Link href={resolveHref(basePath, LINK)} className="rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-on-brand">
              {CTA_TEXT}
            </Link>
          ) : null}
          {showSecondaryCta && SECONDARY_TEXT ? (
            <Link href={resolveHref(basePath, SECONDARY_LINK)} className="rounded-full bg-white px-7 py-3.5 text-sm font-bold">
              {SECONDARY_TEXT}
            </Link>
          ) : null}
        </div>
      </div>
      <img
        src={IMAGE}
        alt=""
        className={cn(
          "mx-auto aspect-[4/5] w-full max-w-sm object-cover object-center shadow-xl shadow-[#c2185b]/10 ring-1 ring-[#c2185b]/10",
          archFrame[frameShape],
          imageSide === "start" && "md:order-first"
        )}
      />
    </section>
  );
};

export type SkinFinderProps = {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  /** توضیح زیر عنوان */
  body?: string;
  /** تعداد ستون گزینه‌ها در دسکتاپ */
  columns?: 2 | 4;
  /** چینش محتوا */
  align?: "start" | "center";
  /** نمایش توضیح زیر نام هر نوع پوست */
  showHint?: boolean;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const skinColumns = {
  2: "md:grid-cols-2",
  4: "md:grid-cols-4",
} as const;

/** «پوستت چه نوعی است؟»: میان‌بُر به محصولات مناسب هر نوع پوست */
export const SkinFinder = ({
  background = "none",
  heading,
  body,
  columns = 4,
  align = "center",
  showHint = true,
  font,
  weight,
}: SkinFinderProps) => {
  const HEADING = textOr(heading, "پوستت کدام نوع است؟");
  const TEXT = textOr(
    body,
    "نوع پوستت را انتخاب کن تا فقط محصولاتی را ببینی که برای همان ساخته شده‌اند."
  );
  const OPTIONS = [
    { label: "خشک", hint: "خشکی و کشیدگی پوست", query: "پوست خشک" },
    { label: "حساس", hint: "قرمزی و سوزش زودگذر", query: "بدون عطر" },
    { label: "لک‌دار", hint: "لک و رنگ ناهمگون", query: "ضدلک" },
    { label: "همه پوست‌ها", hint: "مراقبت روزانه و ساده", query: "همه پوست‌ها" },
  ];

  const { basePath } = useStore();
  const surface = customBg(background);
  if (!OPTIONS.length) return <></>;
  return (
    <section
      dir="rtl"
      className={cn(
        "my-10 flex flex-col gap-5 rounded-[2.5rem] bg-white px-4 py-10 text-[#3a1f2b] ring-1 ring-[#f1d5cf]",
        align === "center" ? "items-center text-center" : "items-start text-start",
        toneBgClass(background)
      )}
      style={{ ...surface, ...fontStyle(font, weight) }}
    >
      <h2 className="font-display text-4xl font-bold">{HEADING}</h2>
      {TEXT ? <p className={cn("max-w-lg text-sm leading-7", surface ? "" : "text-[#7a5b62]")}>{TEXT}</p> : null}
      <div className={cn("grid w-full max-w-3xl grid-cols-2 gap-3", skinColumns[columns])}>
        {OPTIONS.map((o, i) => (
          <Link
            key={i}
            href={`${basePath}/search?q=${encodeURIComponent(o.query || o.label)}`}
            className="flex flex-col gap-1 rounded-3xl bg-[#fff6f4] p-5 ring-1 ring-[#f1d5cf] transition hover:bg-[#fbe4e0] hover:ring-brand"
          >
            <span className="font-display text-2xl font-bold">{o.label}</span>
            {showHint ? <span className="text-xs text-[#7a5b62]">{o.hint}</span> : null}
          </Link>
        ))}
      </div>
    </section>
  );
};
