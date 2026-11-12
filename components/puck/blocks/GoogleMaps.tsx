"use client";

import { cn } from "@/lib/utils";
import { customBg, textOr, toneBgClass } from "./shared";

export interface GoogleMapsProps {
  /** نشانی جست‌وجوشده روی نقشه */
  location?: string;
  /** بزرگ‌نمایی نقشه: ۱ (کل جهان) تا ۲۰ (نمای نزدیک ساختمان‌ها) */
  zoom?: number;
  /** ارتفاع کادر به پیکسل */
  height?: number;
  /** سیاه‌وسفید کردن نقشه برای هماهنگی با قالب‌های تیره */
  grayscale?: boolean;
  /** رنگ پس‌زمینهٔ بلوک (پریست یا هگز سفارشی) */
  background?: string;
}

/**
 * نقشه گوگل؛ معادل «Google Maps» المنتور.
 * موقعیتش قابل ویرایش است و ظاهرش (بزرگ‌نمایی، ارتفاع، سیاه‌وسفید) از پنل می‌آید.
 */
export const GoogleMaps = ({
  location,
  zoom = 15,
  height = 400,
  grayscale = false,
  background = "none",
}: GoogleMapsProps) => {
  const LOCATION = textOr(location, "میدان نقش جهان، اصفهان");

  // embed عمومی گوگل‌مپ بدون کلید API؛ آدرس باید رمزگذاری شود
  const src = `https://www.google.com/maps?q=${encodeURIComponent(LOCATION)}&z=${zoom}&output=embed`;

  return (
    <section
      dir="rtl"
      className={cn("my-4", toneBgClass(background))}
      style={customBg(background)}
    >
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
