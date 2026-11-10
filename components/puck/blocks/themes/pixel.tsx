/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { discountPercent, formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { resolveHref, toneBgClass, tones, type Tone } from "../shared";

export type BentoHeroProps = {
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
};

/** بنر کاشی‌ای پیکسل: یک کاشی بزرگ معرفی محصول و چند کاشی کوچک دسته‌ها */
export const BentoHero = ({ background = "none" }: BentoHeroProps) => {
  // TODO(backend): کاشی‌های واقعی این بنر بعداً از پنل مدیریت و API خوانده می‌شوند
  const TILES = [
    {
      image: "/demo/pixel/headphones2.jpg",
      eyebrow: "تازه رسید",
      title: "سکوت، وقتی خودت بخواهی",
      text: "هدفون بی‌سیم با حذف نویز فعال، حالت شفافیت صدا و شارژ Type-C؛ همراه گارانتی ۱۸ ماهه.",
      ctaText: "مشاهده و خرید",
      link: "product/2",
    },
    { image: "/demo/pixel/phone.jpg", eyebrow: "5G", title: "موبایل", text: "", ctaText: "دیدن مدل‌ها", link: "category/phones" },
    { image: "/demo/pixel/watch.jpg", eyebrow: "سلامتی", title: "ساعت هوشمند", text: "", ctaText: "دیدن مدل‌ها", link: "category/wearables" },
    { image: "/demo/pixel/controller.jpg", eyebrow: "گیمینگ", title: "دسته و لوازم بازی", text: "", ctaText: "دیدن مدل‌ها", link: "category/gaming" },
    { image: "/demo/pixel/laptop.jpg", eyebrow: "کار و تحصیل", title: "لپ‌تاپ", text: "", ctaText: "دیدن مدل‌ها", link: "category/laptops" },
  ];

  const { basePath } = useStore();
  if (!TILES.length) return <></>;
  return (
    <section dir="rtl" className={cn("my-6 grid gap-3 text-slate-100 md:grid-cols-4 md:grid-rows-2", toneBgClass(background))}>
      {TILES.slice(0, 5).map((t, i) => (
        <Link
          key={i}
          href={resolveHref(basePath, t.link)}
          className={cn(
            "group relative flex min-h-44 flex-col justify-end overflow-hidden rounded-3xl bg-surface p-5 ring-1 ring-white/10",
            i === 0 && "min-h-[360px] md:col-span-2 md:row-span-2 md:min-h-[460px] md:p-8"
          )}
        >
          <img src={t.image} alt="" className="absolute inset-0 size-full object-cover opacity-80 transition duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-[#0b0f17]/40 to-transparent" />
          <span className="relative flex flex-col gap-1.5">
            {t.eyebrow ? <span className="text-xs font-bold text-brand-ink">{t.eyebrow}</span> : null}
            <span className={cn("font-display font-bold", i === 0 ? "text-3xl md:text-5xl md:leading-tight" : "text-lg")}>{t.title}</span>
            {i === 0 && t.text ? <span className="max-w-md text-sm leading-7 text-slate-300">{t.text}</span> : null}
            {t.ctaText ? (
              <span className={cn("mt-2 flex items-center gap-1.5 self-start text-sm font-bold", i === 0 && "rounded-xl bg-brand px-5 py-3 text-white")}>
                {t.ctaText}
                <ArrowLeft className="size-4" />
              </span>
            ) : null}
          </span>
        </Link>
      ))}
    </section>
  );
};

/** ثانیه‌های مانده تا نیمه‌شب؛ پیشنهادها هر شب عوض می‌شوند */
function useSecondsToMidnight() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(24, 0, 0, 0);
      setLeft(Math.floor((end.getTime() - now.getTime()) / 1000));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return left;
}

export interface DealsRailProps {
  limit?: number;
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
}

