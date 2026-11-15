import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import "./site.css";

export const metadata: Metadata = {
  // absolute تا قالب عنوان ریشه («… | فروشگاه‌ساز») به صفحه‌های وب‌سایت اضافه نشود
  title: { absolute: "ویترینو | فروشگاه آنلاین خودت را بساز", template: "%s | ویترینو" },
  description: "با ویترینو در چند دقیقه فروشگاه اینترنتی بسازید: قالب آماده، صفحه‌ساز، مدیریت محصول و انبار، سفارش و کد تخفیف در یک پنل فارسی.",
};

/** قاب وب‌سایت معرفی ویترینو (صفحه اصلی، قابلیت‌ها، تعرفه‌ها، ثبت‌نام) */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div dir="rtl" className="v-site flex min-h-screen flex-col bg-white text-v-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-50 focus:rounded-full focus:bg-v-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white">
        پرش به محتوا
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
