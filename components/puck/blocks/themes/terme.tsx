/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { resolveHref, toneBgClass, tones, type Tone } from "../shared";

export type SplitHeroProps = {
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
};

/** بنر دوتکه تمام‌قد ترمه (زنانه/مردانه)؛ روی موبایل زیر هم */
export const SplitHero = ({ background = "none" }: SplitHeroProps) => {
  // TODO(backend): پنل‌های واقعی این بنر بعداً از پنل مدیریت و API خوانده می‌شوند
  const PANELS = [
    { image: "/demo/terme/hero-coat.jpg", eyebrow: "کالکشن پاییز ۱۴۰۵", title: "گرمای بی‌صدا", ctaText: "خرید زنانه", link: "category/women", outline: false },
    { image: "/demo/terme/suit.jpg", eyebrow: "دوخت دقیق", title: "خط‌های تمیز", ctaText: "خرید مردانه", link: "category/men", outline: true },
  ];

  const { basePath } = useStore();
  if (!PANELS.length) return <></>;
  return (
    <section dir="rtl" className={cn("-mx-4 grid gap-1 md:mx-0", PANELS.length > 1 && "md:grid-cols-2", toneBgClass(background))}>
      {PANELS.map((p, i) => (
        <Link key={i} href={resolveHref(basePath, p.link)} className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden text-white md:min-h-[680px]">
          <img src={p.image} alt="" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.02]" />
          <div className="relative flex flex-col gap-3 bg-gradient-to-t from-black/60 to-transparent p-6 pt-24 md:p-12">
            <span className="text-xs tracking-wider">{p.eyebrow}</span>
            <span className="font-display text-4xl leading-tight font-bold md:text-6xl">{p.title}</span>
            <span className={cn("mt-2 self-start px-7 py-3.5 text-sm font-bold", p.outline ? "border border-white" : "bg-white text-[#111]")}>
              {p.ctaText}
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
};

export type MarqueeProps = {
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
};

/** نوار متنی مشکی زیر بنر (نام کالکشن‌ها) */
export const Marquee = ({ background = "none" }: MarqueeProps) => {
  // TODO(backend): متن واقعی این نوار بعداً از پنل مدیریت و API خوانده می‌شود
  const TEXT = "مجموعه پاییزه · بافت‌های دست‌دوز · پالتوهای پشمی · ارسال رایگان بالای ۳ میلیون";

  return (
    <div
      dir="rtl"
      className={cn(
        "-mx-4 overflow-hidden bg-[#111] py-3.5 text-center font-display text-xl whitespace-nowrap text-stone-100 md:mx-0",
        // نوار مشکی با متن روشن است؛ با پالت، رنگ متن هم باید عوض شود تا خوانا بماند
        background !== "none" && tones[background]
      )}
    >
      {TEXT}
    </div>
  );
};

export type LookbookProps = {
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
};

/** لوک هفته: عکس بزرگ استایل کنار متن و کالاهای قابل خرید همان استایل */
export const Lookbook = ({ background = "none" }: LookbookProps) => {
  // TODO(backend): محتوای واقعی لوک هفته بعداً از پنل مدیریت و API خوانده می‌شود
  const IMAGE = "/demo/terme/jacket.jpg";
  const EYEBROW = "لوک هفته";
  const TITLE = "لایه‌لایه برای روزهای سرد";
  const TEXT = "یک کت پشمی خوش‌دوخت، بافت نرم زیرش و کیفی که همه‌جا همراهت می‌آید. ترکیبی ساده که هیچ‌وقت از مد نمی‌افتد.";
  /** شناسه کالاهای این استایل، با ویرگول */
  const PRODUCT_IDS = "2,9";
  const CTA_TEXT = "خرید این استایل";
  const LINK = "category/coats";

  const { basePath, catalog } = useStore();
  const products = PRODUCT_IDS
    .split(/[,،\s]+/)
    .map(Number)
    .flatMap((id) => catalog.getProduct(id) ?? []);

  return (
    <section dir="rtl" className={cn("my-16 flex flex-col gap-8 md:flex-row md:items-stretch", toneBgClass(background))}>
      <img src={IMAGE} alt="" className="min-h-[360px] w-full object-cover md:w-3/5" />
      <div className="flex flex-col justify-center gap-5 md:flex-1">
        <span className="text-xs font-bold tracking-wider text-brand-ink">{EYEBROW}</span>
        <h2 className="font-display text-4xl leading-snug font-bold md:text-5xl">{TITLE}</h2>
        {TEXT ? <p className="text-[15px] leading-8 opacity-75">{TEXT}</p> : null}
        {products.length ? (
          <div className="grid grid-cols-2 gap-3">
            {products.slice(0, 2).map((p) => (
              <Link key={p.id} href={`${basePath}/product/${p.id}`} className="flex flex-col gap-2">
                <img src={p.image} alt={p.title} className="aspect-square w-full object-cover" />
                <span className="text-[13px]">{p.title}</span>
                <strong className="text-[13px]">{formatNumber(p.price)} تومان</strong>
              </Link>
            ))}
          </div>
        ) : null}
        {CTA_TEXT ? (
          <Link href={resolveHref(basePath, LINK)} className="self-start border-b border-current pb-0.5 text-sm font-bold">
            {CTA_TEXT}
          </Link>
        ) : null}
      </div>
    </section>
  );
};
