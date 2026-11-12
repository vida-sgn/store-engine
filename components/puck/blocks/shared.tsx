"use client";

import { useState, type CSSProperties, type ReactElement } from "react";
import type { CustomFieldRender } from "@measured/puck";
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
export const toneBgClass = (background: unknown) =>
  !isTone(background)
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
 * از Round L مقدار هگز سفارشی هم به این تابع می‌رسد؛ چون تن نیست `null` برمی‌گردد
 * و بلاک همان کلاس‌های پیش‌فرض خودش را می‌گیرد. رنگ واقعی در آن حالت با استایل
 * درون‌خطی (`customBg`) اعمال می‌شود، پس هیچ کلاس نامعتبری تولید نمی‌شود.
 *
 * الگوی مصرف:
 *   const surf = toneSurface(background);
 *   <section className={cn("...", surf ? surf.bg : "bg-surface", surf ? surf.base : "text-ink")}>
 */
export function toneSurface(background: unknown): ToneSurface | null {
  if (!isTone(background)) return null;
  return { bg: toneBg[background], ...toneInk[background] };
}


/* ==========================================================================
   رنگ و اندازه: یک مقدار، دو حالت (پریست یا سفارشی)
   --------------------------------------------------------------------------
   هر خصوصیت ظاهری (رنگ، گردی، فاصله، پدینگ) فقط یک prop و یک فیلد دارد. مقدار
   می‌تواند یکی از پریست‌ها باشد یا مقدار سفارشی (هگز برای رنگ، عدد پیکسلی برای
   اندازه). فیلد مشترک `colorField` / `pxField` هر دو کنترل را با هم نشان می‌دهد،
   پس دیگر به فیلد همراه و `resolveFields` نیازی نیست.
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
 * استایل درون‌خطی رنگ سفارشی.
 *
 * از Round L مقدار خودِ prop می‌تواند هگز باشد (`background: "#fdf2f8"`)، پس
 * اول همان بررسی می‌شود. امضای قدیمی دو‌آرگومانی (`mode === "custom"` + هگز
 * همراه) هم دست‌نخورده کار می‌کند تا صفحه‌هایی که در Round J ساخته شده‌اند
 * همان‌طور رندر شوند. برای پریست‌ها `undefined` برمی‌گردد و کلاس‌های قبلی
 * دقیقاً همان‌طور که بودند می‌مانند.
 */
export const customBg = (mode: unknown, custom?: unknown): CSSProperties | undefined => {
  const hex = isHexColor(mode) ? mode : mode === CUSTOM_VALUE && isHexColor(custom) ? custom : null;
  return hex ? { backgroundColor: hex, color: contrastInk(hex) } : undefined;
};

/** عدد سفارشی از مقدار یکپارچه (عدد) یا امضای قدیمی (حالت `custom` + همراه) */
const customPx = (mode: unknown, custom: unknown, max: number): number | null => {
  if (typeof mode === "number") return pxOrNull(mode, max);
  if (mode === CUSTOM_VALUE) return pxOrNull(custom, max);
  return null;
};

export const customRadius = (mode: unknown, custom?: unknown): CSSProperties | undefined => {
  const px = customPx(mode, custom, 64);
  return px === null ? undefined : { borderRadius: `${px}px` };
};

export const customGap = (mode: unknown, custom?: unknown): CSSProperties | undefined => {
  const px = customPx(mode, custom, 64);
  return px === null ? undefined : { gap: `${px}px` };
};

export const customPadding = (mode: unknown, custom?: unknown): CSSProperties | undefined => {
  const px = customPx(mode, custom, 160);
  return px === null ? undefined : { padding: `${px}px` };
};

/** مقدار معتبر `bgCustom` یا undefined؛ برای نرمال‌سازی در resolveData */
export const customBgValue = (mode: unknown, custom: unknown): string | undefined =>
  mode === CUSTOM_VALUE && isHexColor(custom) ? custom.toLowerCase() : undefined;

/**
 * کلیدهای تن‌های پالت، برای ساخت فهرست پریست‌های مجاز در resolveData
 * (`none` همیشه جداگانه اضافه می‌شود).
 */
export const toneKeys = Object.keys(toneBg) as Tone[];

