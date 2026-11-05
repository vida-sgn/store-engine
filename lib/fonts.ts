import { Lalezar, Markazi_Text, Noto_Kufi_Arabic, Noto_Naskh_Arabic } from "next/font/google";

/**
 * فونت‌های تیتر تم‌ها. فقط متغیر CSS تعریف می‌کنند و از قبل بارگذاری نمی‌شوند؛
 * مرورگر فقط فونت تمی را می‌گیرد که واقعاً استفاده می‌شود.
 */
export const naskh = Noto_Naskh_Arabic({ variable: "--font-naskh", subsets: ["arabic"], weight: ["600", "700"], preload: false });
export const kufi = Noto_Kufi_Arabic({ variable: "--font-kufi", subsets: ["arabic"], weight: ["600", "800"], preload: false });
export const markazi = Markazi_Text({ variable: "--font-markazi", subsets: ["arabic"], weight: ["600", "700"], preload: false });
export const lalezar = Lalezar({ variable: "--font-lalezar", subsets: ["arabic"], weight: "400", preload: false });

/** کلاس‌هایی که متغیرهای فونت را تعریف می‌کنند؛ روی html و داخل iframe صفحه‌ساز گذاشته می‌شوند */
export const displayFontClasses = [naskh.variable, kufi.variable, markazi.variable, lalezar.variable].join(" ");