/** ریل پیشنهادهای امروز با شمارنده؛ کالاهای تخفیف‌دار کاتالوگ */
export const DealsRail = ({ limit = 8, background = "none" }: DealsRailProps) => {
  // TODO(backend): عنوان واقعی این ریل بعداً از پنل مدیریت و API خوانده می‌شود
  const HEADING = "پیشنهادهای امروز";

  const { basePath, catalog } = useStore();
  const left = useSecondsToMidnight();
  const deals = catalog.products.filter((p) => discountPercent(p) > 0 && p.stock > 0).slice(0, limit);
  if (!deals.length) return <></>;
  const parts = left === null ? ["--", "--", "--"] : [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60].map((n) => formatNumber(n).padStart(2, "۰"));

  return (
    <section
      dir="rtl"
      className={cn(
        "my-8 flex flex-col gap-4 rounded-3xl p-4 ring-1 ring-white/10 md:p-6",
        // گرادیان روی رنگ پس‌زمینه می‌افتد؛ با پالت، جای گرادیان را رنگ می‌گیرد
        background === "none"
          ? "bg-gradient-to-l from-brand/25 via-surface to-surface text-slate-100"
          : tones[background]
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
          <Zap className="size-6 text-brand-ink" />
          {HEADING}
        </h2>
        <div dir="ltr" className="flex items-center gap-1.5" aria-label="زمان باقی‌مانده">
          {parts.map((p, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 ? <span className="text-slate-500">:</span> : null}
              <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-[#0b0f17] px-1.5 font-bold text-brand-ink tabular-nums ring-1 ring-white/10">{p}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-1">
        {deals.map((p) => (
          <ProductCard key={p.id} product={p} className="w-48 shrink-0 snap-start md:w-56" />
        ))}
        <Link href={`${basePath}/category/all?sort=discount`} className="grid w-36 shrink-0 place-items-center rounded-2xl text-sm font-bold text-brand-ink ring-1 ring-white/10">
          همه پیشنهادها
        </Link>
      </div>
    </section>
  );
};

export type FeatureBannerProps = {
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
};

/** بنر معرفی یک محصول شاخص با فهرست ویژگی‌ها */
export const FeatureBanner = ({ background = "none" }: FeatureBannerProps) => {
  // TODO(backend): محتوای واقعی این بنر بعداً از پنل مدیریت و API خوانده می‌شود
  const IMAGE = "/demo/pixel/watch.jpg";
  const EYEBROW = "معرفی ویژه";
  const TITLE = "ساعت هوشمند ورزشی؛ مربی روی مچ دست";
  const POINTS = "ضربان‌سنج دائمی\nردیابی خواب\nمقاوم در برابر آب\nگارانتی ۱۸ ماهه";
  const CTA_TEXT = "مشاهده و خرید";
  const LINK = "product/5";

  const { basePath } = useStore();
  const lines = POINTS.split("\n").map((l) => l.trim()).filter(Boolean);
  return (
    <section
      dir="rtl"
      className={cn(
        "my-8 grid overflow-hidden rounded-3xl bg-surface text-slate-100 ring-1 ring-white/10 md:grid-cols-2",
        // کارت تیره با متن روشن است؛ با پالت، رنگ متن هم عوض می‌شود تا خوانا بماند
        background !== "none" && tones[background]
      )}
    >
      <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
        {EYEBROW ? <span className="text-xs font-bold text-brand-ink">{EYEBROW}</span> : null}
        <h2 className="font-display text-3xl leading-tight font-bold md:text-4xl">{TITLE}</h2>
        {lines.length ? (
          <ul className="grid grid-cols-2 gap-2">
            {lines.map((l, i) => (
              <li key={i} className="rounded-xl bg-white/[0.05] px-3 py-2.5 text-sm ring-1 ring-white/10">{l}</li>
            ))}
          </ul>
        ) : null}
        {CTA_TEXT ? (
          <Link href={resolveHref(basePath, LINK)} className="mt-2 flex items-center gap-1.5 self-start rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white">
            {CTA_TEXT}
            <ArrowLeft className="size-4" />
          </Link>
        ) : null}
      </div>
      <img src={IMAGE} alt="" className="h-full min-h-72 w-full object-cover max-md:order-first" />
    </section>
  );
};

export type ArticleCardsProps = {
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone;
};

/** کارت‌های راهنمای خرید و مقاله؛ برای فروشگاه‌هایی که مشتری قبل از خرید تحقیق می‌کند */
export const ArticleCards = ({ background = "none" }: ArticleCardsProps) => {
  // TODO(backend): عنوان و مقاله‌های واقعی بعداً از پنل مدیریت و API خوانده می‌شوند
  const HEADING = "راهنمای خرید";
  const ITEMS = [
    { image: "/demo/pixel/earbuds.jpg", tag: "صدا", title: "هندزفری بی‌سیم بخریم یا هدفون روگوشی؟", link: "category/audio" },
    { image: "/demo/pixel/powerbank.jpg", tag: "شارژ", title: "ظرفیت پاوربانک را چطور انتخاب کنیم؟", link: "category/power" },
    { image: "/demo/pixel/phone-hand.jpg", tag: "موبایل", title: "۵ نکته مهم پیش از خرید گوشی پرچم‌دار", link: "category/phones" },
  ];

  const { basePath } = useStore();
  if (!ITEMS.length) return <></>;
  return (
    <section
      dir="rtl"
      className={cn(
        "my-8 flex flex-col gap-4 text-slate-100",
        // عنوان روی پس‌زمینهٔ بلاک می‌نشیند؛ با پالت، تیره می‌شود (کارت‌ها رنگ متن خودشان را دارند)
        background !== "none" && tones[background]
      )}
    >
      {HEADING ? <h2 className="font-display text-2xl font-bold">{HEADING}</h2> : null}
      <div className="grid gap-3 md:grid-cols-3">
        {ITEMS.map((a, i) => (
          <Link key={i} href={resolveHref(basePath, a.link)} className="group flex flex-col overflow-hidden rounded-2xl bg-surface text-slate-100 ring-1 ring-white/10">
            <img src={a.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="flex flex-col gap-1.5 p-4">
              {a.tag ? <span className="text-xs text-brand-ink">{a.tag}</span> : null}
              <span className="leading-7 font-bold">{a.title}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
