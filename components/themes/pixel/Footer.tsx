import Link from "next/link";
import { BadgeCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { loadCatalogData } from "@/lib/catalog/remote";

const promises = [
  { icon: BadgeCheck, title: "ضمانت اصالت کالا", text: "همه کالاها با گارانتی معتبر" },
  { icon: Truck, title: "ارسال اکسپرس", text: "تحویل همان روز در تهران" },
  { icon: RotateCcw, title: "۷ روز بازگشت", text: "در صورت ایراد فنی" },
  { icon: ShieldCheck, title: "پرداخت امن", text: "درگاه بانکی و اقساطی" },
];

/** پاورقی تیره پیکسل: نوار تعهدها، ستون‌های لینک و راهنمای خرید */
export async function PixelFooter({ title, basePath, shopSlug }: { title: string; basePath: string; shopSlug: string }) {
  const { categories } = await loadCatalogData(shopSlug);
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#080b12] text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {promises.map(({ icon: Icon, title: t, text }) => (
            <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10">
              <Icon className="size-7 shrink-0 text-brand-ink" strokeWidth={1.5} />
              <span className="flex flex-col">
                <strong className="text-sm text-slate-100">{t}</strong>
                <span className="text-xs text-slate-400">{text}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-2 gap-8 text-sm md:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
            <span className="font-display text-2xl font-bold text-slate-100">{title}</span>
            <p className="text-xs leading-6 text-slate-400">گجت‌های اصل با مشخصات دقیق و مقایسه کنار هم؛ قبل از خرید از کارشناس‌های ما در گفتگوی آنلاین بپرسید.</p>
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-slate-100">دسته‌ها</strong>
            {categories.map((c) => (
              <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="hover:text-white">
                {c.title}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-slate-100">راهنمای خرید</strong>
            <Link href={`${basePath}/compare`} className="hover:text-white">مقایسه کالاها</Link>
            <Link href={`${basePath}/warranty`} className="hover:text-white">پیگیری گارانتی</Link>
            <Link href={`${basePath}/order-tracking`} className="hover:text-white">پیگیری سفارش</Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-slate-100">{title}</strong>
            <Link href={`${basePath}/about`} className="hover:text-white">درباره ما</Link>
            <Link href={`${basePath}/contact`} className="hover:text-white">تماس با ما</Link>
          </div>
        </div>
        <span className="border-t border-white/10 pt-5 text-xs text-slate-400">© {title}. همه حقوق محفوظ است.</span>
      </div>
    </footer>
  );
}
