/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { resolveHref, toneBgClass, type Tone } from "../shared";

export type ArchHeroProps = {
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
};

/** بنر گلبرگ: عکس در قاب طاقی کنار تیتر بزرگ و دو دکمه */
export const ArchHero = ({ background = "none" }: ArchHeroProps) => {
  // TODO(backend): محتوای واقعی این بنر بعداً از پنل مدیریت و API خوانده می‌شود
  const IMAGE = "/demo/golbarg/model.jpg";
  const EYEBROW = "روتین پاییزه";
  const TITLE = "پوستی که نفس می‌کشد";
  const TEXT = "سرم‌های آبرسان، کرم‌های غنی و ضدآفتاب‌های سبک برای روزهای سرد؛ با ۲ نمونه رایگان در هر سفارش.";
  const CTA_TEXT = "خرید مراقبت پوست";
  const LINK = "category/skincare";
  const SECONDARY_TEXT = "پرفروش‌ها";
  const SECONDARY_LINK = "category/all?sort=bestsellers";

  const { basePath } = useStore();
  return (
    <section dir="rtl" className={cn("my-6 grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-[#fbe4e0] p-6 text-[#3a1f2b] md:grid-cols-[1.1fr_1fr] md:p-12", toneBgClass(background))}>
      <div className="flex flex-col gap-4">
        {EYEBROW ? <span className="self-start rounded-full bg-white px-3 py-1 text-xs font-bold text-brand">{EYEBROW}</span> : null}
        <h1 className="font-display text-5xl leading-[1.15] font-bold md:text-7xl">{TITLE}</h1>
        {TEXT ? <p className="max-w-md text-[15px] leading-8 text-[#6b4f57]">{TEXT}</p> : null}
        <div className="mt-2 flex flex-wrap gap-2">
          {CTA_TEXT ? (
            <Link href={resolveHref(basePath, LINK)} className="rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white">
              {CTA_TEXT}
            </Link>
          ) : null}
          {SECONDARY_TEXT ? (
            <Link href={resolveHref(basePath, SECONDARY_LINK)} className="rounded-full bg-white px-7 py-3.5 text-sm font-bold">
              {SECONDARY_TEXT}
            </Link>
          ) : null}
        </div>
      </div>
      <img src={IMAGE} alt="" className="mx-auto aspect-[4/5] w-full max-w-sm rounded-t-full object-cover shadow-xl shadow-[#c2185b]/10" />
    </section>
  );
};

export type SkinFinderProps = {
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
};

/** «پوستت چه نوعی است؟»: میان‌بُر به محصولات مناسب هر نوع پوست */
export const SkinFinder = ({ background = "none" }: SkinFinderProps) => {
  // TODO(backend): عنوان، توضیح و گزینه‌های واقعی بعداً از پنل مدیریت و API خوانده می‌شوند
  const HEADING = "پوستت چه نوعی است؟";
  const TEXT = "نوع پوستت را انتخاب کن تا محصولاتی را ببینی که برای همان ساخته شده‌اند.";
  const OPTIONS = [
    { label: "خشک", hint: "کشیدگی و پوسته‌پوسته شدن", query: "پوست خشک" },
    { label: "حساس", hint: "قرمزی و سوزش", query: "بدون عطر" },
    { label: "لک‌دار", hint: "رنگ ناهمگون", query: "ضدلک" },
    { label: "همه پوست‌ها", hint: "مراقبت روزانه", query: "همه پوست‌ها" },
  ];

  const { basePath } = useStore();
  if (!OPTIONS.length) return <></>;
  return (
    <section dir="rtl" className={cn("my-10 flex flex-col items-center gap-5 rounded-[2.5rem] bg-white px-4 py-10 text-center text-[#3a1f2b] ring-1 ring-[#f1d5cf]", toneBgClass(background))}>
      <h2 className="font-display text-4xl font-bold">{HEADING}</h2>
      {TEXT ? <p className="max-w-lg text-sm leading-7 text-[#8a6b72]">{TEXT}</p> : null}
      <div className="grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
        {OPTIONS.map((o, i) => (
          <Link
            key={i}
            href={`${basePath}/search?q=${encodeURIComponent(o.query || o.label)}`}
            className="flex flex-col gap-1 rounded-3xl bg-[#fff6f4] p-5 ring-1 ring-[#f1d5cf] transition hover:bg-[#fbe4e0] hover:ring-brand"
          >
            <span className="font-display text-2xl font-bold">{o.label}</span>
            <span className="text-xs text-[#8a6b72]">{o.hint}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};
