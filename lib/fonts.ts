import { Lalezar, Noto_Kufi_Arabic } from "next/font/google";

/**
 * فونت‌های تیتر تم‌ها. فقط متغیر CSS تعریف می‌کنند و از قبل بارگذاری نمی‌شوند؛
 * مرورگر فقط فونت تمی را می‌گیرد که واقعاً استفاده می‌شود.
 *
 * Round O: Noto Naskh Arabic و Markazi Text (فونت‌های نسخ/سریف عربی) حذف شدند؛
 * تیترها به‌صورت پیش‌فرض با Vazirmatn رندر می‌شوند و فقط تم‌هایی که صریحاً
 * `displayFont` دارند فونت نمایشی خودشان را می‌گیرند.
 */
export const kufi = Noto_Kufi_Arabic({ variable: "--font-kufi", subsets: ["arabic"], weight: ["600", "800"], preload: false });
export const lalezar = Lalezar({ variable: "--font-lalezar", subsets: ["arabic"], weight: "400", preload: false });

/** کلاس‌هایی که متغیرهای فونت را تعریف می‌کنند؛ روی html و داخل iframe صفحه‌ساز گذاشته می‌شوند */
export const displayFontClasses = [kufi.variable, lalezar.variable].join(" ");
