/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { customBg, customRadius, fontStyle, pxClassFor, resolveHref, toneBgClass, tones, type SectionFont, type Tone } from "./shared";

export interface HeroSlide {
  /** banner: تصویر تمام‌قد طراحی‌شده؛ product: متن + عکس محصول روی زمینه رنگی */
  layout: "banner" | "product";
  title: string;
  subtitle: string;
  buttonText: string;
  link: string;
  image: string;
  tone: Tone;
}

export interface SideCard {
  title: string;
  subtitle: string;
  link: string;
  image: string;
  tone: Tone;
}

export interface HeroSliderProps {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  interval?: number;
  size?: "small" | "medium" | "large";
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  /** گردی سفارشی گوشه‌ها (px)؛ سازگاری با صفحه‌های Round J */
  radiusCustom?: number;
  showSideCards?: boolean;
  showDots?: boolean;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** کد هگز پس‌زمینهٔ سفارشی (سازگاری با صفحه‌های Round J) */
  bgCustom?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

/** منبع داده اسلایدر؛ یک درخواست، چون json-server مسیرهای تودرتو را سرو نمی‌کند */
const HERO_URL = "http://localhost:4000/hero";

// این‌ها فقط «حالت اولیه و جایگزین» هستند: تا وقتی پاسخ سرور نرسیده یا سرور خاموش است،
// اسلایدر هرگز خالی نمی‌ماند (ادیتور و فروشگاه همیشه چیزی برای نمایش دارند).
const SAMPLE_SLIDES: HeroSlide[] = [
  {
    layout: "product",
    title: "پنل‌های LED هوشمند",
    subtitle: "نورپردازی RGB با کنترل موبایل؛ برای اتاق گیم، استودیو و دکور خانه",
    buttonText: "مشاهده پنل‌ها",
    link: "category/lighting",
    image: "https://mosalasmarket.com/upload/image/2025/1756164175.webp",
    tone: "violet",
  },
  {
    layout: "banner",
    title: "زیبایی به سبک خودت",
    subtitle: "",
    buttonText: "",
    link: "category/personal",
    image: "https://mosalasmarket.com/upload/image/2024/1724627816.webp",
    tone: "zinc",
  },
  {
    layout: "product",
    title: "سرما که رسید، آماده‌اید؟",
    subtitle: "بخاری و اجاق دوکاره، کتری برقی و هر چیزی برای زمستانی گرم",
    buttonText: "خرید سرمایشی و گرمایشی",
    link: "category/climate",
    image: "https://mosalasmarket.com/upload/image/2025/1739442895.webp",
    tone: "amber",
  },
  {
    layout: "product",
    title: "ماساژور تفنگی بلوآیدیا",
    subtitle: "۸ سطح سرعت، ۴ سری ماساژ و شارژ Type-C؛ ریکاوری بعد از ورزش",
    buttonText: "مشاهده محصول",
    link: "product/177",
    image: "https://mosalasmarket.com/upload/image/2026/1791229070.webp",
    tone: "sky",
  },
];

const SAMPLE_SIDE_CARDS: SideCard[] = [
  {
    title: "بخور سرد ماتسو",
    subtitle: "هوای مرطوب برای خواب راحت",
    link: "category/health",
    image: "https://mosalasmarket.com/upload/image/2026/1789245170.webp",
    tone: "emerald",
  },
  {
    title: "بوکس موزیکال",
    subtitle: "۱۰٪ تخفیف ویژه",
    link: "product/178",
    image: "https://mosalasmarket.com/upload/image/2026/1791380298.webp",
    tone: "rose",
  },
];

const heightMap = {
  small: "h-[180px] sm:h-[220px] lg:h-[260px]",
  medium: "h-[180px] sm:h-[280px] lg:h-[340px]",
  large: "h-[220px] sm:h-[340px] lg:h-[420px]",
} as const;

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
  custom: "",
} as const;

const isTone = (value: unknown): value is Tone => typeof value === "string" && value in tones;
const str = (value: unknown) => (typeof value === "string" ? value : "");