/** عدد سفارشی معتبر یا undefined (سازگاری با resolveData قدیمی) */
export const customPxValue = (mode: unknown, custom: unknown, max = 64): number | undefined =>
  mode === CUSTOM_VALUE ? (pxOrNull(custom, max) ?? undefined) : undefined;

/* ==========================================================================
   Round L — کنترل یکپارچهٔ «پریست + سفارشی» در یک فیلد
   --------------------------------------------------------------------------
   مشکل Round J: انتخاب «سفارشی…» به سه چیز هم‌زمان تکیه می‌کرد — یک فیلد همراه
   جداگانه، `resolveFields` برای جایگزینی آن، و CSS `:has([data-field-void])`
   برای پنهان‌کردنش. اگر یکی از این سه ناهم‌گام می‌شد، فیلد رنگ/عدد یا هرگز
   دیده نمی‌شد یا مقدارش ذخیره نمی‌شد.

   راه‌حل: هر خصوصیت فقط **یک** فیلد است و همان فیلد هم سلکت را می‌سازد و هم
   سواچ/ورودی عدد را. مقدار ذخیره‌شده یک چیز است:
     - رنگ:  `"none"` | `"rose"` | … | `"#rrggbb"`
     - اندازه: `"md"` | … | عدد پیکسلی
   پس نه فیلد همراهی هست، نه `resolveFields`، نه قاعدهٔ CSS پنهان‌سازی. انتخاب
   «سفارشی…» بی‌درنگ یک مقدار پیش‌فرض می‌نویسد تا کنترل سفارشی همان لحظه ظاهر شود.
   ========================================================================== */

export type ColorPreset = { label: string; value: string };
export type PxPreset = { label: string; value: string };

/**
 * رنگ شروعِ حالت سفارشی برای هر پریست. با این کار عوض‌کردن سلکت از «صورتی» به
 * «سفارشی…» رنگ را ناگهان سفید نمی‌کند؛ از همان خانوادهٔ رنگی شروع می‌شود.
 */
const PRESET_HEX: Record<string, string> = {
  none: "#ffffff",
  white: "#ffffff",
  surface: "#ffffff",
  transparent: "#ffffff",
  brand: "#4f46e5",
  rose: "#fff1f2",
  sky: "#f0f9ff",
  amber: "#fffbeb",
  emerald: "#ecfdf5",
  violet: "#f5f3ff",
  zinc: "#f4f4f5",
};

/** پریست‌های مشترک رنگ پس‌زمینه (بدون رنگ + پالت) */
export const bgPresets: ColorPreset[] = [
  { label: "بدون رنگ", value: "none" },
  ...toneOptions.map((option) => ({ label: option.label, value: option.value as string })),
];

/** پریست‌های مشترک رنگ متن/خط (فقط پالت) */
export const inkPresets: ColorPreset[] = toneOptions.map((option) => ({
  label: option.label,
  value: option.value as string,
}));

/**
 * کنترل رنگ: سلکت پریست + (در حالت سفارشی) سواچ و جعبهٔ هگز، همه در یک فیلد.
 *
 * `value` می‌تواند هگز باشد؛ در آن صورت سلکت گزینهٔ «سفارشی…» را انتخاب‌شده نشان
 * می‌دهد. متن هگز فقط وقتی commit می‌شود که شش‌رقمی معتبر باشد، پس تایپ نیمه‌کاره
 * مقدار بلاک را خراب نمی‌کند.
 */
