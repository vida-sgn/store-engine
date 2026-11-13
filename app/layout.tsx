import type { Metadata } from "next";
import { Vazirmatn, Geist_Mono } from "next/font/google";
import { displayFontClasses } from "@/lib/fonts";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-sans",
  subsets: ["arabic", "latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "فروشگاه‌ساز | موتور فروشگاه Server-Driven UI",
    template: "%s | فروشگاه‌ساز",
  },
  description:
    "موتور فروشگاه‌ساز مالتی‌تننت با ویرایشگر بصری Puck و رندر Server-Driven UI",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /**
     * `suppressHydrationWarning` روی `<html>` و `<body>`:
     * افزونه‌های مرورگر (مثل Liner با `data-liner-extension-version` یا
     * `data-be-installed`) پیش از hydration ویژگی به این دو تگ اضافه می‌کنند و
     * React تفاوت ویژگی‌ها را «hydration mismatch» می‌خواند و در کنسول خطا
     * می‌دهد. این پراپ فقط یک سطح پایین را نادیده می‌گیرد (نه کل درخت) و خطای
     * افزونه‌ها را خاموش می‌کند؛ خطای واقعی درخت همچنان گزارش می‌شود.
     */
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${geistMono.variable} ${displayFontClasses} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