/**
 * پاسخ json-server را به شکل امن به HeroSlide تبدیل می‌کند.
 * فیلدهای اضافه (مثل id) نادیده گرفته می‌شوند و اسلاید بدون تصویر حذف می‌شود.
 */
function toSlide(raw: unknown): HeroSlide | null {
  if (!raw || typeof raw !== "object") return null;
  const s = raw as Record<string, unknown>;
  const image = str(s.image).trim();
  if (!image) return null;
  return {
    layout: s.layout === "banner" ? "banner" : "product",
    title: str(s.title),
    subtitle: str(s.subtitle),
    buttonText: str(s.buttonText),
    link: str(s.link),
    image,
    tone: isTone(s.tone) ? s.tone : "rose",
  };
}

function toCard(raw: unknown): SideCard | null {
  if (!raw || typeof raw !== "object") return null;
  const c = raw as Record<string, unknown>;
  const image = str(c.image).trim();
  if (!image) return null;
  return {
    title: str(c.title),
    subtitle: str(c.subtitle),
    link: str(c.link),
    image,
    tone: isTone(c.tone) ? c.tone : "sky",
  };
}

function toSlides(raw: unknown): HeroSlide[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(toSlide).filter((slide): slide is HeroSlide => slide !== null);
}

function toCards(raw: unknown): SideCard[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(toCard).filter((card): card is SideCard => card !== null);
}

function Slide({ slide, href, active }: { slide: HeroSlide; href: string; active: boolean }) {
  if (slide.layout === "banner") {
    return (
      <Link href={href} tabIndex={active ? 0 : -1} className="block size-full">
        {slide.image ? (
          <img src={slide.image} alt={slide.title} className="size-full object-cover" />
        ) : (
          <div className="size-full bg-zinc-200" />
        )}
      </Link>
    );
  }

  return (
    <div className={cn("flex size-full items-center gap-4 px-6 sm:px-12", tones[slide.tone])}>
      <div className="flex max-w-md flex-1 flex-col items-start gap-2 sm:gap-4">
        <h2 className="text-lg leading-snug font-black sm:text-3xl lg:text-4xl">{slide.title}</h2>
        <p className="line-clamp-2 text-xs leading-6 opacity-70 sm:text-base sm:leading-7">{slide.subtitle}</p>
        {slide.buttonText ? (
          <Link
            href={href}
            tabIndex={active ? 0 : -1}
            className="mt-1 rounded-xl bg-brand px-4 py-2 text-xs font-bold text-on-brand shadow-sm shadow-brand/30 transition hover:brightness-110 sm:px-6 sm:py-3 sm:text-sm"
          >
            {slide.buttonText}
          </Link>
        ) : null}
      </div>
      {slide.image ? (
        <img
          src={slide.image}
          alt=""
          className="h-[80%] w-2/5 max-w-[340px] object-contain mix-blend-multiply"
        />
      ) : null}
    </div>
  );
}

