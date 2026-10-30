import Link from "next/link";
import { shops } from "@/lib/shops";

const demoShop = shops[0];

const features = [
  {
    emoji: "🧩",
    title: "صفحه‌ساز بصری (Puck)",
    text: "بلاک‌ها را با درگ‌اند‌دراپ بچینید، پراپرتی‌ها را فارسی ویرایش کنید و نتیجه را همان لحظه ببینید.",
    href: `/admin/${demoShop.id}/builder/home`,
    cta: "باز کردن صفحه‌ساز",
  },
  {
    emoji: "⚡",
    title: "رندر Server-Driven UI",
    text: "ویتترین، JSON منتشرشده را سمت سرور رندر می‌کند؛ بدون جاوااسکریپت اضافه و با سئوی واقعی.",
    href: `/store/${demoShop.slug}/home`,
    cta: "مشاهده ویتترین نمونه",
  },
  {
    emoji: "🌍",
    title: "معماری مالتی‌تننت",
    text: "هر فروشگاه با ساب‌دامین خودش سرو می‌شود؛ پروکسی درخواست را به ویتترین همان فروشگاه می‌برد.",
    href: `/admin/${demoShop.id}/products`,
    cta: "مدیریت محصولات",
  },
];

export default function Home() {
  return (
    <div dir="rtl" className="flex flex-1 flex-col bg-zinc-50">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-12 px-6 py-20">
        <section className="flex flex-col items-center gap-5 text-center">
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-700">
            موتور فروشگاه‌ساز نسخه ۰.۱
          </span>
          <h1 className="text-4xl font-extrabold leading-snug text-zinc-900 sm:text-5xl">
            فروشگاه بساز، بدون یک خط کد
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600">
            این پروژه یک موتور فروشگاه‌ساز مالتی‌تننت است: پنل ادمین با ویرایشگر
            بصری Puck چیدمان صفحه را به JSON تبدیل می‌کند و ویتترین همان JSON را
            سمت سرور رندر می‌کند.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/admin/${demoShop.id}/builder/home`}
              className="rounded-xl bg-zinc-900 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700"
            >
              شروع با پنل ادمین
            </Link>
            <Link
              href={`/store/${demoShop.slug}/home`}
              className="rounded-xl border border-zinc-300 bg-white px-6 py-3 font-semibold text-zinc-900 transition hover:bg-zinc-100"
            >
              فروشگاه نمونه
            </Link>
          </div>
        </section>

        <section className="grid w-full gap-5 sm:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <span className="text-3xl">{feature.emoji}</span>
              <h2 className="font-bold text-zinc-900">{feature.title}</h2>
              <p className="flex-1 text-sm leading-6 text-zinc-600">
                {feature.text}
              </p>
              <Link
                href={feature.href}
                className="text-sm font-medium text-indigo-600 hover:underline"
              >
                {feature.cta} ←
              </Link>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
