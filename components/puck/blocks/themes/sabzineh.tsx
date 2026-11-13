/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { Clock, Search } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber, getCatalog } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import { customBg, customRadius, fontStyle, isHexColor, radiusClassFor, textOr, toneBgClass, type RadiusToken, type SectionFont, type Tone } from "../shared";

export type PhotoHeroProps = {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** تصویر پس‌زمینهٔ بنر */
  imageUrl?: string;
  /** برچسب کوچک بالای تیتر */
  badge?: string;
  /** تیتر بنر */
  title?: string;
  /** توضیح زیر تیتر */
  body?: string;
  /** متن راهنمای نوار جستجو */
  searchPlaceholder?: string;
  /** ارتفاع بنر */
  height?: "sm" | "md" | "lg";
  /** چینش محتوا */
  align?: "start" | "center";
  /** نمایش نوار جستجو */
  showSearch?: boolean;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const photoHeroHeight = {
  sm: "py-8 md:py-12",
  md: "py-12 md:py-20",
  lg: "py-16 md:py-28",
} as const;

/** بنر عکس‌دار سبزینه با جستجوی بزرگ وسطش؛ در سوپرمارکت مشتری بیشتر جستجو می‌کند تا مرور */
export const PhotoHero = ({
  background = "none",
  imageUrl,
  badge,
  title,
  body,
  searchPlaceholder,
  height = "md",
  align = "start",
  showSearch = true,
  font,
  weight,
}: PhotoHeroProps) => {
  const IMAGE = textOr(imageUrl, "/demo/sabzineh/veg-hero.jpg");
  const BADGE = textOr(badge, "ارسال امروز، ۱۸ تا ۲۰");
  const TITLE = textOr(title, "تازه از میدان تا خانه شما");
  const TEXT = textOr(
    body,
    "میوه و سبزی هر روز صبح از میدان انتخاب می‌شود؛ شما فقط بازهٔ دوساعتهٔ ارسال را انتخاب کنید."
  );
  const SEARCH_PLACEHOLDER = textOr(searchPlaceholder, "مثلاً سیب، شیر یا نان تست…");

  const { basePath } = useStore();
  /**
   * عکس `absolute inset-0` است و هر پس‌زمینه‌ای را می‌پوشاند؛ با انتخاب رنگ،
   * یک حاشیهٔ کوچک دور عکس می‌گذاریم تا آن رنگ دیده شود و گرادیان روی عکس هم
   * با همان رنگ ته‌رنگ بگیرد (به‌جای سبز ثابت).
   */
  const framed = background !== "none";
  const tint = isHexColor(background) ? background : null;

  return (
    <section
      dir="rtl"
      className={cn("relative my-6 overflow-hidden rounded-[2rem] text-white", toneBgClass(background), framed && "p-2 md:p-3")}
      style={{ ...customBg(background), ...fontStyle(font, weight) }}
    >
      <div className={cn("relative overflow-hidden", framed && "rounded-[1.6rem]")}>
        <img src={IMAGE} alt="" className="absolute inset-0 size-full object-cover object-center" />
        <span
          className="absolute inset-0 bg-gradient-to-l from-[#17301f]/90 via-[#17301f]/60 to-transparent"
          style={
            tint
              ? { backgroundImage: `linear-gradient(to left, ${tint}e6, ${tint}99, transparent)` }
              : undefined
          }
        />
        <div
          className={cn(
            "relative flex max-w-xl flex-col gap-4 p-6 md:p-12",
            photoHeroHeight[height],
            align === "center" ? "mx-auto items-center text-center" : ""
          )}
        >
          {BADGE ? (
            <span
              className={cn(
                "flex items-center gap-1.5 rounded-full bg-[#f5c84c] px-3 py-1.5 text-xs font-bold text-[#17301f]",
                align === "center" ? "self-center" : "self-start"
              )}
            >
              <Clock className="size-4" />
              {BADGE}
            </span>
          ) : null}
          <h1 className="font-display text-5xl leading-tight md:text-6xl">{TITLE}</h1>
          {TEXT ? <p className="text-[15px] leading-8 text-white/85">{TEXT}</p> : null}
          {showSearch ? (
            <form
              action={`${basePath}/search`}
              role="search"
              className={cn(
                "mt-2 flex h-14 items-center gap-2 rounded-full bg-white p-1.5 ps-5 text-[#17301f]",
                align === "center" ? "w-full text-start" : ""
              )}
            >
              <Search className="size-5 shrink-0 text-[#5f7a66]" />
              <input name="q" type="search" placeholder={SEARCH_PLACEHOLDER} aria-label="جستجو" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
              <button type="submit" className="h-full rounded-full bg-brand px-5 text-sm font-bold text-on-brand">جستجو</button>
            </form>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export type BundleCardProps = {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** پس‌زمینه، فقط از پالت مشترک (یا بدون رنگ) */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی؛ رنگ متن خودکار بر اساس روشنایی انتخاب می‌شود */
  bgCustom?: string;
  /** تصویر بسته */
  imageUrl?: string;
  /** تیتر بسته */
  title?: string;
  /** توضیح بسته */
  body?: string;
  /** متن دکمهٔ افزودن به سبد */
  ctaText?: string;
  /** چینش تصویر و متن */
  layout?: "split" | "stacked";
  /** گردی گوشه‌ها */
  radius?: RadiusToken | number;
  /** گردی سفارشی گوشه‌ها (px)؛ فقط وقتی `radius` روی `custom` است */
  radiusCustom?: number;
  /** نمایش تصویر بسته و بندانگشتی کالاها */
  showImages?: boolean;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
};

const bundleLayout = {
  split: "md:grid-cols-[1fr_1.3fr]",
  stacked: "md:grid-cols-1",
} as const;

/** بسته آماده: چند کالای مکمل با یک دکمه به سبد اضافه می‌شوند */
export const BundleCard = ({
  background = "none",
  imageUrl,
  title,
  body,
  ctaText,
  layout = "split",
  radius = "xl",
  radiusCustom,
  showImages = true,
  font,
  weight,
}: BundleCardProps) => {
  const IMAGE = textOr(imageUrl, "/demo/sabzineh/bread.jpg");
  const TITLE = textOr(title, "بستهٔ صبحانهٔ خانوادگی");
  const TEXT = textOr(
    body,
    "نان تست، پنیر، شیر و تخم‌مرغ؛ هرچه برای یک صبحانهٔ کامل لازم دارید، با یک کلیک."
  );
  const PRODUCT_IDS = "5,6,3,4";
  const CTA_TEXT = textOr(ctaText, "افزودن همه به سبد خرید");

  const { shopSlug } = useStore();
  const { lines, setQuantity } = useCart(shopSlug);
  /**
   * بستهٔ صبحانه محتوایش از کاتالوگ همین تم می‌آید، نه از کاتالوگ فروشگاهی که
   * بلاک در آن گذاشته شده؛ وگرنه روی فروشگاه‌های دیگر همان شناسه‌ها به کالاهای
   * بی‌ربط (مثلاً پنکه) می‌رسید و داخل «بستهٔ صبحانه» یک کالای اشتباه دیده می‌شد.
   */
  const bundleCatalog = getCatalog("sabzineh");
  const products = PRODUCT_IDS.split(/[,،\s]+/)
    .map(Number)
    .flatMap((id) => bundleCatalog.getProduct(id) ?? [])
    .filter((p) => p.stock > 0);
  if (!products.length) return <></>;
  const total = products.reduce((sum, p) => sum + p.price, 0);
  const allIn = products.every((p) => (lines[p.id] ?? 0) > 0);

  return (
    <section
      dir="rtl"
      className={cn(
        "my-8 grid overflow-hidden bg-[#fff5d6] text-[#17301f]",
        radiusClassFor(radius),
        bundleLayout[layout],
        toneBgClass(background)
      )}
      style={{ ...customBg(background), ...customRadius(radius, radiusCustom), ...fontStyle(font, weight) }}
    >
      {showImages ? <img src={IMAGE} alt="" className="h-full min-h-56 w-full object-cover object-center" /> : null}
      <div className="flex flex-col gap-4 p-6 md:p-8">
        <h2 className="font-display text-4xl">{TITLE}</h2>
        {TEXT ? <p className={cn("text-sm leading-7", customBg(background) ? "" : "text-[#3d5a44]")}>{TEXT}</p> : null}
        <ul className="flex flex-wrap gap-2">
          {products.map((p) => (
            <li key={p.id} className="flex items-center gap-2 rounded-full bg-white py-1 ps-1 pe-3 text-xs">
              {showImages ? <img src={p.image} alt="" className="size-8 rounded-full object-cover object-center" /> : null}
              {p.title}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <strong className="text-xl">
            {formatNumber(total)} <span className="text-sm font-normal">تومان</span>
          </strong>
          <button
            type="button"
            disabled={allIn}
            onClick={() => products.forEach((p) => setQuantity(p.id, Math.max(1, lines[p.id] ?? 0)))}
            className="min-h-12 rounded-full bg-brand px-6 text-sm font-bold text-on-brand disabled:bg-[#3d5a44] disabled:text-white"
          >
            {allIn ? "همه در سبد شماست" : CTA_TEXT}
          </button>
        </div>
      </div>
    </section>
  );
};
