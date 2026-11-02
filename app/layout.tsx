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
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${geistMono.variable} ${displayFontClasses} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