function ColorModeControl({
  value,
  onChange,
  presets,
  id,
  label,
}: {
  value?: unknown;
  onChange: (next: string) => void;
  presets: readonly ColorPreset[];
  id?: string;
  label: string;
}) {
  const raw = typeof value === "string" ? value : "";
  const custom = isHexColor(raw);
  const mode = custom
    ? CUSTOM_VALUE
    : presets.some((preset) => preset.value === raw)
      ? raw
      : (presets[0]?.value ?? "none");
  /** متن در حال تایپ؛ `null` یعنی «همان مقدار prop» (بدون useEffect و رندر آبشاری) */
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? (custom ? raw.toLowerCase() : "");

  const commit = (next: string) => {
    if (isHexColor(next)) onChange(next.toLowerCase());
  };

  return (
    <div data-color-mode className="flex w-full flex-col gap-1.5">
      {/*
        Puck برای فیلد `custom` هیچ لیبلی رندر نمی‌کند (برخلاف سلکت‌های معمولی)،
        پس عنوان فیلد را خودمان می‌گذاریم؛ وگرنه ردیف در پنل بی‌نام می‌ماند.
      */}
      <span data-color-label className="text-[12px] leading-4 font-medium text-zinc-400">
        {label}
      </span>
      <select
        id={id}
        value={mode}
        onChange={(event) => {
          const next = event.target.value;
          setDraft(null);
          onChange(next === CUSTOM_VALUE ? (PRESET_HEX[mode] ?? "#ffffff") : next);
        }}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2 py-1.5 text-xs text-zinc-100 outline-none focus:border-indigo-500"
      >
        {presets.map((preset) => (
          <option key={preset.value} value={preset.value}>
            {preset.label}
          </option>
        ))}
        <option value={CUSTOM_VALUE}>سفارشی…</option>
      </select>
      {custom ? (
        <div data-color-picker dir="ltr" className="flex items-center gap-2">
          <input
            type="color"
            value={raw.toLowerCase()}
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
            onChange={(event) => {
              setDraft(event.target.value);
              commit(event.target.value);
            }}
            onBlur={() => setDraft(null)}
            aria-label="کد رنگ هگز"
            spellCheck={false}
            className="h-8 w-full rounded-lg border border-zinc-600 bg-zinc-800 px-2 text-center font-mono text-xs text-zinc-100"
          />
        </div>
      ) : null}
    </div>
  );
}

/**
 * کنترل اندازه: سلکت پریست + ورودی عدد در همان فیلد. مقدار عددی یعنی «سفارشی».
 * `fallback` عددی است که با انتخاب «سفارشی…» نوشته می‌شود.
 */
function PxModeControl({
  value,
  onChange,
  presets,
  min,
  max,
  step,
  fallback,
  id,
  label,
}: {
  value?: unknown;
  onChange: (next: string | number) => void;
  presets: readonly PxPreset[];
  min: number;
  max: number;
  step: number;
  fallback: number;
  id?: string;
  label: string;
}) {
  const numeric = typeof value === "number" && Number.isFinite(value);
  const mode = numeric
    ? CUSTOM_VALUE
    : presets.some((preset) => preset.value === value)
      ? String(value)
      : (presets[0]?.value ?? "");
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div data-px-mode className="flex w-full flex-col gap-1.5">
      {/* همان دلیل ColorModeControl: فیلد custom لیبل خودکار ندارد */}
      <span data-px-label className="text-[12px] leading-4 font-medium text-zinc-400">
        {label}
      </span>
      <select
        id={id}
        value={mode}
        onChange={(event) => {
          const next = event.target.value;
          setDraft(null);
          onChange(next === CUSTOM_VALUE ? fallback : next);
        }}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-2 py-1.5 text-xs text-zinc-100 outline-none focus:border-indigo-500"
      >
        {presets.map((preset) => (
          <option key={preset.value} value={preset.value}>
            {preset.label}
          </option>
        ))}
        <option value={CUSTOM_VALUE}>سفارشی…</option>
      </select>
      {numeric ? (
        <input
          type="number"
          dir="ltr"
          min={min}
          max={max}
          step={step}
          value={draft ?? String(value)}
          onChange={(event) => {
            setDraft(event.target.value);
            const parsed = Number(event.target.value);
            if (event.target.value !== "" && Number.isFinite(parsed)) {
              onChange(Math.min(max, Math.max(min, Math.round(parsed))));
            }
          }}
          onBlur={() => setDraft(null)}
          aria-label="مقدار سفارشی به پیکسل"
          className="h-8 w-full rounded-lg border border-zinc-600 bg-zinc-800 px-2 text-center text-xs text-zinc-100"
        />
      ) : null}
    </div>
  );
}

/**
 * فیلد رنگ یکپارچه؛ در config جای سلکت‌های قدیمی می‌نشیند.
 *
 * `render` عمداً با `CustomFieldRender` (بدون آرگومان نوع) annotate شده است:
 * Puck نوع مقدار فیلد را از پراپ کامپوننت استنتاج می‌کند و آن پراپ‌ها اتحادهای
 * باریکی مثل `"none" | Tone` هستند، در حالی که این فیلد هر رشته‌ای (پریست یا
 * هگز) را ذخیره می‌کند. بدون این annotation، `onChange` با واریانس معکوس
 * ناسازگار می‌شد.
 */
