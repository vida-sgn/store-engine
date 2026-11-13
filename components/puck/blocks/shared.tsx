"use client";

/* eslint-disable @next/next/no-img-element -- پیش‌نمایش تصویر کالا داخل پنل ادیتور است و next/image لازم ندارد */
import { useState, type CSSProperties, type ReactElement } from "react";
import { usePuck, type CustomFieldRender } from "@measured/puck";
import Link from "next/link";
import { ChevronLeft, GripVertical, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatNumber, type ProductSource } from "@/lib/catalog";
import { useStore } from "@/components/storefront/store-context";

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
 * رنگ نمایشی هر پریست روی سواچ پنل. پریست‌های پالت همان رنگ‌های ۵۰ تیلویند
 * هستند تا سواچ پنل با رنگی که بلاک واقعاً می‌گیرد یکی باشد.
 */
const SWATCH_HEX: Record<string, string> = {
  ...PRESET_HEX,
  none: "transparent",
  transparent: "transparent",
};

const isTransparentPreset = (value: string) => value === "none" || value === "transparent";

/**
 * کنترل رنگ یکپارچه (الهام از `mkColor` در فایل مرجع):
 * سواچ پریست‌ها + کالرپیکر + باکس هگز، همه در **یک** فیلد و با **یک** مقدار.
 *
 * مقدار ذخیره‌شده یا یکی از پریست‌هاست (`none`، `white`، `rose`، …) یا هگز
 * `#rrggbb`. هر کلیک/تایپ مستقیم همان مقدار را می‌نویسد، پس نه فیلد همراهی
 * لازم است و نه حالت «سفارشی…» که قبلاً کنترل را پنهان می‌کرد.
 * کنتراست متن (روشن/تیره) هنگام رندر بلاک با `customBg` خودکار انتخاب می‌شود.
 */
function ColorControl({
  value,
  onChange,
  presets,
  palette,
  id,
  label,
}: {
  value?: unknown;
  onChange: (next: string) => void;
  presets: readonly ColorPreset[];
  /** رنگ نمایشی هر پریست؛ برای پریست‌های «رنگ متن» با پالت پس‌زمینه یکی نیست */
  palette?: Record<string, string>;
  id?: string;
  label: string;
}) {
  const raw = typeof value === "string" ? value : "";
  const hex = isHexColor(raw) ? raw.toLowerCase() : null;
  const active = hex
    ? null
    : presets.some((preset) => preset.value === raw)
      ? raw
      : (presets[0]?.value ?? "none");
  /** متن در حال تایپ؛ `null` یعنی «همان مقدار prop» (بدون useEffect و رندر آبشاری) */
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? hex ?? "";
  /** رنگ شروعِ کالرپیکر و سواچ هر پریست (هگز، پالت اختصاصی، یا پالت مشترک) */
  const hexOf = (preset: string) => palette?.[preset] ?? PRESET_HEX[preset] ?? "#ffffff";
  const shown = hex ?? hexOf(active ?? "");
  const activeLabel = hex ? hex : (presets.find((preset) => preset.value === active)?.label ?? "—");

  const commit = (next: string) => {
    if (isHexColor(next)) onChange(next.toLowerCase());
  };

  return (
    <div data-color-mode className="flex w-full flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        {/* Puck برای فیلد `custom` هیچ لیبلی رندر نمی‌کند؛ عنوان را خودمان می‌گذاریم */}
        <span data-color-label className="text-[12px] leading-4 font-medium text-zinc-400">
          {label}
        </span>
        <span
          data-color-chip
          className="max-w-[7.5rem] truncate rounded-md bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] leading-4 text-zinc-300"
        >
          {activeLabel}
        </span>
      </div>

      <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1.5">
        {presets.map((preset) => {
          const on = !hex && preset.value === active;
          const transparent = isTransparentPreset(preset.value);
          /** هگزِ خود پریست (مثل «مشکی/تیره» و «سفید») همان رنگ سواچ است */
          const swatch = isHexColor(preset.value)
            ? preset.value
            : (palette?.[preset.value] ?? SWATCH_HEX[preset.value] ?? "#71717a");
          return (
            <button
              key={preset.value}
              type="button"
              title={preset.label}
              aria-label={preset.label}
              aria-pressed={on}
              data-swatch={preset.value}
              onClick={() => onChange(preset.value)}
              style={transparent ? undefined : { backgroundColor: swatch }}
              className={cn(
                "relative grid size-6 place-items-center rounded-full border text-[11px] leading-none transition",
                on
                  ? "border-indigo-400 ring-2 ring-indigo-500/60"
                  : "border-zinc-600 hover:border-zinc-400",
                transparent &&
                  "bg-[linear-gradient(45deg,#52525b_25%,transparent_25%,transparent_75%,#52525b_75%),linear-gradient(45deg,#52525b_25%,transparent_25%,transparent_75%,#52525b_75%)] bg-[length:6px_6px] bg-[position:0_0,3px_3px] text-zinc-300"
              )}
            >
              {transparent ? "⊘" : null}
            </button>
          );
        })}
      </div>

      <div data-color-picker dir="ltr" className="flex items-center gap-2">
        <input
          type="color"
          value={shown}
          onChange={(event) => {
            setDraft(null);
            commit(event.target.value);
          }}
          aria-label={`کالر پیکر ${label}`}
          className="h-8 w-8 shrink-0 cursor-pointer rounded-lg border border-zinc-600 bg-zinc-800 p-0.5"
        />
        <input
          type="text"
          dir="ltr"
          value={text}
          placeholder={hexOf(active ?? "")}
          maxLength={7}
          onChange={(event) => {
            setDraft(event.target.value);
            commit(event.target.value);
          }}
          onBlur={() => setDraft(null)}
          aria-label={`کد رنگ ${label}`}
          spellCheck={false}
          className="h-8 w-full rounded-lg border border-zinc-600 bg-zinc-800 px-2 text-center font-mono text-xs text-zinc-100 placeholder:text-zinc-500"
        />
      </div>
      {id ? <input type="hidden" id={id} value={raw} readOnly /> : null}
    </div>
  );
}

