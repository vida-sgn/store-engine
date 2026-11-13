/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber, getCatalog } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { customBg, fontClassFor, fontStyle, resolveHref, textOr, toneBgClass, toneSurface, type SectionFont, type Tone } from "../shared";

/**
 * پنل‌های بنر دوتکه.
 *
 * از Round N آدرس تصویر و لینک از پنل حذف شده‌اند (دادهٔ بک‌اند است)، پس این
 * کلیدها اختیاری‌اند: پنل تازه‌ای که در ادیتور اضافه شود تا وقتی بک‌اند عکسش را
 * ندهد، همان تصویر پیش‌فرض را نشان می‌دهد و بدون لینک می‌ماند.
 */
export type SplitPanel = {
  image?: string;
  eyebrow?: string;
  title?: string;
  ctaText?: string;
  link?: string;
  /** دکمهٔ خط‌دار به‌جای دکمهٔ توپر؛ پیش‌فرض پنل دوم خط‌دار است */
  outline?: boolean;
};

export type SplitHeroProps = {
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** چیدمان پنل‌ها: دو نیمهٔ مساوی یا پنل اول بزرگ‌تر */
  layout?: "split" | "wideMain";
  /** چینش متن روی پنل‌ها */
  contentAlign?: "start" | "center";
  /** ارتفاع پنل‌ها */
  height?: "md" | "lg";
  /** فونت متن پنل‌ها */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پنل‌ها؛ خالی یعنی همان دو پنل پیش‌فرض امروز */
  panels?: SplitPanel[];
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const splitHeroColumns = {
  split: "md:grid-cols-2",
  wideMain: "md:grid-cols-[2fr_1fr]",
} as const;

const splitHeroHeight = {
  md: "min-h-[440px] md:min-h-[680px]",
  lg: "min-h-[520px] md:min-h-[800px]",
} as const;

/** بنر دوتکه تمام‌قد ترمه (زنانه/مردانه)؛ روی موبایل زیر هم */
export const SplitHero = ({
  background = "none",
  layout = "split",
  contentAlign = "start",
  height = "md",
  font = "sans",
  weight,
  panels,
}: SplitHeroProps) => {
  const PANELS: SplitPanel[] = panels?.length
    ? panels
    : [
        { image: "/demo/terme/hero-coat.jpg", eyebrow: "کالکشن پاییز و زمستان", title: "گرمای نجیب", ctaText: "خرید کالکشن زنانه", link: "category/women" },
        { image: "/demo/terme/suit.jpg", eyebrow: "دوخت سفارشی", title: "خطِ تمیز", ctaText: "خرید کالکشن مردانه", link: "category/men" },
      ];

  const { basePath } = useStore();
  if (!PANELS.length) return <></>;
  /**
   * عکس پنل‌ها `absolute inset-0` است و هر پس‌زمینه‌ای را می‌پوشاند؛ پس وقتی رنگ
   * پس‌زمینه انتخاب شده، یک حاشیهٔ کوچک دور پنل‌ها می‌گذاریم تا آن رنگ واقعاً
   * دیده شود. بدون پس‌زمینه، ظاهر دقیقاً همان قبلی می‌ماند.
   */
  const framed = background !== "none";
  return (
    <section
      dir="rtl"
      className={cn(
        "-mx-4 grid gap-1 md:mx-0",
        PANELS.length > 1 && splitHeroColumns[layout],
        toneBgClass(background),
        framed && "p-2 md:p-3",
        fontClassFor(font, weight)
      )}
      style={{ ...customBg(background), ...fontStyle(font, weight) }}
    >
      {PANELS.map((p, i) => (
        <Link
          key={i}
          href={resolveHref(basePath, p.link ?? "")}
          className={cn(
            "group relative flex flex-col justify-end overflow-hidden text-white",
            splitHeroHeight[height],
            framed && "rounded-xl"
          )}
        >
          <img
            src={p.image || "/demo/terme/hero-coat.jpg"}
            alt=""
            className="absolute inset-0 size-full object-cover object-center transition duration-700 group-hover:scale-[1.02]"
          />
          <div
            className={cn(
              "relative flex flex-col gap-3 bg-gradient-to-t from-black/60 to-transparent p-6 pt-24 md:p-12",
              contentAlign === "center" && "items-center text-center"
            )}
          >
            <span className="text-xs tracking-wider">{p.eyebrow}</span>
            <span className="font-display text-4xl leading-tight font-bold md:text-6xl">{p.title}</span>
            <span
              className={cn(
                "mt-2 px-7 py-3.5 text-sm font-bold",
                contentAlign === "center" ? "self-center" : "self-start",
                p.outline ?? i === 1 ? "border border-white" : "bg-white text-[#111]"
              )}
            >
              {p.ctaText}
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
};

export type MarqueeProps = {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** متن نوار؛ عبارت‌ها با «·» جدا می‌شوند */
  text?: string;
  /** اندازهٔ متن */
  size?: "sm" | "md" | "lg";
  /** فاصلهٔ عمودی نوار */
  padding?: "sm" | "md" | "lg";
  /** جداکنندهٔ بین عبارت‌ها */
  separator?: "dot" | "star" | "dash";
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const marqueeSize = {
  sm: "text-base",
  md: "text-xl",
  lg: "text-2xl",
} as const;

const marqueePadding = {
  sm: "py-2",
  md: "py-3.5",
  lg: "py-5",
} as const;

const marqueeSeparator = {
  dot: "·",
  star: "★",
  dash: "—",
} as const;

/** نوار متنی مشکی زیر بنر (نام کالکشن‌ها) */
export const Marquee = ({
  background = "none",
  text,
  size = "md",
  padding = "md",
  separator = "dot",
  font,
  weight,
}: MarqueeProps) => {
  const TEXT = textOr(
    text,
    "کالکشن پاییزه · بافت دست‌دوز · پالتوی پشمی · ارسال رایگان بالای سه میلیون"
  );
  const phrases = TEXT.split("·").map((part) => part.trim()).filter(Boolean);
  const line = phrases.join(` ${marqueeSeparator[separator]} `);
  const surf = toneSurface(background);

  return (
    <div
      dir="rtl"
      className={cn(
        "-mx-4 overflow-hidden text-center whitespace-nowrap md:mx-0",
        // نوار از قبل `font-display` بود؛ با فیلد فونت، مقدار ذخیره‌شده تعیین‌کننده
        // است و نبودِ مقدار (صفحه‌های قدیمی/سایت) همان تیتر تم قبلی می‌ماند.
        font ? fontClassFor(font, weight) : "font-display",
        marqueeSize[size],
        marqueePadding[padding],
        // نوار مشکی با متن روشن است؛ با پالت، هم پس‌زمینه و هم رنگ متن عوض می‌شود
        surf ? [surf.bg, surf.base] : "bg-[#111] text-stone-100"
      )}
      style={customBg(background)}
    >
      {line}
    </div>
  );
};

export type LookbookProps = {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** تصویر استایل */
  imageUrl?: string;
  /** بالانویس کوچک */
  eyebrow?: string;
  /** تیتر استایل */
  title?: string;
  /** توضیح استایل */
  body?: string;
  /** متن دکمهٔ خرید استایل */
  ctaText?: string;
  /** آدرس مقصد دکمه */
  link?: string;
  /** جای عکس استایل */
  imageSide?: "start" | "end";
  /** تعداد ستون کالاهای این استایل */
  columns?: 2 | 3;
  /** نمایش قیمت زیر کالاها */
  showPrice?: boolean;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const lookbookRow = {
  start: "md:flex-row",
  end: "md:flex-row-reverse",
} as const;

const lookbookColumns = {
  2: "grid-cols-2",
  3: "grid-cols-3",
} as const;

/** لوک هفته: عکس بزرگ استایل کنار متن و کالاهای قابل خرید همان استایل */
export const Lookbook = ({
  background = "none",
  imageUrl,
  eyebrow,
  title,
  body,
  ctaText,
  link,
  imageSide = "start",
  columns = 2,
  showPrice = true,
  font,
  weight,
}: LookbookProps) => {
  const IMAGE = textOr(imageUrl, "/demo/terme/jacket.jpg");
  const EYEBROW = textOr(eyebrow, "لوک برگزیده هفته");
  const TITLE = textOr(title, "لایه‌لایه، برای سردترین روزها");
  const TEXT = textOr(
    body,
    "کت پشمی خوش‌دوخت، بافت نرم زیرش و کیفی که همه‌جا همراهت است؛ ترکیبی ساده که هر سال دوباره مد می‌شود."
  );
  /** شناسه کالاهای این استایل، با ویرگول */
  const PRODUCT_IDS = "2,9,7";
  const CTA_TEXT = textOr(ctaText, "همین استایل را بخرید");
  const LINK = textOr(link, "category/coats");

  const { basePath } = useStore();
  /**
   * کالاهای این استایل از کاتالوگ همین تم می‌آیند، نه از کاتالوگ فروشگاهی که بلاک
   * در آن گذاشته شده؛ وگرنه روی فروشگاه‌های دیگر (و در پیش‌نمایش ادیتور که کاتالوگ
   * فعال ندارد و به `mosalasCatalog` می‌افتد) همان شناسه‌ها به کالاهای بی‌ربط
   * می‌رسید و زیر «کت پشمی خوش‌دوخت» یک دستگاه میکرودرم دیده می‌شد.
   */
  const lookbookCatalog = getCatalog("terme");
  /**
   * «تعداد کالاها» هم تعداد ستون‌های شبکه است و هم تعداد کارت‌ها.
   * مقدار ذخیره‌شدهٔ قدیمی ممکن است ۱ باشد؛ هر چیزی جز ۳ به‌صورت ۲ رفتار می‌کند تا
   * هرگز یک کارت تنها در شبکهٔ دوستونی رندر نشود.
   */
  const columnCount = columns === 3 ? 3 : 2;
  const picked = PRODUCT_IDS.split(/[,،\s]+/)
    .map(Number)
    .flatMap((id) => lookbookCatalog.getProduct(id) ?? []);
  const fillers = lookbookCatalog.getProducts("newest", 24).filter((p) => !picked.some((x) => x.id === p.id));
  const products = [...picked, ...fillers].slice(0, columnCount);
  const surf = toneSurface(background);

  return (
    <section
      dir="rtl"
      className={cn(
        "my-16 flex flex-col gap-8 md:items-stretch",
        lookbookRow[imageSide],
        surf && [surf.bg, surf.base]
      )}
      style={{ ...customBg(background), ...fontStyle(font, weight) }}
    >
      <img
        src={IMAGE}
        alt=""
        className="min-h-[360px] w-full rounded-3xl object-cover object-center ring-1 ring-black/5 md:w-1/2"
      />
      <div className="flex flex-col items-start justify-center gap-5 p-4 text-right md:flex-1 md:p-6">
        <span className={cn("text-xs font-bold tracking-wider", surf ? surf.accent : "text-brand-ink-text")}>{EYEBROW}</span>
        <h2 className="font-display text-4xl leading-snug font-bold md:text-5xl">{TITLE}</h2>
        {TEXT ? <p className={cn("text-[15px] leading-8", surf ? surf.muted : "opacity-75")}>{TEXT}</p> : null}
        {products.length ? (
          <div className={cn("grid w-full gap-3", lookbookColumns[columnCount])}>
            {products.map((p) => (
              <Link
                key={p.id}
                href={`${basePath}/product/${p.id}`}
                className="flex flex-col gap-2 rounded-2xl bg-black/[0.03] p-2.5 text-right ring-1 ring-black/10 transition hover:ring-black/25"
              >
                <img src={p.image} alt={p.title} className="aspect-square w-full rounded-xl object-cover object-center" />
                <span className="line-clamp-1 text-xs font-medium">{p.title}</span>
                {showPrice ? <strong className="text-xs font-bold">{formatNumber(p.price)} تومان</strong> : null}
              </Link>
            ))}
          </div>
        ) : null}
        {CTA_TEXT ? (
          <Link
            href={resolveHref(basePath, LINK)}
            className="self-start rounded-full border border-current px-5 py-2.5 text-sm font-bold transition hover:opacity-75"
          >
            {CTA_TEXT}
          </Link>
        ) : null}
      </div>
    </section>
  );
};
