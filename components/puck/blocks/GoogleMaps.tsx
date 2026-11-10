"use client";

import { cn } from "@/lib/utils";

export interface GoogleMapsProps {
  /** بزرگ‌نمایی نقشه: ۱ (کل جهان) تا ۲۰ (نمای نزدیک ساختمان‌ها) */
  zoom?: number;
  /** ارتفاع کادر به پیکسل */
  height?: number;
  /** سیاه‌وسفید کردن نقشه برای هماهنگی با قالب‌های تیره */
  grayscale?: boolean;
}

/**
 * نقشه گوگل؛ معادل «Google Maps» المنتور.
 * موقعیتش داده است و در بیلدر فقط ظاهرش (بزرگ‌نمایی، ارتفاع، سیاه‌وسفید) تنظیم می‌شود.
 */
export const GoogleMaps = ({ zoom = 15, height = 400, grayscale = false }: GoogleMapsProps) => {
  // TODO(backend): موقعیت واقعی فروشگاه بعداً از پنل مدیریت و API خوانده می‌شود
  const LOCATION = "میدان نقش جهان، اصفهان";

  // embed عمومی گوگل‌مپ بدون کلید API؛ آدرس باید رمزگذاری شود
  const src = `https://www.google.com/maps?q=${encodeURIComponent(LOCATION)}&z=${zoom}&output=embed`;

  return (
    <section dir="rtl" className="my-4">
      <div className="relative w-full overflow-hidden rounded-lg bg-zinc-100" style={{ height }}>
        {/* اگر نقشه لود نشود، همین برچسب روی زمینهٔ روشن دیده می‌شود تا بلوک خالی نماند */}
        <span className="absolute inset-0 flex items-center justify-center text-sm text-zinc-500">نقشه</span>
        <iframe
          src={src}
          title="نقشه"
          loading="lazy"
          allowFullScreen
          className={cn("relative size-full border-0", grayscale && "grayscale")}
        />
      </div>
    </section>
  );
};
