"use client";

import { useState, type CSSProperties } from "react";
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


/* ==========================================================================
   حالت دوگانهٔ کنترل‌های استایل: پریست + مقدار سفارشی
   --------------------------------------------------------------------------
   الگوی مشترک همهٔ خصوصیات (رنگ، گردی، فاصله، پدینگ): یک سلکت که گزینهٔ آخرش
   «سفارشی…» است و کنارش یک فیلد همراه (`bgCustom` / `radiusCustom` / …) که فقط
   وقتی حالت روی `custom` است دیده می‌شود. مقدار همراه در همان آبجکت props بلاک
   ذخیره می‌شود، پس مستقیم در JSON صفحه و فایل دیتابیس می‌نشیند.
   ========================================================================== */

export const CUSTOM_VALUE = "custom" as const;

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

/** آیا این رشته یک هگز شش‌رقمی معتبر است؟ تنها شکل مجاز رنگ سفارشی */
export const isHexColor = (value: unknown): value is string =>
  typeof value === "string" && HEX_COLOR.test(value);

/**
 * روشنایی نسبی (WCAG) و انتخاب رنگ متن خوانا برای هگز دلخواه.
 * آستانهٔ ۰٫۴۵ عمداً انتخاب شده تا رنگ‌های متوسط مثل `#7c3aed` متن سفید بگیرند.
 */
