/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { customBg, fontClassFor, isHexColor, pxClassFor, resolveHref, textOr, tones, type Tone } from "./shared";

export interface BannerItem {
  title: string;
  subtitle: string;
  link: string;
  image: string;
  tone: Tone;
}

export interface PromoBannersProps {
  /** ارجاع به گروه بنر در بک‌اند (اسلات)، نه محتوای دستی */
  bannerGroup?: BannerGroup;
  columns?: 2 | 3 | 4;
  /** رنگ کارت‌ها: پریست پالت یا کد هگز سفارشی */
  tone?: Tone | string;
  /** گردی گوشه‌ها: پریست (`md`/`lg`/`xl`) یا عدد پیکسلی سفارشی */
  radius?: string | number;
  /** متن دکمهٔ هر بنر */
  ctaText?: string;
  /** فونت متن بنرها */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

/**
 * اسلات‌های بنر. هر اسلات یک کلید در `/banners` بک‌اند است و همان‌جا اضافه می‌شود؛
 * این جدول تنها منبع گزینه‌های فیلد «گروه بنر» هم هست تا لیست پنل و رفتار رندر
 * هیچ‌وقت از هم جدا نشوند.
 *
 * `take` فقط برای زمانی است که بک‌اند آن گروه را ندارد (مثل اجرای آفلاین json-server):
 * همان داده‌های موجود انتخاب می‌شوند، پس انتخاب گروه باز هم اثر واقعی دارد.
 */
const BANNER_GROUPS = {
  top_pair: { label: "جفت بنر بالا", url: "http://localhost:4000/banners/top_pair", take: 2 },
  top_single: { label: "بنر تک تمام‌عرض", url: "http://localhost:4000/banners/top_single", take: 1 },
} as const;

export type BannerGroup = keyof typeof BANNER_GROUPS;

/** گزینه‌های فیلد Puck؛ از همان جدول بالا ساخته می‌شود */
export const bannerGroupOptions = (Object.keys(BANNER_GROUPS) as BannerGroup[]).map((value) => ({
  label: BANNER_GROUPS[value].label,
  value,
}));

/**
 * json-server نسخه ۱ کلیدهای تودرتوی یک آبجکت را مسیر نمی‌کند و /banners/top_pair را ۴۰۴ می‌دهد؛
 * در آن حالت همان گروه از منبع والد (/banners) خوانده می‌شود. هر دو روی همان پورت ۴۰۰۰ هستند.
 */
const BANNERS_ROOT = "http://localhost:4000/banners";

/** گروه را از آبجکت والد بیرون می‌کشد؛ ورودی نامعتبر → undefined */
function pickGroup(raw: unknown, group: BannerGroup): unknown {
  if (!raw || typeof raw !== "object") return undefined;
  return (raw as Record<string, unknown>)[group];
}

const SAMPLE_IMAGE = "https://mosalasmarket.com/upload/image/2025/1756164175.webp";

// این آرایه فقط «حالت اولیه و جایگزین» است: تا وقتی پاسخ سرور نرسیده یا سرور خاموش است،
// بلاک بنر هرگز خالی نمی‌ماند (ادیتور و فروشگاه همیشه چیزی برای نمایش دارند).
const SAMPLE_BANNERS: BannerItem[] = [
  {
    title: "لوازم سرمایش گرمایش",
    subtitle: "",
    link: "/cat/hvac",
    image: SAMPLE_IMAGE,
    tone: "amber",
  },
  {
    title: "لوازم سلامت و زیبایی",
    subtitle: "",
    link: "/cat/beauty",
    image: SAMPLE_IMAGE,
    tone: "amber",
  },
];

const columnsMap = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
} as const;

const radiusMap = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
} as const;

const isTone = (value: unknown): value is Tone => typeof value === "string" && value in tones;

/**
 * پاسخ json-server را به شکل امن به BannerItem تبدیل می‌کند.
 * فیلدهای اضافه‌ای مثل id و bg نادیده گرفته می‌شوند؛ bg فعلاً استفاده نمی‌شود و
 * رنگ کارت از پراپ بصری tone می‌آید.
 */
