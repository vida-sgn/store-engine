"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductSource } from "@/lib/catalog";

/** تم‌های رنگی روشن برای بنرها؛ تصویر محصول با mix-blend-multiply روی آن‌ها بی‌زمینه دیده می‌شود */
export const tones = {
  rose: "bg-rose-50 text-rose-950",
  sky: "bg-sky-50 text-sky-950",
  amber: "bg-amber-50 text-amber-950",
  emerald: "bg-emerald-50 text-emerald-950",
  violet: "bg-violet-50 text-violet-950",
  zinc: "bg-zinc-100 text-zinc-900",
} as const;

export type Tone = keyof typeof tones;

export const toneOptions: { label: string; value: Tone }[] = [
  { label: "صورتی", value: "rose" },
  { label: "آبی", value: "sky" },
  { label: "کهربایی", value: "amber" },
  { label: "سبز", value: "emerald" },
  { label: "بنفش", value: "violet" },
  { label: "خاکستری", value: "zinc" },
];

/**
 * از پالت مشترک فقط کلاس پس‌زمینه را برمی‌داریم (همان الگوی `bgClass` کانتینر).
 * «بدون رنگ» رشتهٔ خالی می‌دهد، پس بلاک دقیقاً مثل قبل رندر می‌شود.
 * کلاس‌ها همه لیترال‌اند تا Tailwind واقعاً تولیدشان کند.
 *
 * ⚠️ فقط وقتی از این تابع استفاده کنید که بلاک رنگ متن خودش را صریح و تیره تعیین می‌کند
 * (مثل ArchHero و BundleCard). برای بقیه `toneSurface` را ببینید: پس‌زمینهٔ روشن بدون
 * عوض‌شدن رنگ متن، متن را ناخوانا می‌کند.
 */
export const toneBgClass = (background: Tone | "none" | undefined) =>
  !background || background === "none"
    ? ""
    : tones[background]
        .split(" ")
        .filter((c) => c.startsWith("bg-"))
        .join(" ");

/** کلاس پس‌زمینهٔ هر تن؛ لیترال و مستقل تا هیچ کلاسی در زمان اجرا ساخته نشود */
export const toneBg = {
  rose: "bg-rose-50",
  sky: "bg-sky-50",
  amber: "bg-amber-50",
  emerald: "bg-emerald-50",
  violet: "bg-violet-50",
  zinc: "bg-zinc-100",
} as const;

/**
 * رنگ متنِ هم‌خانوادهٔ هر تن روی همان پس‌زمینهٔ روشن.
 * پایه/کم‌رنگ/تأکید هر سه ≥ ۴٫۵ روی `bg-*-50` و `bg-zinc-100` هستند.
 */
export const toneInk = {
  rose: { base: "text-rose-950", muted: "text-rose-800", accent: "text-rose-700" },
  sky: { base: "text-sky-950", muted: "text-sky-800", accent: "text-sky-700" },
  amber: { base: "text-amber-950", muted: "text-amber-800", accent: "text-amber-700" },
  emerald: { base: "text-emerald-950", muted: "text-emerald-800", accent: "text-emerald-700" },
  violet: { base: "text-violet-950", muted: "text-violet-800", accent: "text-violet-700" },
  zinc: { base: "text-zinc-900", muted: "text-zinc-700", accent: "text-zinc-800" },
} as const;

export type ToneSurface = { bg: string; base: string; muted: string; accent: string };

/** آیا این مقدار یکی از تن‌های پالت است؟ (برای بلاک‌هایی که گزینه‌های اضافه مثل white/surface دارند) */
export function isTone(value: unknown): value is Tone {
  return typeof value === "string" && value in toneBg;
}

/**
 * سطح رنگی یک بلاک: پس‌زمینه و رنگ متن همیشه با هم عوض می‌شوند.
 * «بدون رنگ» → null تا بلاک دقیقاً مثل قبل (رنگ خودش) رندر شود.
 *
 * الگوی مصرف:
 *   const surf = toneSurface(background);
 *   <section className={cn("...", surf ? surf.bg : "bg-surface", surf ? surf.base : "text-ink")}>
 */
export function toneSurface(background: Tone | "none" | undefined): ToneSurface | null {
  if (!background || background === "none") return null;
  return { bg: toneBg[background], ...toneInk[background] };
}


/** فیلد مشترک «رنگ پس‌زمینه» برای بلاک‌هایی که تنظیم پس‌زمینه نداشتند */
export const backgroundField = {
  type: "select" as const,
  label: "رنگ پس‌زمینه",
  options: [{ label: "بدون رنگ", value: "none" as const }, ...toneOptions],
};