export function contrastInk(hex: string): "#ffffff" | "#18181b" {
  const channel = (offset: number) => {
    const value = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
  return luminance < 0.45 ? "#ffffff" : "#18181b";
}

/** عدد پیکسلی سالم در بازهٔ ۰..max؛ هر چیز دیگر null (یعنی «سفارشی معتبر نیست») */
export const pxOrNull = (value: unknown, max = 64): number | null => {
  const parsed = typeof value === "number" ? value : Number.parseFloat(String(value ?? ""));
  if (!Number.isFinite(parsed)) return null;
  return Math.min(max, Math.max(0, Math.round(parsed)));
};

/**
 * استایل درون‌خطی رنگ سفارشی. برای همهٔ حالت‌های پریست `undefined` برمی‌گردد،
 * پس کلاس‌های قبلی دقیقاً همان‌طور که بودند رندر می‌شوند (سازگاری کامل با
 * صفحه‌های ذخیره‌شده). اگر حالت `custom` باشد ولی هگز معتبر نباشد هم `undefined`
 * است تا بلاک بی‌صدا به همان پریست پیش‌فرض برگردد.
 */
export const customBg = (mode: unknown, custom: unknown): CSSProperties | undefined =>
  mode === CUSTOM_VALUE && isHexColor(custom)
    ? { backgroundColor: custom, color: contrastInk(custom) }
    : undefined;

export const customRadius = (mode: unknown, custom: unknown): CSSProperties | undefined => {
  if (mode !== CUSTOM_VALUE) return undefined;
  const px = pxOrNull(custom);
  return px === null ? undefined : { borderRadius: `${px}px` };
};

export const customGap = (mode: unknown, custom: unknown): CSSProperties | undefined => {
  if (mode !== CUSTOM_VALUE) return undefined;
  const px = pxOrNull(custom);
  return px === null ? undefined : { gap: `${px}px` };
};

export const customPadding = (mode: unknown, custom: unknown): CSSProperties | undefined => {
  if (mode !== CUSTOM_VALUE) return undefined;
  const px = pxOrNull(custom, 160);
  return px === null ? undefined : { padding: `${px}px` };
};

/** مقدار معتبر `bgCustom` یا undefined؛ برای نرمال‌سازی در resolveData */
export const customBgValue = (mode: unknown, custom: unknown): string | undefined =>
  mode === CUSTOM_VALUE && isHexColor(custom) ? custom.toLowerCase() : undefined;

/**
 * حالت رنگ پس‌زمینه پس از نرمال‌سازی: یکی از پریست‌های مجاز، یا `custom`.
 *
 * نکتهٔ مهم: `custom` را بی‌قید نگه می‌داریم. اگر این‌جا به‌خاطر نبودِ هگز
 * معتبر به پریست برمی‌گشتیم، کاربر هرگز نمی‌توانست وارد حالت سفارشی شود
 * (بلافاصله بعد از انتخاب «سفارشی…» سلکت به مقدار قبلی برمی‌گشت). اعتبارسنجی
 * مقدار در زمان رندر انجام می‌شود: `customBg` برای هگز نامعتبر `undefined`
 * برمی‌گرداند، یعنی همان ظاهر پریست پیش‌فرض، بدون خطا.
 */
export const bgModeWithPresets = <T extends string>(
  value: unknown,
  custom: unknown,
  presets: readonly T[],
  fallback: T
): T | typeof CUSTOM_VALUE =>
  value === CUSTOM_VALUE
    ? CUSTOM_VALUE
    : typeof value === "string" && (presets as readonly string[]).includes(value)
      ? (value as T)
      : fallback;

/** کلیدهای تن‌های پالت، برای ساخت فهرست پریست‌های مجاز در resolveData */
export const toneKeys = Object.keys(toneBg) as Tone[];

/** عدد سفارشی معتبر یا undefined (برای radiusCustom / gapCustom / paddingCustom) */
export const customPxValue = (mode: unknown, custom: unknown, max = 64): number | undefined =>
  mode === CUSTOM_VALUE ? (pxOrNull(custom, max) ?? undefined) : undefined;

/**
 * فیلد «تهی» که جای فیلد همراه می‌نشیند وقتی حالتش سفارشی نیست.
 *
 * چرا حذف نمی‌کنیم؟ پنل تنظیمات (Round I) ردیف‌ها را بر اساس شماره به کلیدهای
 * `fields` نسبت می‌دهد تا تب‌ها را فیلتر کند؛ اگر تعداد ردیف‌ها با تعداد کلیدها
 * یکی نباشد، هیچ ردیفی علامت نمی‌خورد و تب‌ها از کار می‌افتند. این فیلد همان
 * جایگاه را نگه می‌دارد و با CSS (`:has([data-field-void])`) پنهان می‌شود.
 */
const voidField = {
  type: "custom" as const,
  label: "",
  render: () => <span data-field-void />,
};

/**
 * فیلدهای همراه فقط وقتی دیده می‌شوند که حالتشان `custom` باشد؛ در بقیهٔ حالت‌ها
 * جایشان را فیلد تهی می‌گیرد تا ترتیب و تعداد کلیدها ثابت بماند.
 *
 * @param pairs سه‌گانه‌های [نام فیلد همراه، نام فیلد حالت، خودِ فیلد اصلی]
 */
export function customFieldsFor<F extends Record<string, unknown>>(
  fields: F,
  props: Record<string, unknown>,
  pairs: [customKey: string, modeKey: string, original: unknown][]
): F {
  const next: Record<string, unknown> = { ...fields };
  for (const [customKey, modeKey, original] of pairs) {
    // بی‌قید و شرط می‌نویسیم: `params.fields` ممکن است نتیجهٔ رزولووی قبلی باشد
    // (یعنی همان فیلد تهی)، پس نمی‌توان به محتوای فعلی‌اش تکیه کرد.
    next[customKey] = props[modeKey] === CUSTOM_VALUE ? original : voidField;
  }
  return next as F;
}

/**
 * فیلد رنگ سفارشی: سواچ `<input type="color">` + جعبهٔ متن هگز، هر دو یک مقدار
 * را می‌خوانند و می‌نویسند. متن فقط وقتی commit می‌شود که هگز کامل و معتبر باشد،
 * پس تایپ نیمه‌کاره مقدار بلاک را خراب نمی‌کند.
 */
export function ColorPickerField({
  value,
  onChange,
  name,
}: {
  value?: unknown;
  onChange: (next: string) => void;
  name?: string;
}) {
  const current = isHexColor(value) ? value.toLowerCase() : "#ffffff";
  /**
   * متن در حال تایپ؛ `null` یعنی «همان مقدار prop». به‌جای sync کردن با
   * `useEffect` (که رندر آبشاری می‌سازد) مقدار نمایشی را مشتق می‌کنیم:
   * `draft ?? current`. با commit موفق یا blur، draft پاک می‌شود.
   */
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? current;

  const commit = (next: string) => {
    if (isHexColor(next)) onChange(next.toLowerCase());
  };

  return (
    <div data-color-picker dir="ltr" className="flex items-center gap-2">
      <input
        type="color"
        value={current}
        onChange={(event) => {
          setDraft(null);
          commit(event.target.value);
        }}
        aria-label="انتخاب رنگ"
        className="h-8 w-8 shrink-0 cursor-pointer rounded-lg border border-zinc-600 bg-zinc-800 p-0.5"
      />
      <input
        type="text"
        dir="ltr"
        value={text}
        name={name}
        onChange={(event) => {
          setDraft(event.target.value);
          commit(event.target.value);
        }}
        onBlur={() => setDraft(null)}
        aria-label="کد رنگ هگز"
        spellCheck={false}
        className="h-8 w-28 rounded-lg border border-zinc-600 bg-zinc-800 px-2 text-center font-mono text-xs text-zinc-100"
      />
    </div>
  );
}

/** فیلدهای همراه؛ در config کنار هر فیلد حالت قرار می‌گیرند */
export const bgCustomField = {
  type: "custom" as const,
  label: "رنگ سفارشی",
  render: ColorPickerField,
};

export const radiusCustomField = {
  type: "number" as const,
  label: "گردی سفارشی (px)",
  min: 0,
  max: 64,
  step: 1,
};

export const gapCustomField = {
  type: "number" as const,
  label: "فاصله سفارشی (px)",
  min: 0,
  max: 64,
  step: 2,
};

export const paddingCustomField = {
  type: "number" as const,
  label: "پدینگ سفارشی (px)",
  min: 0,
  max: 160,
  step: 4,
};

/** فیلد مشترک «رنگ پس‌زمینه»؛ فقط پریست‌های پالت (بلاک‌هایی که هنوز سفارشی را رندر نمی‌کنند) */
export const backgroundField = {
  type: "select" as const,
  label: "رنگ پس‌زمینه",
  options: [{ label: "بدون رنگ", value: "none" as const }, ...toneOptions],
};

/**
 * همان فیلد + گزینهٔ «سفارشی…».
 * فقط بلاک‌هایی از این استفاده می‌کنند که فیلد همراه `bgCustom` و رندر
 * `customBg(...)` را هم دارند؛ وگرنه کاربر گزینه‌ای می‌دید که هیچ اثری ندارد.
 */
export const backgroundFieldCustom = {
  type: "select" as const,
  label: "رنگ پس‌زمینه",
  options: [
    { label: "بدون رنگ", value: "none" as const },
    ...toneOptions,
    { label: "سفارشی…", value: CUSTOM_VALUE },
  ],
};

/**
 * استایل کارت محصول داخل بلاک‌های ویترین.
 * `theme` همان رفتار امروز است (کارت تم فعال)، بقیه ظاهر کارت را مستقل از تم عوض می‌کنند.
 */
export type ProductCardVariant = "theme" | "classic" | "minimal" | "bordered";

/** فیلد مشترک «استایل کارت محصول» برای RelatedProducts / ProductGrid / ProductCarousel */
export const cardVariantField = {
  type: "select" as const,
  label: "استایل کارت محصول",
  options: [
    { label: "پیش‌فرض تم فعال", value: "theme" as const },
    { label: "کلاسیک فروشگاهی", value: "classic" as const },
    { label: "مینیمال بدون کادر", value: "minimal" as const },
    { label: "کادردار برجسته", value: "bordered" as const },
  ],
};

/** فیلد مشترک «چیدمان نمایش»: ریل افقی یا شبکهٔ چندستونه */
export const layoutField = {
  type: "radio" as const,
  label: "چیدمان نمایش",
  options: [
    { label: "اسکرولی", value: "scroll" as const },
    { label: "شبکه‌ای", value: "grid" as const },
  ],
};

/**
 * مقیاس مشترک گردی گوشه‌ها برای بلاک‌های تم.
 * کلاس‌ها همه لیترال‌اند (نام کلاس هرگز در زمان اجرا ساخته نمی‌شود).
 * کلید `custom` عمداً کلاس خالی دارد: رنگ/گردی سفارشی با استایل درون‌خطی می‌آید.
 */
export const radiusClass = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
  xl: "rounded-[2rem]",
  custom: "",
} as const;

export type RadiusToken = keyof typeof radiusClass;

export const radiusField = {
  type: "radio" as const,
  label: "گردی گوشه‌ها",
  options: [
    { label: "متوسط", value: "md" as const },
    { label: "زیاد", value: "lg" as const },
    { label: "خیلی زیاد", value: "xl" as const },
    { label: "سفارشی…", value: CUSTOM_VALUE },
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
