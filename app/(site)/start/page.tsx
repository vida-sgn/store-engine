import type { Metadata } from "next";
import { StartWizard } from "@/components/site/start-wizard";
import { Check, Marked } from "@/components/site/ui";
import { showcaseThemes } from "@/lib/site/showcase";

export const metadata: Metadata = {
  title: "ساخت فروشگاه رایگان",
  description: "در سه قدم فروشگاه اینترنتی خودتان را در ویترینو بسازید: نام و قالب، شماره موبایل و کد تأیید.",
};

const included = ["فروشگاه با نشانی اختصاصی", "پنل مدیریت فارسی", "صفحه‌ساز و ۵ قالب آماده", "محصول، انبار، سفارش و کد تخفیف", "بدون کارت بانکی"];

export default async function StartPage({ searchParams }: PageProps<"/start">) {
  const { theme } = await searchParams;

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:px-8 md:py-20 lg:grid-cols-[1fr_1.25fr] lg:items-start">
      <div className="flex flex-col gap-6 lg:sticky lg:top-28">
        <span className="self-start rounded-full bg-v-sand px-4 py-1.5 text-sm font-bold">شروع رایگان</span>
        <h1 className="text-4xl leading-[1.35] font-black text-balance md:text-5xl md:leading-[1.35]">
          فروشگاهتان تا <Marked>چند دقیقه دیگر</Marked> آماده است
        </h1>
        <p className="leading-8 text-v-muted">نام و نشانی فروشگاه را انتخاب کنید و با شماره موبایل تأییدش کنید. بلافاصله بعدش وارد پنل مدیریت می‌شوید.</p>
        <ul className="flex flex-col gap-3 text-[15px] font-medium">
          {included.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <Check />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <StartWizard themes={showcaseThemes()} initialTheme={typeof theme === "string" ? theme : ""} />
    </section>
  );
}