export function colorField(label: string, presets: readonly ColorPreset[] = bgPresets) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Puck نوع مقدار فیلد را از پراپ کامپوننت استنتاج می‌کند و این فیلد عمداً هر رشته‌ای را می‌پذیرد
  const render: CustomFieldRender<any> = (props): ReactElement => (
    <ColorModeControl
      value={props.value}
      onChange={props.onChange}
      id={props.id}
      presets={presets}
      label={label}
    />
  );
  return { type: "custom" as const, label, render };
}

/** فیلد اندازهٔ یکپارچه (گردی/فاصله/پدینگ) */
export function pxField(
  label: string,
  presets: readonly PxPreset[],
  options: { min?: number; max?: number; step?: number; fallback: number }
) {
  const { min = 0, max = 64, step = 1, fallback } = options;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Puck نوع مقدار فیلد را از پراپ کامپوننت استنتاج می‌کند و این فیلد عمداً هر رشته‌ای را می‌پذیرد
  const render: CustomFieldRender<any> = (props): ReactElement => (
    <PxModeControl
      value={props.value}
      onChange={props.onChange}
      id={props.id}
      presets={presets}
      min={min}
      max={max}
      step={step}
      fallback={fallback}
      label={label}
    />
  );
  return { type: "custom" as const, label, render };
}

/**
 * نرمال‌سازی رنگ در `resolveData`.
 *
 * ترتیب اولویت: هگز معتبر → پریست مجاز → (سازگاری با Round J) حالت `custom`
 * همراه مقدار هگز در فیلد همراه قدیمی → پیش‌فرض. مقدار برگشتی همیشه یکی از
 * پریست‌ها یا یک هگز کوچک‌شده است، پس رندر و کنترل پنل هم‌خوان می‌مانند.
 */
export function colorOr<T extends string>(
  value: unknown,
  presets: readonly T[],
  fallback: T,
  legacy?: unknown
): T {
  if (isHexColor(value)) return value.toLowerCase() as T;
  if (typeof value === "string" && (presets as readonly string[]).includes(value)) return value as T;
  if (value === CUSTOM_VALUE && isHexColor(legacy)) return legacy.toLowerCase() as T;
  return fallback;
}

/**
 * نرمال‌سازی اندازه در `resolveData`: عدد معتبر (کلمپ‌شده) یا پریست مجاز.
 * حالت `custom` قدیمی با مقدار عددی فیلد همراه به عدد تبدیل می‌شود.
 */
export function pxOr<T extends string>(
  value: unknown,
  presets: readonly T[],
  fallback: T,
  options: { min?: number; max?: number; legacy?: unknown } = {}
): T | number {
  const { min = 0, max = 64, legacy } = options;
  const clamp = (input: unknown) => pxOrNull(input, max);
  const fromNumber = (input: unknown) => {
    const parsed = clamp(input);
    return parsed === null ? null : Math.max(min, parsed);
  };
  if (typeof value === "number") {
    const parsed = fromNumber(value);
    if (parsed !== null) return parsed;
  }
  if (typeof value === "string" && (presets as readonly string[]).includes(value)) return value as T;
  if (value === CUSTOM_VALUE) {
    const parsed = fromNumber(legacy);
    if (parsed !== null) return parsed;
  }
  return fallback;
}

/** فیلد مشترک «رنگ پس‌زمینه»: پریست‌های پالت + سواچ رنگ سفارشی، در یک فیلد */
export const backgroundField = colorField("رنگ پس‌زمینه");

/** فیلد مشترک «رنگ متن/خط»: پریست‌های پالت + سواچ رنگ سفارشی */
export const inkField = colorField("رنگ", inkPresets);

/** استایل درون‌خطی رنگ متن سفارشی؛ برای پریست‌ها `undefined` (کلاس‌ها مثل قبل) */
export const customInk = (value: unknown): CSSProperties | undefined =>
  isHexColor(value) ? { color: value } : undefined;