/**
 * کنترل اندازه یکپارچه (الهام از `mkRadius` و `mkSlider` در فایل مرجع):
 * دکمه‌های پریست + اسلایدر پیوسته + ورودی عدد پیکسل، همه در یک فیلد.
 *
 * مقدار ذخیره‌شده یا یکی از پریست‌هاست (`md`، `lg`، …) یا عدد پیکسلی. کشیدن
 * اسلایدر یا تایپ عدد، مقدار را به «سفارشی» تبدیل می‌کند و بی‌درنگ روی بوم
 * اعمال می‌شود؛ زدن پریست دوباره مقدار رشته‌ای می‌نویسد.
 */
function PxControl({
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
  const clamped = numeric ? Math.min(max, Math.max(min, Math.round(value))) : null;
  const active = numeric
    ? null
    : presets.some((preset) => preset.value === value)
      ? String(value)
      : (presets[0]?.value ?? "");
  const [draft, setDraft] = useState<string | null>(null);
  const sliderValue = clamped ?? Math.min(max, Math.max(min, fallback));
  const activeLabel = numeric
    ? `${clamped}px`
    : (presets.find((preset) => preset.value === active)?.label ?? "—");

  return (
    <div data-px-mode className="flex w-full flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        {/* همان دلیل ColorControl: فیلد custom لیبل خودکار ندارد */}
        <span data-px-label className="text-[12px] leading-4 font-medium text-zinc-400">
          {label}
        </span>
        <span
          data-px-chip
          className="rounded-md bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] leading-4 text-zinc-300"
        >
          {activeLabel}
        </span>
      </div>

      <div role="group" aria-label={label} className="flex flex-wrap gap-1">
        {presets.map((preset) => {
          const on = !numeric && preset.value === active;
          return (
            <button
              key={preset.value}
              type="button"
              aria-pressed={on}
              data-px-preset={preset.value}
              onClick={() => onChange(preset.value)}
              className={cn(
                "rounded-md border px-2 py-1 text-[11px] leading-4 transition",
                on
                  ? "border-indigo-400 bg-indigo-500/20 text-indigo-100"
                  : "border-zinc-700 bg-zinc-800/60 text-zinc-300 hover:border-zinc-500"
              )}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div dir="ltr" className="flex items-center gap-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={sliderValue}
          onChange={(event) => {
            setDraft(null);
            onChange(Number(event.target.value));
          }}
          aria-label={`اسلایدر ${label}`}
          className="h-1.5 w-full cursor-pointer accent-indigo-500"
        />
        <input
          type="number"
          dir="ltr"
          min={min}
          max={max}
          step={step}
          value={draft ?? (clamped === null ? "" : String(clamped))}
          placeholder={String(fallback)}
          onChange={(event) => {
            setDraft(event.target.value);
            const parsed = Number(event.target.value);
            if (event.target.value !== "" && Number.isFinite(parsed)) {
              onChange(Math.min(max, Math.max(min, Math.round(parsed))));
            }
          }}
          onBlur={() => setDraft(null)}
          aria-label={`مقدار پیکسلی ${label}`}
          className="h-8 w-16 shrink-0 rounded-lg border border-zinc-600 bg-zinc-800 px-1 text-center text-xs text-zinc-100 placeholder:text-zinc-500"
        />
      </div>
      {id ? <input type="hidden" id={id} value={String(value ?? "")} readOnly /> : null}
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
export function colorField(
  label: string,
  presets: readonly ColorPreset[] = bgPresets,
  palette?: Record<string, string>
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Puck نوع مقدار فیلد را از پراپ کامپوننت استنتاج می‌کند و این فیلد عمداً هر رشته‌ای را می‌پذیرد
  const render: CustomFieldRender<any> = (props): ReactElement => (
    <ColorControl
      value={props.value}
      onChange={props.onChange}
      id={props.id}
      presets={presets}
      palette={palette}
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
    <PxControl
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

/* ==========================================================================
   Round N — رنگ فونت (متن) برای همهٔ بلاک‌های متنی
   --------------------------------------------------------------------------
   Moosavi: «می‌خوام رنگ فونت رو هم بشه عوض کرد». تا امروز فقط رنگ پس‌زمینه
   قابل تغییر بود و رنگ متن هر بلاک در کلاس‌های خودش قفل شده بود.
   `textColor` یک مقدار است (`none` | هگز) که هم به‌صورت استایل درون‌خطی روی
   ریشهٔ بلاک می‌نشیند و هم با ویژگی `data-text-color` متن‌های داخلی را
   (که کلاس رنگ ثابت دارند) با قاعدهٔ CSS در `globals.css` رنگ می‌کند.
   ========================================================================== */

/**
 * رنگ متنی هر پریست. پالت `tone` برای پس‌زمینه ساخته شده (سطح ۵۰) و روی متن
 * تقریباً سفید است؛ پس برای متن همان خانوادهٔ رنگی در سطح تیره (۹۰۰) استفاده
 * می‌شود تا کنتراست روی زمینهٔ روشن حفظ شود.
 */
const TEXT_INK_HEX: Record<string, string> = {
  rose: "#881337",
  sky: "#0c4a6e",
  amber: "#78350f",
  emerald: "#064e3b",
  violet: "#2e1065",
  zinc: "#18181b",
};

/**
 * پریست‌های «رنگ فونت (متن)»: پیش‌فرض + دو رنگ پرکاربرد به‌صورت هگز + پالت.
 * مقدار هگز مستقیم در فیلد ذخیره می‌شود، پس کالرپیکر و باکس هگز هم همان را
 * نشان می‌دهند و هیچ ترجمهٔ اضافه‌ای لازم نیست.
 */
export const textColorPresets: ColorPreset[] = [
  { label: "پیش‌فرض", value: "none" },
  { label: "مشکی/تیره", value: "#18181b" },
  { label: "سفید", value: "#ffffff" },
  ...inkPresets,
];

/** فیلد مشترک «رنگ فونت (متن)»؛ در گروه «تایپوگرافی» پنل تنظیمات می‌نشیند */
export const textColorField = colorField("رنگ فونت (متن)", textColorPresets, TEXT_INK_HEX);

/**
 * همان فیلد رنگ متن، برای بلاک‌هایی که رنگ متنشان از قبل با `tone` می‌آمد
 * (`Heading` و `TextEditor`). مقدار و رفتار دقیقاً همان `tone` قبلی است و فقط
 * عنوان و جایگاهش در پنل عوض می‌شود.
 */
export const inkTextField = colorField("رنگ فونت (متن)", inkPresets, TEXT_INK_HEX);

/** نرمال‌سازی `textColor` در `resolveData`: «بدون رنگ» یا هگز کوچک‌شده */
export const textColorOr = (value: unknown) => colorOr(value, ["none", ...toneKeys] as const, "none");

/**
 * استایل درون‌خطی رنگ فونت. «پیش‌فرض» (`none`) هیچ استایلی نمی‌دهد تا بلاک
 * دقیقاً مثل قبل رندر شود.
 */
export const textColorStyle = (value: unknown): CSSProperties | undefined => {
  if (isHexColor(value)) return { color: value };
  if (typeof value === "string" && value !== "none" && value in TEXT_INK_HEX) {
    return { color: TEXT_INK_HEX[value] };
  }
  return undefined;
};

/**
 * پوشش بلاک برای اعمال «رنگ فونت» روی همهٔ متن‌هایش.
 *
 * چرا پوشش و نه استایل روی ریشهٔ بلاک؟ چون متن‌های داخلی بلاک‌ها کلاس رنگ ثابت
 * دارند (`text-zinc-900`، `text-white`، …) و رنگ ارثی به آن‌ها نمی‌رسد. این
 * پوشش رنگ را یک پله بالاتر می‌گذارد و قاعدهٔ `[data-text-color]` در
 * `globals.css` همان رنگ را به متن‌های داخلی می‌رساند.
 *
 * وقتی رنگ «پیش‌فرض» است هیچ المانی اضافه نمی‌شود، پس DOM و ظاهر صفحه‌های
 * موجود ذره‌ای تغییر نمی‌کند.
 */
export function withTextColor(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Puck نوع props هر بلاک را از خودِ کامپوننت می‌گیرد؛ این پوشش باید props هر بلاکی را بپذیرد
  Component: (props: any) => ReactElement
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- همان دلیل بالا برای خروجی پوشش
): (props: any) => ReactElement {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- props هر بلاک، از جمله textColor
  const Wrapped = (props: any): ReactElement => {
    const style = textColorStyle(props?.textColor);
    if (!style) return <Component {...props} />;
    /**
     * رنگ هم مستقیم روی پوشش می‌نشیند و هم به‌صورت متغیر CSS می‌رود؛ قاعدهٔ
     * `[data-text-color]` در `globals.css` همان متغیر را به متن‌های داخلی بلاک
     * می‌دهد تا کلاس‌های رنگ ثابت (و والدهای میانی) جلوی آن را نگیرند.
     */
    const css = { ...style, "--se-text-color": style.color } as CSSProperties;
    return (
      <div data-text-color style={css}>
        <Component {...props} />
      </div>
    );
  };
  return Wrapped;
}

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
export const fontStyle = (value: unknown, weight?: unknown, textColor?: unknown): CSSProperties | undefined => {
  const css: CSSProperties = {};
  if (value === "display") css.fontFamily = "var(--font-display)";
  const weightCss = weightStyleOf(weight);
  if (weightCss) css.fontWeight = weightCss;
  /** رنگ فونت در همان استایل می‌نشیند تا با پس‌زمینهٔ سفارشی یک جا اعمال شود */
  const ink = textColorStyle(textColor);
  if (ink) Object.assign(css, ink);
  return Object.keys(css).length ? css : undefined;
};

/**
 * وزن متن به‌صورت استایل درون‌خطی. «پیش‌فرض» (`inherit`) هیچ استایلی نمی‌دهد،
 * پس تا وقتی کاربر وزن را عوض نکرده، DOM بلاک دقیقاً همان قبلی است. عمداً از
 * کلاس استفاده نمی‌شود تا شمارش المان‌های دارای کلاس (معیار رگرسیون ظاهر) ثابت بماند.
 */
export const weightStyleOf = (value: unknown): number | undefined =>
  value === "medium" ? 600 : value === "bold" ? 700 : value === "black" ? 900 : undefined;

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
 * فیلد مشترک «استایل کارت محصول» برای RelatedProducts / ProductGrid /
 * ProductCarousel / RankedProducts. از Round M انتخابگر گرافیکی مینیاتوری است
 * (شش گونه، شامل «روی تصویر» و «افقی»).
 */
export const cardVariantField = cardVariantControlField();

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
export const fontClassFor = (value: unknown, weight?: unknown): string => {
  const font = value === "display" ? sectionFontClass.display : sectionFontClass.sans;
  const w =
    weight === "medium" ? sectionWeightClass.medium
    : weight === "bold" ? sectionWeightClass.bold
    : weight === "black" ? sectionWeightClass.black
    : "";
  return w ? `${font} ${w}` : font;
};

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

/**
 * وزن متن برای بلاک‌هایی که تیتر بخش ندارند (یا وزن تیترشان جداست).
 * گزینهٔ اول «پیش‌فرض» است و هیچ استایلی نمی‌دهد؛ بنابراین بلاک‌های ذخیره‌شده
 * بدون این کلید، بدون تغییر رندر می‌شوند و پنل هم مقدار درست را نشان می‌دهد.
 */
export const weightField = {
  type: "select" as const,
  label: "وزن متن",
  options: [
    { label: "پیش‌فرض", value: "inherit" as const },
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


/* ==========================================================================
   Round M — ویجت‌های پنل تنظیمات به سبک فایل مرجع (Elementor)
   --------------------------------------------------------------------------
   همهٔ این‌ها `type: "custom"` هستند، پس مقدارشان همان prop بلاک است و هیچ
   فیلد همراه/مخفی و هیچ `resolveFields` لازم نیست.
   ========================================================================== */

/**
 * سوییچ کپسولی برای فیلدهای بولی (نمایش/مخفی). جای رادیوی دوگزینه‌ای قبلی
 * می‌نشیند و همان مقدار `boolean` را می‌نویسد، پس داده‌های قبلی دست‌نخورده‌اند.
 */
function SwitchControl({
  value,
  onChange,
  label,
}: {
  value?: unknown;
  onChange: (next: boolean) => void;
  label: string;
}) {
  const on = Boolean(value);
  return (
    <div data-switch-mode className="flex items-center justify-between gap-3 py-0.5">
      <span data-switch-label className="text-[12px] leading-4 font-medium text-zinc-400">
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        data-switch={on ? "on" : "off"}
        onClick={() => onChange(!on)}
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full border transition-colors",
          on ? "border-indigo-500 bg-indigo-600" : "border-zinc-600 bg-zinc-700"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-3.5 rounded-full bg-white shadow transition-all",
            on ? "start-0.5" : "start-[18px]"
          )}
        />
      </button>
    </div>
  );
}

/** فیلد بولی کپسولی؛ جای `booleanField` قدیمی در config */
export function switchField(label: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Puck نوع مقدار را از پراپ بلاک استنتاج می‌کند
  const render: CustomFieldRender<any> = (props): ReactElement => (
    <SwitchControl value={props.value} onChange={props.onChange} label={label} />
  );
  return { type: "custom" as const, label, render };
}

export type StylePreset = {
  id: string;
  label: string;
  dot: string;
  /** فقط کلیدهایی اعمال می‌شوند که بلاک واقعاً آن‌ها را دارد */
  props: Record<string, string | number>;
};

/**
 * پریست‌های آمادهٔ سبک (فقط ظاهر). رنگ‌ها هگز هستند تا روی هر بلاکی — با هر
 * فهرست پریستی — معتبر باشند؛ گردی هم عدد پیکسلی است. متن‌ها، محصولات و
 * چیدمان هرگز دست نمی‌خورند.
 */
/**
 * هر پریست هم `background` و هم `bgTone` را می‌نویسد؛ بعضی بلاک‌ها فیلد رنگ را با
 * نام `bgTone` دارند و اگر فقط `background` ست شود، آن بلاک‌ها رنگ نمی‌گرفتند و
 * پریست عملاً فقط گردی/وزن را عوض می‌کرد. پنل فقط کلیدهایی را اعمال می‌کند که
 * بلاک واقعاً دارد، پس کلید اضافه هیچ اثری روی بلاک‌های دیگر ندارد.
 */
export const STYLE_PRESETS: StylePreset[] = [
  { id: "shop", label: "فروشگاهی", dot: "#4f46e5", props: { background: "#ffffff", bgTone: "#ffffff", textColor: "#18181b", radius: 18, weight: "black" } },
  { id: "soft", label: "نرم و گرد", dot: "#7c3aed", props: { background: "#f6f4ff", bgTone: "#f6f4ff", textColor: "#2e1065", radius: 28, weight: "bold" } },
  { id: "minimal", label: "مینیمال", dot: "#71717a", props: { background: "none", bgTone: "transparent", textColor: "none", radius: 12, weight: "bold" } },
  { id: "dark", label: "تیره", dot: "#18181b", props: { background: "#101528", bgTone: "#101528", textColor: "#f4f4f5", radius: 20, weight: "black" } },
  { id: "festival", label: "جشنواره", dot: "#ec4899", props: { background: "#2a0e22", bgTone: "#2a0e22", textColor: "#ffffff", radius: 24, weight: "black" } },
  { id: "amber", label: "کهربایی", dot: "#f59e0b", props: { background: "#fff7e8", bgTone: "#fff7e8", textColor: "#78350f", radius: 16, weight: "black" } },
];

/**
 * پریست‌های سبک. یک فیلد `custom` است که با `dispatch` چند prop را هم‌زمان
 * عوض می‌کند؛ فقط کلیدهایی که بلاک در `fields` دارد اعمال می‌شوند تا هیچ بلاکی
 * prop ناشناخته نگیرد.
 */
function StylePresetControl({ label }: { label: string }) {
  const { selectedItem, config, dispatch, getSelectorForId } = usePuck();
  const type = selectedItem?.type;
  const fieldKeys = type ? Object.keys(config.components[type]?.fields ?? {}) : [];
  const [applied, setApplied] = useState<string | null>(null);

  const apply = (preset: StylePreset) => {
    if (!selectedItem || !type) return;
    const selector = getSelectorForId(selectedItem.props.id);
    if (!selector) return;
    const props: Record<string, unknown> = { ...selectedItem.props };
    for (const [key, value] of Object.entries(preset.props)) {
      if (fieldKeys.includes(key)) props[key] = value;
    }
    dispatch({
      type: "replace",
      destinationIndex: selector.index,
      destinationZone: selector.zone,
      data: { ...selectedItem, props: props as typeof selectedItem.props },
    });
    setApplied(preset.id);
  };

  return (
    <div data-style-presets className="flex w-full flex-col gap-2">
      <span data-preset-label className="text-[12px] leading-4 font-medium text-zinc-400">
        {label}
      </span>
      <div className="grid grid-cols-3 gap-1.5">
        {STYLE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => apply(preset)}
            aria-pressed={applied === preset.id}
            data-preset={preset.id}
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] leading-4 transition",
              applied === preset.id
                ? "border-indigo-400 bg-indigo-500/15 text-indigo-100"
                : "border-zinc-700 bg-zinc-800/60 text-zinc-300 hover:border-zinc-500"
            )}
          >
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: preset.dot }} />
            <span className="truncate">{preset.label}</span>
          </button>
        ))}
      </div>
      <span className="text-[10px] leading-4 text-zinc-500">
        پریست فقط ظاهر (رنگ، گردی، وزن تیتر) را عوض می‌کند؛ متن و محصولات دست‌نخورده می‌مانند.
      </span>
    </div>
  );
}

export function stylePresetField(label = "پریست‌های آماده سبک") {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- این فیلد مقدار مستقل ندارد و چند prop را با dispatch عوض می‌کند
  const render: CustomFieldRender<any> = (): ReactElement => <StylePresetControl label={label} />;
  return { type: "custom" as const, label, render };
}

/** گونه‌های کارت محصول با پیش‌نمایش کوچک؛ همان مقادیر رشته‌ای قبلی + دو گونهٔ تازه */
export const CARD_VARIANT_OPTIONS = [
  { value: "theme", label: "پیش‌فرض تم" },
  { value: "classic", label: "کلاسیک" },
  { value: "minimal", label: "مینیمال" },
  { value: "bordered", label: "کادردار" },
  { value: "overlay", label: "روی تصویر" },
  { value: "horizontal", label: "افقی" },
] as const;

export type ProductCardVariant = (typeof CARD_VARIANT_OPTIONS)[number]["value"];

/**
 * پیش‌نمایش مینیاتوری گونهٔ کارت: یک مستطیل تصویر + دو خط متن، با همان نسبتی
 * که گونهٔ واقعی دارد. انتخاب با کلیک روی خود مینیاتور انجام می‌شود.
 */
function CardVariantControl({
  value,
  onChange,
  label,
}: {
  value?: unknown;
  onChange: (next: string) => void;
  label: string;
}) {
  const current = typeof value === "string" ? value : "theme";
  return (
    <div data-card-variant className="flex w-full flex-col gap-2">
      <span data-card-label className="text-[12px] leading-4 font-medium text-zinc-400">
        {label}
      </span>
      <div role="radiogroup" aria-label={label} className="grid grid-cols-3 gap-1.5">
        {CARD_VARIANT_OPTIONS.map((option) => {
          const on = current === option.value;
          const horizontal = option.value === "horizontal";
          const overlay = option.value === "overlay";
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={option.label}
              data-card-option={option.value}
              onClick={() => onChange(option.value)}
              className={cn(
                "flex flex-col items-stretch gap-1 rounded-lg border p-1.5 transition",
                on
                  ? "border-indigo-400 bg-indigo-500/15"
                  : "border-zinc-700 bg-zinc-800/40 hover:border-zinc-500"
              )}
            >
              <span
                className={cn(
                  "flex overflow-hidden rounded-md bg-zinc-900/70",
                  horizontal ? "h-7 flex-row items-stretch gap-1" : "h-7 flex-col"
                )}
              >
                <span
                  className={cn(
                    "block bg-zinc-600",
                    horizontal ? "w-1/3 shrink-0" : "h-4 w-full",
                    option.value === "minimal" && "bg-zinc-700",
                    option.value === "bordered" && "ring-1 ring-inset ring-zinc-400",
                    overlay && "h-full"
                  )}
                />
                <span className={cn("flex flex-1 flex-col justify-center gap-0.5 px-1", overlay && "hidden")}>
                  <span className="block h-0.5 w-3/4 rounded bg-zinc-500" />
                  <span className="block h-0.5 w-1/2 rounded bg-zinc-700" />
                </span>
              </span>
              <span
                className={cn(
                  "truncate text-center text-[10px] leading-3",
                  on ? "text-indigo-100" : "text-zinc-400"
                )}
              >
                {option.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function cardVariantControlField(label = "استایل کارت محصول") {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Puck نوع مقدار را از پراپ بلاک استنتاج می‌کند
  const render: CustomFieldRender<any> = (props): ReactElement => (
    <CardVariantControl value={props.value} onChange={props.onChange} label={label} />
  );
  return { type: "custom" as const, label, render };
}

/**
 * انتخاب دستی کالاها از کاتالوگ همین فروشگاه: جستجو، تصویر، عنوان، قیمت،
 * چک‌باکس و چیپ‌های قابل حذف/جابه‌جایی. مقدار ذخیره‌شده آرایه‌ای از شناسه‌های
 * کالاست (`manualProducts`)، پس در JSON همان‌طور خوانا می‌ماند.
 */
function ProductPickerControl({
  value,
  onChange,
  label,
}: {
  value?: unknown;
  onChange: (next: string[]) => void;
  label: string;
}) {
  const { catalog } = useStore();
  /**
   * کاتالوگ ممکن است در بعضی محیط‌ها (پیش‌نمایش مستقل، تست) خالی یا تعریف‌نشده
   * باشد؛ این‌طور هرگز crash نمی‌کند و فهرست فقط «کالایی یافت نشد» نشان می‌دهد.
   */
  const products = catalog?.products ?? [];
  const ids = Array.isArray(value) ? value.map(String) : [];
  const [query, setQuery] = useState("");
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const q = query.trim();
  const rows = products.filter(
    (product) => !q || product.title.includes(q) || product.categories.some((c) => c.includes(q))
  );
  const byId = (id: string) => products.find((product) => String(product.id) === id);

  const toggle = (id: string) => {
    onChange(ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  };
  const move = (from: number, to: number) => {
    if (from === to) return;
    const next = [...ids];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
  };

  return (
    <div data-product-picker className="flex w-full flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span data-picker-label className="text-[12px] leading-4 font-medium text-zinc-400">
          {label}
        </span>
        <span
          data-picker-count
          className="rounded-md bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] leading-4 text-zinc-300"
        >
          {ids.length} کالا
        </span>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 start-2 size-3.5 -translate-y-1/2 text-zinc-500" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="جستجوی کالا…"
          aria-label="جستجوی کالا"
          className="h-8 w-full rounded-lg border border-zinc-600 bg-zinc-800 ps-7 pe-2 text-xs text-zinc-100 placeholder:text-zinc-500"
        />
      </div>

      <div
        data-picker-list
        className="max-h-44 overflow-y-auto rounded-lg border border-zinc-700 bg-zinc-900/60"
      >
        {rows.length === 0 ? (
          <p className="px-2 py-3 text-center text-[11px] text-zinc-500">کالایی با این نام پیدا نشد.</p>
        ) : (
          rows.map((product) => {
            const id = String(product.id);
            const on = ids.includes(id);
            return (
              <button
                key={id}
                type="button"
                data-picker-row={id}
                aria-pressed={on}
                onClick={() => toggle(id)}
                className={cn(
                  "flex w-full items-center gap-2 border-b border-zinc-800 px-2 py-1.5 text-start transition last:border-b-0",
                  on ? "bg-indigo-500/15" : "hover:bg-zinc-800/70"
                )}
              >
                <span
                  data-picker-check
                  className={cn(
                    "grid size-4 shrink-0 place-items-center rounded border text-[10px] leading-none",
                    on ? "border-indigo-400 bg-indigo-500 text-white" : "border-zinc-600 text-transparent"
                  )}
                >
                  ✓
                </span>
                <img src={product.image} alt="" className="size-7 shrink-0 rounded object-cover" />
                <span className="min-w-0 flex-1 truncate text-[11px] leading-4 text-zinc-200">
                  {product.title}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-zinc-400">
                  {formatNumber(product.price)}
                </span>
              </button>
            );
          })
        )}
      </div>

      <div data-picker-chips className="flex flex-wrap gap-1">
        {ids.length === 0 ? (
          <span className="text-[10px] leading-4 text-zinc-500">
            هنوز کالایی انتخاب نشده؛ از فهرست بالا انتخاب کنید.
          </span>
        ) : (
          ids.map((id, index) => {
            const product = byId(id);
            return (
              <span
                key={id}
                draggable
                data-picker-chip={id}
                onDragStart={() => setDragIndex(index)}
                onDragEnd={() => setDragIndex(null)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  if (dragIndex !== null) move(dragIndex, index);
                  setDragIndex(null);
                }}
                className="flex max-w-full items-center gap-1 rounded-full border border-zinc-600 bg-zinc-800 py-0.5 ps-1 pe-1.5 text-[10px] leading-4 text-zinc-200"
              >
                <GripVertical className="size-3 shrink-0 cursor-grab text-zinc-500" aria-hidden />
                <span className="max-w-28 truncate">{product?.title ?? id}</span>
                <button
                  type="button"
                  aria-label={`حذف ${product?.title ?? id}`}
                  onClick={() => onChange(ids.filter((item) => item !== id))}
                  className="grid size-4 place-items-center rounded-full text-zinc-400 transition hover:bg-red-500/20 hover:text-red-300"
                >
                  <X className="size-3" aria-hidden />
                </button>
              </span>
            );
          })
        )}
      </div>
    </div>
  );
}

export function productPickerField(label = "انتخاب دستی کالاها") {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Puck نوع مقدار را از پراپ بلاک استنتاج می‌کند
  const render: CustomFieldRender<any> = (props): ReactElement => (
    <ProductPickerControl value={props.value} onChange={props.onChange} label={label} />
  );
  return { type: "custom" as const, label, render };
}

/**
 * کالاهای دستی انتخاب‌شده، به همان ترتیبی که در چیپ‌ها چیده شده‌اند.
 * `null` یعنی «انتخاب دستی خالی است» تا بلاک همان نتیجهٔ گروه محصول را نشان دهد
 * و صفحه‌های قبلی دقیقاً مثل قبل رندر شوند.
 */
export function manualProductsOf<T extends { id: number }>(
  all: T[],
  manual: unknown,
  limit: number
): T[] | null {
  if (!Array.isArray(manual) || manual.length === 0) return null;
  const picked = manual
    .map((id) => all.find((product) => String(product.id) === String(id)))
    .filter((product): product is T => Boolean(product));
  /**
   * سقف انتخاب دستی همان `limit` بلاک است. پیش‌تر `Math.max(limit, picked.length)`
   * بود که `limit` را عملاً بی‌اثر می‌کرد (همیشه به اندازهٔ تعداد انتخاب‌شده‌ها
   * برمی‌گشت)؛ حالا اگر `limit` معتبر باشد رعایت می‌شود.
   */
  const cap = typeof limit === "number" && Number.isFinite(limit) && limit > 0 ? limit : picked.length;
  return picked.length ? picked.slice(0, cap) : null;
}
