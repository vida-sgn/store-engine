export type ThemeId = "market" | "terme" | "pixel" | "golbarg" | "sabzineh";

export interface ThemeDef {
  id: ThemeId;
  name: string;
  storeType: string;
  description: string;
  /** رنگ اصلی (دکمه‌ها و تأکیدها) */
  brand: string;
  /** رنگ تیره مکمل (نوار بالا، پاورقی) */
  brandInk: string;
  /** زمینه صفحه */
  page: string;
  /** رنگ متن روی زمینه صفحه */
  ink?: string;
  /** زمینه کارت‌ها و پنل‌ها */
  surface?: string;
  /** متغیر فونت تیتر از lib/fonts؛ بدون آن تیترها هم Vazirmatn هستند */
  displayFont?: "--font-kufi" | "--font-lalezar";
  dark?: boolean;
}

/**
 * تم‌های آماده فروشگاه‌ساز؛ همان پنج طرح بوم «تم‌های آماده فروشگاه».
 * هر تم ساختار خودش را دارد (هدر، کارت محصول، صفحه دسته، محصول و سبد) و
 * فقط رنگ‌ها و فونت تیترش اینجا تعریف می‌شود.
 */
export const themes: Record<ThemeId, ThemeDef> = {
  market: {
    id: "market",
    name: "مارکت",
    storeType: "فروشگاه همه‌کاره",
    description: "بازار پرکالا به سبک دیجی‌کالا؛ استوری، پیشنهاد لحظه‌ای و رتبه‌بندی پرفروش‌ها",
    brand: "#d7263d",
    brandInk: "#5b0f1b",
    page: "#f4f4f5",
  },
  terme: {
    id: "terme",
    name: "ترمه",
    storeType: "پوشاک، کیف و کفش",
    description: "سیاه و سفید مجله‌ای، عکس‌های عمودی بزرگ، لوک‌بوک و انتخاب رنگ و سایز",
    brand: "#111111",
    brandInk: "#7a1f2b",
    page: "#ffffff",
    // Round O: فونت نسخ (Noto Naskh) حذف شد؛ تیترها با Vazirmatn مدرن رندر می‌شوند
  },
  pixel: {
    id: "pixel",
    name: "پیکسل",
    storeType: "گجت و کالای دیجیتال",
    description: "زمینه تیره، چیدمان کاشی‌ای، مشخصات فنی روی کارت‌ها و مقایسه",
    brand: "#2563eb",
    brandInk: "#60a5fa",
    page: "#0b0f17",
    ink: "#e5e7eb",
    surface: "#121826",
    displayFont: "--font-kufi",
    dark: true,
  },
  golbarg: {
    id: "golbarg",
    name: "گلبرگ",
    storeType: "آرایشی و بهداشتی",
    description: "رنگ‌های پودری، گوشه‌های گرد، انتخاب نوع پوست و روتین مراقبت",
    brand: "#c2185b",
    brandInk: "#3a1f2b",
    page: "#fff6f4",
    // Round O: فونت مرکزی (Markazi serif) حذف شد؛ تیترها Vazirmatn مدرن
  },
  sabzineh: {
    id: "sabzineh",
    name: "سبزینه",
    storeType: "سوپرمارکت آنلاین",
    description: "افزودن سریع با یک لمس، انتخاب وزن و انتخاب زمان ارسال",
    brand: "#1f7a45",
    brandInk: "#17301f",
    page: "#f3f7f1",
    displayFont: "--font-lalezar",
  },
};

export const themeList = Object.values(themes);

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && value in themes;
}

type Rgb = [number, number, number];

function hexToRgb(hex: string): Rgb {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function rgbToHex([r, g, b]: Rgb): string {
  return (
    "#" +
    [r, g, b]
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  );
}

function relativeLuminance([r, g, b]: Rgb): number {
  const chan = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b);
}

/** نسبت کنتراست WCAG بین دو رنگ hex */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(hexToRgb(a));
  const lb = relativeLuminance(hexToRgb(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/**
 * رنگ متن روی یک زمینهٔ توپر (دکمه‌ها): سفید یا تقریباً مشکی، هرکدام کنتراست بیشتری داد.
 * با این کار برندِ روشن متن تیره می‌گیرد و برند تیره متن سفید؛ هیچ‌وقت سفید روی زرد.
 */
export function readableOn(bg: string): string {
  const dark = "#111111";
  return contrastRatio(bg, "#ffffff") >= contrastRatio(bg, dark) ? "#ffffff" : dark;
}

/**
 * همان رنگ برند، ولی اگر روی زمینهٔ صفحه به ۴٫۵ نرسد، قدم‌به‌قدم به سمت سفید/مشکی می‌رود.
 * برای متن‌هایی مثل لینک «مشاهده همه» که رنگشان از برند می‌آید و باید روی زمینهٔ صفحه خوانا بمانند.
 */
export function readableBrand(brand: string, page: string): string {
  if (contrastRatio(brand, page) >= 4.5) return brand;
  const target: Rgb = relativeLuminance(hexToRgb(page)) > 0.4 ? [0, 0, 0] : [255, 255, 255];
  const [r, g, b] = hexToRgb(brand);
  for (let step = 1; step <= 20; step++) {
    const t = step / 20;
    const candidate = rgbToHex([
      r + (target[0] - r) * t,
      g + (target[1] - g) * t,
      b + (target[2] - b) * t,
    ]);
    if (contrastRatio(candidate, page) >= 4.5) return candidate;
  }
  return rgbToHex(target);
}

/** متغیرهای CSS هر تم؛ روی ریشه ویتترین و داخل iframe صفحه‌ساز گذاشته می‌شوند */
export function themeVars(theme: ThemeDef, overrides?: { brand?: string; brandInk?: string }): Record<string, string> {
  const brand = overrides?.brand ?? theme.brand;
  const brandInk = overrides?.brandInk ?? theme.brandInk;
  return {
    "--brand": brand,
    "--brand-ink": brandInk,
    // متن برند روی زمینهٔ صفحه (لینک‌ها و تأکیدها)؛ با برند تیره/مشکی روشن می‌شود
    "--brand-text": readableBrand(brand, theme.page),
    // همان نقش برای رنگ مکمل؛ اگر brandInk روشن‌تر از زمینه باشد تیره می‌شود
    "--brand-ink-text": readableBrand(brandInk, theme.page),
    // متن برند روی سطح سفید کارت‌ها و پنل‌ها (مستقل از زمینهٔ صفحه)
    "--brand-on-light": readableBrand(brand, "#ffffff"),
    // متن روی دکمه‌های توپر برند و نوار تیره؛ با برند روشن تیره می‌شود
    "--on-brand": readableOn(brand),
    "--on-brand-ink": readableOn(brandInk),
    "--page": theme.page,
    "--ink": theme.ink ?? "#18181b",
    "--surface": theme.surface ?? "#ffffff",
    "--theme-display": theme.displayFont ? `var(${theme.displayFont})` : "var(--font-vazirmatn)",
  };
}