export const HeroSlider = ({
  interval = 6,
  size = "medium",
  radius = "lg",
  radiusCustom,
  showSideCards = true,
  showDots = true,
  background = "none",
  bgCustom,
  font,
  weight,
}: HeroSliderProps) => {
  const { basePath } = useStore();
  const [slides, setSlides] = useState<HeroSlide[]>(SAMPLE_SLIDES);
  const [sideCards, setSideCards] = useState<SideCard[]>(SAMPLE_SIDE_CARDS);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const current = count ? index % count : 0;

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const load = async () => {
      try {
        const res = await fetch(HERO_URL, { signal: controller.signal, cache: "no-store" });
        if (!res.ok) return;
        const raw: unknown = await res.json();
        const body = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
        const nextSlides = toSlides(body.slides);
        const nextCards = toCards(body.side_cards);
        if (!active) return;
        // اسلایدها فقط وقتی جایگزین می‌شوند که لیست معتبر و غیرخالی باشد
        if (nextSlides.length) setSlides(nextSlides);
        // کارت‌های کناری با پاسخ سالم جایگزین می‌شوند (حتی اگر خالی باشند)
        setSideCards(nextCards);
      } catch {
        // json-server خاموش است یا درخواست لغو شد؛ نمونه‌های پیش‌فرض سر جای خود می‌مانند
      }
    };

    void load();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (count < 2 || paused || !interval) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), interval * 1000);
    return () => clearInterval(id);
  }, [count, paused, interval]);

  if (!count) return <></>;

  const go = (step: number) => setIndex((current + step + count) % count);

  const heightClass = heightMap[size] ?? heightMap.medium;
  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;
  const radiusStyle = customRadius(radius, radiusCustom);
  /**
   * ستون کناری فقط وقتی در شبکه هست که واقعاً کارتی رندر شود؛ وگرنه ستون ۳۰۰px
   * خالی می‌ماند و اسلایدر با یک شکاف بی‌دلیل باریک می‌شود (حالت `showSideCards: false`).
   */
  const hasSideCards = Boolean(showSideCards && sideCards.length);
  /** با پس‌زمینه، بلاک قاب می‌گیرد تا زمینهٔ بیرونی و اسلایدها به هم نچسبند */
  const framed = background !== "none";

  return (
    <section
      dir="rtl"
      className={cn(
        "my-4 grid gap-3",
        hasSideCards ? "lg:grid-cols-[minmax(0,1fr)_300px]" : "grid-cols-1",
        framed && "rounded-3xl p-4",
        toneBgClass(background)
      )}
      style={{ ...customBg(background, bgCustom), ...fontStyle(font, weight) }}
    >
      <div
        className={cn(
          "group relative overflow-hidden bg-zinc-200",
          heightClass,
          radiusClass
        )}
        style={radiusStyle}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
      >
        <div
          className="flex size-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${current * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className="size-full shrink-0"
              aria-hidden={i !== current}
              aria-roledescription="slide"
            >
              <Slide slide={slide} href={resolveHref(basePath, slide.link)} active={i === current} />
            </div>
          ))}
        </div>

        {count > 1 ? (
          <>
            {showDots ? (
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`اسلاید ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === current ? "w-6 bg-brand" : "w-1.5 bg-zinc-900/20"
                    )}
                  />
                ))}
              </div>
            ) : null}
            <div className="absolute bottom-3 left-4 hidden gap-1.5 opacity-0 transition group-hover:opacity-100 sm:flex">
              <button type="button" aria-label="اسلاید قبلی" onClick={() => go(-1)} className="grid size-9 place-items-center rounded-full bg-white/90 text-zinc-700 shadow">
                <ChevronRight className="size-5" />
              </button>
              <button type="button" aria-label="اسلاید بعدی" onClick={() => go(1)} className="grid size-9 place-items-center rounded-full bg-white/90 text-zinc-700 shadow">
                <ChevronLeft className="size-5" />
              </button>
            </div>
          </>
        ) : null}
      </div>

      {hasSideCards ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:grid-rows-2">
          {sideCards.slice(0, 2).map((card, i) => (
            <Link
              key={i}
              href={resolveHref(basePath, card.link)}
              className={cn(
                "group/side relative flex h-28 items-center overflow-hidden p-4 sm:h-36 lg:h-auto",
                radiusClass,
                tones[card.tone]
              )}
              style={radiusStyle}
            >
              <div className="relative z-10 flex max-w-[60%] flex-col gap-1">
                <span className="text-sm font-black sm:text-base">{card.title}</span>
                <span className="text-[11px] opacity-70 sm:text-xs">{card.subtitle}</span>
              </div>
              {card.image ? (
                <img
                  src={card.image}
                  alt=""
                  className="absolute -left-2 bottom-0 h-[90%] w-1/2 object-contain mix-blend-multiply transition duration-300 group-hover/side:scale-105"
                />
              ) : (
                <div className="absolute -left-2 bottom-0 h-[90%] w-1/2 rounded-2xl bg-zinc-200/70" />
              )}
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
};