/**
 * مقیاس مشترک گردی گوشه‌ها برای بلاک‌های تم.
 * کلاس‌ها همه لیترال‌اند (نام کلاس هرگز در زمان اجرا ساخته نمی‌شود).
 */
export const radiusClass = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
  xl: "rounded-[2rem]",
} as const;

export type RadiusToken = keyof typeof radiusClass;

export const radiusField = {
  type: "radio" as const,
  label: "گردی گوشه‌ها",
  options: [
    { label: "متوسط", value: "md" as const },
    { label: "زیاد", value: "lg" as const },
    { label: "خیلی زیاد", value: "xl" as const },
  ],
};

/**
 * لینک‌های واردشده در ادیتور می‌توانند نسبی باشند (مثل `category/lighting`)
 * تا یک چیدمان برای هر فروشگاه و هر دامنه‌ای درست کار کند.
 */
export function resolveHref(basePath: string, link: string): string {
  if (!link) return basePath;
  if (/^(https?:|\/|#|mailto:|tel:)/.test(link)) return link;
  return `${basePath}/${link}`;
}

export function sourceHref(basePath: string, source: ProductSource): string {
  if (source.startsWith("category:")) return `${basePath}/category/${source.slice(9)}`;
  const sort = { bestsellers: "bestsellers", discounted: "discount", newest: "newest" }[source as string];
  return `${basePath}/category/all?sort=${sort ?? "newest"}`;
}

/**
 * فونت و وزن تیتر بخش‌ها؛ کلاس‌ها لیترال‌اند تا Tailwind همیشه تولیدشان کند.
 * پیش‌فرض‌ها همان چیزی است که تیتر از قبل با آن رندر می‌شد (`font-display font-black`).
 */
export const sectionFontClass = {
  sans: "font-sans",
  display: "font-display",
} as const;

export type SectionFont = keyof typeof sectionFontClass;

export const sectionWeightClass = {
  medium: "font-semibold",
  bold: "font-bold",
  black: "font-black",
} as const;

export type SectionWeight = keyof typeof sectionWeightClass;

/**
 * فیلدهای مشترک Puck برای فونت/وزن تیتر؛ در puck.config برای هر بلاک تکرار می‌شوند.
 *
 * `select` است نه `radio`: سه جعبهٔ رادیویی روی هم، پنل تنظیمات را برای یک انتخاب
 * دو/سه‌گزینه‌ای بی‌دلیل بلند می‌کرد. لیبل و گزینه‌ها عیناً همان قبلی‌اند و مقدار
 * ذخیره‌شده هم تغییر نمی‌کند (`sans|display` و `medium|bold|black`).
 */
export const sectionFontField = {
  type: "select" as const,
  label: "فونت تیتر",
  options: [
    { label: "معمولی", value: "sans" as const },
    { label: "نمایشی", value: "display" as const },
  ],
};

export const sectionWeightField = {
  type: "select" as const,
  label: "وزن تیتر",
  options: [
    { label: "متوسط", value: "medium" as const },
    { label: "پررنگ", value: "bold" as const },
    { label: "خیلی پررنگ", value: "black" as const },
  ],
};

export function SectionHeader({
  title,
  subtitle,
  href,
  linkLabel = "مشاهده همه",
  accent,
  font = "display",
  weight = "black",
}: {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  /** رنگ لینک وقتی بلاک پس‌زمینهٔ رنگی دارد (از toneSurface می‌آید) */
  accent?: string;
  /** فونت تیتر؛ پیش‌فرض همان فونت نمایشی تم است */
  font?: SectionFont;
  /** وزن تیتر؛ پیش‌فرض همان `font-black` قبلی است */
  weight?: SectionWeight;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2
          className={cn(
            "relative ps-3 text-lg before:absolute before:inset-y-1 before:right-0 before:w-1 before:rounded-full before:bg-brand md:text-xl",
            sectionFontClass[font],
            sectionWeightClass[weight]
          )}
        >
          {title}
        </h2>
        {subtitle ? <p className="mt-1 ps-3 text-xs text-zinc-600 md:text-sm">{subtitle}</p> : null}
      </div>
      {href ? (
        <Link href={href} className={cn("flex shrink-0 items-center gap-0.5 text-sm font-medium hover:underline", accent ?? "text-brand-text")}>
          {linkLabel}
          <ChevronLeft className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}
