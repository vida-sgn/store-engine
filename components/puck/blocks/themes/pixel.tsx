/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { discountPercent, formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { customBg, customGap, customRadius, fontStyle, pxClassFor, radiusClassFor, resolveHref, textOr, toneSurface, type RadiusToken, type SectionFont, type Tone } from "../shared";

/**
 * کاشی‌های بنر.
 *
 * از Round N آدرس تصویر و لینک در پنل نیستند (دادهٔ بک‌اند است)، پس اختیاری‌اند:
 * کاشی تازه همان تصویر پیش‌فرض را می‌گیرد و بدون لینک می‌ماند.
 */
export type BentoTile = {
  image?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  ctaText?: string;
  link?: string;
};

export type BentoHeroProps = {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** جای کاشی بزرگ معرفی محصول */
  mainSide?: "start" | "end";
  /** فاصلهٔ بین کاشی‌ها */
  gap?: "sm" | "md" | "lg" | "custom" | number;
  /** فاصلهٔ سفارشی بین کاشی‌ها (px)؛ سازگاری با صفحه‌های Round J */
  gapCustom?: number;
  /** گردی گوشه کاشی‌ها */
  radius?: RadiusToken | number;
  /** گردی سفارشی گوشه‌ها (px)؛ سازگاری با صفحه‌های Round J */
  radiusCustom?: number;
  /** کاشی‌ها؛ خالی یعنی همان پنج کاشی پیش‌فرض امروز */
  tiles?: BentoTile[];
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const bentoGap = {
  sm: "gap-2",
  md: "gap-3",
  lg: "gap-5",
  custom: "",
} as const;

/** بنر کاشی‌ای پیکسل: یک کاشی بزرگ معرفی محصول و چند کاشی کوچک دسته‌ها */
export const BentoHero = ({
  background = "none",
  mainSide = "start",
  gap = "md",
  gapCustom,
  radius = "lg",
  radiusCustom,
  tiles,
  font,
  weight,
}: BentoHeroProps) => {
  const TILES: BentoTile[] = tiles?.length
    ? tiles
    : [
        {
          image: "/demo/pixel/headphones2.jpg",
          eyebrow: "تازه‌ترین‌ها",
          title: "سکوت، به انتخاب خودت",
          text: "هدفون بی‌سیم با حذف نویز فعال، حالت شفافیت صدا و شارژ Type-C؛ با گارانتی ۱۸ ماهه شرکتی.",
          ctaText: "دیدن و خرید",
          link: "product/2",
        },
        { image: "/demo/pixel/phone.jpg", eyebrow: "5G", title: "گوشی هوشمند", text: "", ctaText: "همه مدل‌ها", link: "category/phones" },
        { image: "/demo/pixel/watch.jpg", eyebrow: "سلامت روزانه", title: "ساعت هوشمند", text: "", ctaText: "همه مدل‌ها", link: "category/wearables" },
        { image: "/demo/pixel/controller.jpg", eyebrow: "گیمینگ", title: "دسته و لوازم بازی", text: "", ctaText: "همه مدل‌ها", link: "category/gaming" },
        { image: "/demo/pixel/laptop.jpg", eyebrow: "کار و تحصیل", title: "لپ‌تاپ و تبلت", text: "", ctaText: "همه مدل‌ها", link: "category/laptops" },
      ];

  const { basePath } = useStore();
  const surf = toneSurface(background);
  if (!TILES.length) return <></>;
  return (
    <section
      dir="rtl"
      className={cn("my-6 grid md:grid-cols-4 md:grid-rows-2", pxClassFor(bentoGap, gap), surf && [surf.bg, surf.base])}
      style={{ ...customBg(background), ...customGap(gap, gapCustom), ...fontStyle(font, weight) }}
    >
      {TILES.slice(0, 5).map((t, i) => (
        <Link
          key={i}
          href={resolveHref(basePath, t.link ?? "")}
          className={cn(
            // کاشی‌ها روی عکس با گرادیان تیره می‌نشینند؛ متنشان همیشه روشن است، مستقل از تن بلاک
            "group relative flex min-h-44 flex-col justify-end overflow-hidden bg-surface p-5 text-white ring-1 ring-ink/10",
            radiusClassFor(radius),
            i === 0 && "min-h-[360px] md:col-span-2 md:row-span-2 md:min-h-[460px] md:p-8",
            i === 0 && mainSide === "end" && "md:col-start-3"
          )}
          style={customRadius(radius, radiusCustom)}
        >
          <img
            src={t.image || "/demo/pixel/headphones2.jpg"}
            alt=""
            className="absolute inset-0 size-full object-cover object-center opacity-80 transition duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-[#0b0f17]/40 to-transparent" />
          <span className="relative flex flex-col gap-1.5">
            {t.eyebrow ? <span className="text-xs font-bold text-brand-ink">{t.eyebrow}</span> : null}
            <span className={cn("font-display font-bold", i === 0 ? "text-3xl md:text-5xl md:leading-tight" : "text-lg")}>{t.title}</span>
            {i === 0 && t.text ? <span className="max-w-md text-sm leading-7 text-slate-300">{t.text}</span> : null}
            {t.ctaText ? (
              <span className={cn("mt-2 flex items-center gap-1.5 self-start text-sm font-bold", i === 0 && "rounded-xl bg-brand px-5 py-3 text-on-brand")}>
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
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  limit?: number;
  /** عنوان ریل؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** تعداد کارت‌های هم‌زمان در ریل (کارت‌ها پهن‌تر/باریک‌تر می‌شوند) */
  columns?: 2 | 3 | 4;
  /** نمایش شمارندهٔ زمان باقی‌مانده */
  showBadge?: boolean;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const dealsCardWidth = {
  2: "w-72 shrink-0 snap-start md:w-80",
  3: "w-60 shrink-0 snap-start md:w-64",
  4: "w-48 shrink-0 snap-start md:w-56",
} as const;

/** ریل پیشنهادهای امروز با شمارنده؛ کالاهای تخفیف‌دار کاتالوگ */
export const DealsRail = ({
  limit = 8,
  heading,
  background = "none",
  columns = 4,
  showBadge = true,
  font,
  weight,
}: DealsRailProps) => {
  const HEADING = textOr(heading, "پیشنهادهای ویژه امروز");

  const { basePath, catalog } = useStore();
  const left = useSecondsToMidnight();
  const surf = toneSurface(background);
  const deals = catalog.products.filter((p) => discountPercent(p) > 0 && p.stock > 0).slice(0, limit);
  if (!deals.length) return <></>;
  const parts = left === null ? ["--", "--", "--"] : [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60].map((n) => formatNumber(n).padStart(2, "۰"));

  return (
    <section
      dir="rtl"
      className={cn(
        "my-8 flex flex-col gap-4 rounded-3xl p-4 md:p-6",
        // گرادیان روی رنگ پس‌زمینه می‌افتد؛ با پالت، جای گرادیان را رنگ می‌گیرد و متن هم با آن عوض می‌شود
        surf ? [surf.bg, surf.base] : "bg-gradient-to-l from-brand/25 via-surface to-surface text-ink ring-1 ring-ink/10"
      )}
      style={{ ...customBg(background), ...fontStyle(font, weight) }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
          <Zap className={cn("size-6", surf ? surf.accent : "text-brand-ink-text")} />
          {HEADING}
        </h2>
        {showBadge ? (
          <div dir="ltr" className="flex items-center gap-1.5" aria-label="زمان باقی‌مانده">
            {parts.map((p, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {/* جداکننده روی گرادیان برند می‌نشیند؛ رنگش را از سطح بلاک به ارث می‌برد تا هم روی
                    گرادیان روشن (تم‌های روشن) و هم تیره (پیکسل) خوانا بماند */}
                {i > 0 ? <span className={surf ? surf.muted : undefined}>:</span> : null}
                <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-[#0b0f17] px-1.5 font-bold text-brand-ink tabular-nums ring-1 ring-white/10">{p}</span>
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-1">
        {deals.map((p) => (
          <ProductCard key={p.id} product={p} className={dealsCardWidth[columns]} />
        ))}
        <Link
          href={`${basePath}/category/all?sort=discount`}
          className={cn(
            "grid w-36 shrink-0 place-items-center rounded-2xl text-sm font-bold",
            // بدون پالت، لینک روی گرادیان برند می‌نشیند و هیچ اکسنت ثابتی روی آن خوانا نیست؛
            // پس مثل کارت‌های کنارش روی سطح تم می‌نشیند
            surf ? [surf.accent, "ring-1 ring-black/10"] : "bg-surface text-brand-ink-text ring-1 ring-ink/10"
          )}
        >
          همه تخفیف‌ها
        </Link>
      </div>
    </section>
  );
};

export type FeatureBannerProps = {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** تصویر محصول */
  imageUrl?: string;
  /** بالانویس کوچک */
  eyebrow?: string;
  /** تیتر بنر */
  title?: string;
  /** ویژگی‌ها؛ هر خط یک مورد */
  points?: string;
  /** متن دکمه */
  ctaText?: string;
  /** آدرس مقصد دکمه */
  link?: string;
  /** جای عکس محصول */
  imageSide?: "start" | "end";
  /** گردی گوشه‌ها */
  radius?: RadiusToken | number;
  /** گردی سفارشی گوشه‌ها (px)؛ سازگاری با صفحه‌های Round J */
  radiusCustom?: number;
  /** نمایش فهرست ویژگی‌ها */
  showPoints?: boolean;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

/** بنر معرفی یک محصول شاخص با فهرست ویژگی‌ها */
export const FeatureBanner = ({
  background = "none",
  imageUrl,
  eyebrow,
  title,
  points,
  ctaText,
  link,
  imageSide = "end",
  radius = "lg",
  radiusCustom,
  showPoints = true,
  font,
  weight,
}: FeatureBannerProps) => {
  const IMAGE = textOr(imageUrl, "/demo/pixel/watch.jpg");
  const EYEBROW = textOr(eyebrow, "معرفی این هفته");
  const TITLE = textOr(title, "ساعت هوشمند ورزشی؛ مربی روی مچ شما");
  const POINTS = textOr(points, "ضربان‌سنج همیشگی\nردیابی دقیق خواب\nمقاوم در برابر آب\nگارانتی ۱۸ ماهه");
  const CTA_TEXT = textOr(ctaText, "دیدن و خرید");
  const LINK = textOr(link, "product/5");

  const { basePath } = useStore();
  const surf = toneSurface(background);
  const lines = POINTS.split("\n").map((l) => l.trim()).filter(Boolean);
  return (
    <section
      dir="rtl"
      className={cn(
        "my-8 grid overflow-hidden md:grid-cols-2",
        radiusClassFor(radius),
        // کارت تیره با متن روشن است؛ با پالت، رنگ متن هم عوض می‌شود تا خوانا بماند
        surf ? [surf.bg, surf.base] : "bg-surface text-ink ring-1 ring-ink/10"
      )}
      style={{ ...customBg(background), ...customRadius(radius, radiusCustom), ...fontStyle(font, weight) }}
    >
      <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
        {EYEBROW ? <span className={cn("text-xs font-bold", surf ? surf.accent : "text-brand-ink-text")}>{EYEBROW}</span> : null}
        <h2 className="font-display text-3xl leading-tight font-bold md:text-4xl">{TITLE}</h2>
        {showPoints && lines.length ? (
          <ul className="grid grid-cols-2 gap-2">
            {lines.map((l, i) => (
              <li key={i} className={cn("rounded-xl px-3 py-2.5 text-sm", surf ? "bg-white ring-1 ring-black/10" : "bg-ink/[0.06] ring-1 ring-ink/10")}>{l}</li>
            ))}
          </ul>
        ) : null}
        {CTA_TEXT ? (
          <Link href={resolveHref(basePath, LINK)} className="mt-2 flex items-center gap-1.5 self-start rounded-xl bg-brand px-5 py-3 text-sm font-bold text-on-brand">
            {CTA_TEXT}
            <ArrowLeft className="size-4" />
          </Link>
        ) : null}
      </div>
      <img
        src={IMAGE}
        alt=""
        className={cn("h-full min-h-72 w-full object-cover object-center max-md:order-first", imageSide === "start" && "md:order-first")}
      />
    </section>
  );
};

/** کارت مقاله؛ تصویر و لینک از پنل حذف شده‌اند و از بک‌اند می‌آیند */
export type ArticleCardItem = { image?: string; tag?: string; title?: string; link?: string };

export type ArticleCardsProps = {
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
  /** کارت‌های مقاله؛ خالی یعنی همان سه کارت پیش‌فرض امروز */
  items?: ArticleCardItem[];
  /** تعداد ستون کارت‌ها در دسکتاپ */
  columns?: 2 | 3;
  /** نمایش برچسب دسته روی کارت */
  showTag?: boolean;
  /** گردی گوشه کارت‌ها */
  radius?: RadiusToken | number;
  /** گردی سفارشی گوشه‌ها (px)؛ سازگاری با صفحه‌های Round J */
  radiusCustom?: number;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const articleColumns = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
} as const;

/** کارت‌های راهنمای خرید و مقاله؛ برای فروشگاه‌هایی که مشتری قبل از خرید تحقیق می‌کند */
export const ArticleCards = ({
  background = "none",
  heading,
  items,
  columns = 3,
  showTag = true,
  radius = "md",
  radiusCustom,
  font,
  weight,
}: ArticleCardsProps) => {
  const HEADING = textOr(heading, "راهنمای خرید و انتخاب");
  const ITEMS: ArticleCardItem[] = items?.length
    ? items
    : [
        { image: "/demo/pixel/earbuds.jpg", tag: "صدا", title: "هندزفری بخریم یا هدفون روگوشی؟", link: "category/audio" },
        { image: "/demo/pixel/powerbank.jpg", tag: "شارژ", title: "چه ظرفیتی از پاوربانک برایتان کافی است؟", link: "category/power" },
        { image: "/demo/pixel/phone-hand.jpg", tag: "موبایل", title: "پنج نکته مهم پیش از خرید گوشی پرچم‌دار", link: "category/phones" },
      ];

  const { basePath } = useStore();
  const surf = toneSurface(background);
  if (!ITEMS.length) return <></>;
  return (
    <section
      dir="rtl"
      className={cn(
        "my-8 flex flex-col gap-4",
        // عنوان روی پس‌زمینهٔ بلاک می‌نشیند؛ با پالت، تیره می‌شود (کارت‌ها رنگ متن خودشان را دارند)
        surf ? [surf.bg, surf.base] : "text-ink"
      )}
      style={{ ...customBg(background), ...fontStyle(font, weight) }}
    >
      {HEADING ? <h2 className="font-display text-2xl font-bold">{HEADING}</h2> : null}
      <div className={cn("grid gap-3", articleColumns[columns])}>
        {ITEMS.map((a, i) => (
          <Link
            key={i}
            href={resolveHref(basePath, a.link ?? "")}
            className={cn(
              "group flex flex-col overflow-hidden ring-1",
              // کارت روی سطح خودش می‌نشیند؛ با تن، سطح کارت روشن می‌شود تا متن و برچسبش خوانا بماند
              surf ? "bg-white text-zinc-900 ring-black/10" : "bg-surface text-ink ring-ink/10",
              radiusClassFor(radius)
            )}
            style={customRadius(radius, radiusCustom)}
          >
            <img
              src={a.image || "/demo/pixel/earbuds.jpg"}
              alt=""
              loading="lazy"
              className="aspect-[16/9] w-full object-cover object-center transition duration-500 group-hover:scale-105"
            />
            <span className="flex flex-col gap-1.5 p-4">
              {showTag && a.tag ? <span className={cn("text-xs", surf ? surf.accent : "text-brand-ink-text")}>{a.tag}</span> : null}
              <span className="leading-7 font-bold">{a.title}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