/**
 * استایل درون‌خطی فونت بلاک.
 *
 * عمداً `style` است نه کلاس: افزودن کلاس به ریشهٔ بلاک تعداد «المان‌های دارای
 * کلاس» را عوض می‌کند (معیار تست رگرسیون ظاهری)، و `font-family` ارثی هم فقط روی
 * متنی اثر می‌گذارد که خودش کلاس فونت ندارد — یعنی تیترهایی که امروز
 * `font-display` دارند دست‌نخورده می‌مانند. پیش‌فرض «معمولی» چیزی برنمی‌گرداند،
 * پس صفحه‌های موجود ذره‌ای تغییر نمی‌کنند.
 *
 * فقط «تیتر تم» استایل می‌دهد و «معمولی» هیچ کلاس/استایلی اضافه نمی‌کند؛ بلاکی که
 * کلاس فونت را در ریشهٔ خود هاردکد کرده (مثل نوار متن) به‌جای این تابع از
 * `fontClassFor` با پیش‌فرض خودش استفاده می‌کند تا هر دو گزینه اثر داشته باشد.
 */
export const fontStyle = (value: unknown): CSSProperties | undefined =>
  value === "display" ? { fontFamily: "var(--font-display)" } : undefined;

/**
 * متن قابل‌ویرایش بلاک: مقدار ذخیره‌شده اگر رشته باشد (حتی خالی)، وگرنه متن
 * پیش‌فرض فعلی. صفحه‌های ذخیره‌شدهٔ قبلی این کلیدها را ندارند، پس دقیقاً همان
 * متن امروز را می‌گیرند و ظاهرشان ذره‌ای تغییر نمی‌کند.
 */
export const textOr = (value: unknown, fallback: string): string =>
  typeof value === "string" ? value : fallback;

/** فیلد متن تک‌خطی؛ کلیدهایش در تب «محتوا و منبع» دسته‌بندی می‌شوند */
export const textField = (label: string) => ({ type: "text" as const, label });

/** فیلد متن چندخطی (پاراگراف/توضیح) */
export const textAreaField = (label: string) => ({ type: "textarea" as const, label });

/** فیلد آدرس مقصد لینک؛ نسبی یا مطلق (resolveHref آن را کامل می‌کند) */
export const linkField = (label = "لینک") => ({ type: "text" as const, label });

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

/**
 * کلاس گردی برای پریست‌ها. برای عدد سفارشی رشتهٔ خالی برمی‌گردد چون گردی از
 * استایل درون‌خطی (`customRadius`) می‌آید — همان الگوی کلید `custom` قدیمی.
 */
export const radiusClassFor = (value: unknown): string =>
  typeof value === "string" && value in radiusClass ? radiusClass[value as RadiusToken] : "";

/** فونت امن برای هر مقدار ذخیره‌شده؛ ناشناخته = فونت معمولی */
export const fontClassFor = (value: unknown): string =>
  value === "display" ? sectionFontClass.display : sectionFontClass.sans;

/**
 * کلاس متناظر یک پریست از هر جدول کلاس (گردی، فاصله، پدینگ).
 * مقدار عددی یعنی «سفارشی» و کلاس ندارد؛ استایلش درون‌خطی می‌آید.
 */
export const pxClassFor = <T extends Record<string, string>>(map: T, value: unknown): string =>
  typeof value === "string" && value in map ? map[value] : "";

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
 * فیلد مشترک فونت؛ در «استایل» هر بلاک متنی تکرار می‌شود.
 *
 * `select` است نه `radio`: سه جعبهٔ رادیویی روی هم، پنل تنظیمات را برای یک انتخاب
 * دوگزینه‌ای بی‌دلیل بلند می‌کرد. مقدار ذخیره‌شده `sans|display` است و پیش‌فرض
 * هر بلاک همان چیزی است که امروز رندر می‌شود، پس ظاهر صفحه‌های قدیمی عوض نمی‌شود.
 */
export const sectionFontField = {
  type: "select" as const,
  label: "فونت",
  options: [
    { label: "معمولی", value: "sans" as const },
    { label: "تیتر تم", value: "display" as const },
  ],
};

/** نام کوتاه‌تر برای فیلد فونت در بلاک‌های عمومی */
export const fontField = sectionFontField;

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
