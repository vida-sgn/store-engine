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
  displayFont?: "--font-naskh" | "--font-kufi" | "--font-markazi" | "--font-lalezar";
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
    displayFont: "--font-naskh",
  },
  pixel: {
    id: "pixel",
    name: "پیکسل",
    storeType: "گجت و کالای دیجیتال",
    description: "زمینه تیره، چیدمان کاشی‌ای، مشخصات فنی روی کارت‌ها و مقایسه",
    brand: "#7c5cff",
    brandInk: "#22d3ee",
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
    displayFont: "--font-markazi",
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

/** متغیرهای CSS هر تم؛ روی ریشه ویتترین و داخل iframe صفحه‌ساز گذاشته می‌شوند */
export function themeVars(theme: ThemeDef, overrides?: { brand?: string; brandInk?: string }): Record<string, string> {
  return {
    "--brand": overrides?.brand ?? theme.brand,
    "--brand-ink": overrides?.brandInk ?? theme.brandInk,
    "--page": theme.page,
    "--ink": theme.ink ?? "#18181b",
    "--surface": theme.surface ?? "#ffffff",
    "--theme-display": theme.displayFont ? `var(${theme.displayFont})` : "var(--font-sans)",
  };
}