function toBanners(raw: unknown): BannerItem[] {
  if (!Array.isArray(raw)) return [];
  const out: BannerItem[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const b = item as Record<string, unknown>;
    const title = typeof b.title === "string" ? b.title : "";
    const image = typeof b.image === "string" ? b.image.trim() : "";
    // آیتم بدون تصویر (و طبعاً آیتم بدون عنوان و تصویر) قابل نمایش نیست
    if (!image) continue;
    out.push({
      title,
      subtitle: typeof b.subtitle === "string" ? b.subtitle : "",
      link: typeof b.link === "string" ? b.link : "",
      image,
      tone: isTone(b.tone) ? b.tone : "amber",
    });
  }
  return out;
}

/** بنرهای تبلیغاتی؛ داده از بک‌اند می‌آید و این بلاک فقط ظاهر را کنترل می‌کند */
export const PromoBanners = ({
  bannerGroup = "top_pair",
  columns = 2,
  tone = "amber",
  radius = "lg",
  ctaText,
  font = "sans",
  weight,
}: PromoBannersProps) => {
  const { basePath } = useStore();
  const group = BANNER_GROUPS[bannerGroup] ?? BANNER_GROUPS.top_pair;
  const url = group.url;
  // حالت اولیه هم به تعداد همان اسلات است تا رندر سرور و کلاینت یکی باشند
  const [banners, setBanners] = useState<BannerItem[]>(() => SAMPLE_BANNERS.slice(0, group.take));

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const load = async () => {
      try {
        let data: BannerItem[] = [];

        // مسیر اصلی گروه
        const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
        if (res.ok) data = toBanners(await res.json());

        // اگر مسیر گروه پاسخ نداد، همان گروه را از منبع والد بخوان
        if (!data.length) {
          const root = await fetch(BANNERS_ROOT, { signal: controller.signal, cache: "no-store" });
          if (root.ok) data = toBanners(pickGroup(await root.json(), bannerGroup));
        }

        // گروه در بک‌اند نبود: همان داده‌های موجود، به تعداد این اسلات
        if (!data.length) data = SAMPLE_BANNERS.slice(0, group.take);

        // پاسخ خالی یا نامعتبر = همان نمونه‌ها بمانند
        if (!active || !data.length) return;
        setBanners(data);
      } catch {
        // json-server خاموش است یا درخواست لغو شد؛ نمونه‌های پیش‌فرض سر جای خود می‌مانند
        if (active) setBanners(SAMPLE_BANNERS.slice(0, group.take));
      }
    };

    void load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [url, bannerGroup, group.take]);

  if (!banners.length) return <></>;

  const gridClass = columnsMap[columns] ?? columnsMap[2];
  const radiusClass = pxClassFor(radiusMap, radius) || radiusMap.lg;
  const custom = isHexColor(tone);
  const bgClass = custom ? "" : (tones[tone as Tone] ?? tones.amber);
  const CTA = textOr(ctaText, "خرید کنید");

  return (
    <section dir="rtl" className={cn("my-6 grid gap-3", gridClass, fontClassFor(font, weight))}>
      {banners.map((item, i) => (
        <Link
          key={i}
          href={resolveHref(basePath, item.link)}
          className={cn(
            "group relative flex h-36 items-center overflow-hidden p-5 sm:h-44",
            radiusClass,
            bgClass
          )}
          style={customBg(tone)}
        >
          <div className="relative z-10 flex max-w-[58%] flex-col items-start gap-1.5">
            <span className="text-base leading-snug font-black sm:text-xl">{item.title}</span>
            <span className="text-xs opacity-70 sm:text-sm">{item.subtitle}</span>
            <span className="mt-2 flex items-center gap-0.5 text-xs font-bold text-brand">
              {CTA} <ChevronLeft className="size-4 transition group-hover:-translate-x-1" />
            </span>
          </div>
          {item.image ? (
            <img
              src={item.image}
              alt=""
              loading="lazy"
              className="absolute bottom-2 left-2 h-[88%] w-[44%] object-contain mix-blend-multiply transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="absolute bottom-2 left-2 h-[88%] w-[44%] rounded-2xl bg-zinc-200/70" />
          )}
        </Link>
      ))}
    </section>
  );
};
