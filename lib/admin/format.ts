/** قالب‌بندی‌های مشترک پنل مدیریت (ارقام فارسی، تومان، تاریخ شمسی) */

const numberFormat = new Intl.NumberFormat("fa-IR");
const dateFormat = new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" });
const dateTimeFormat = new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
const dayFormat = new Intl.DateTimeFormat("fa-IR", { month: "short", day: "numeric" });

export const fa = (n: number | null | undefined) => numberFormat.format(n ?? 0);
export const toman = (n: number | null | undefined) => `${fa(n)} تومان`;
export const faDate = (iso: string | null | undefined) => (iso ? dateFormat.format(new Date(iso)) : "—");
export const faDateTime = (iso: string | null | undefined) => (iso ? dateTimeFormat.format(new Date(iso)) : "—");
export const faDay = (iso: string) => dayFormat.format(new Date(iso));

/** ارقام فارسی و عربی ورودی را به لاتین تبدیل می‌کند تا فیلدهای عددی هر دو را بپذیرند */
export function latinDigits(value: string): string {
  return value.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

/** متن یک فیلد عددی → عدد یا null (خالی) */
export function parseNumber(value: string): number | null {
  const cleaned = latinDigits(value).replace(/[^\d.-]/g, "");
  if (cleaned === "" || cleaned === "-") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}
