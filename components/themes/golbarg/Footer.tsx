import Link from "next/link";
import { loadCatalogData } from "@/lib/catalog/remote";

/** پاورقی گلبرگ: کارت مشاوره پوست و ستون‌های لینک روی زمینه بنفش تیره */
export async function GolbargFooter({ title, basePath, shopSlug }: { title: string; basePath: string; shopSlug: string }) {
  const { categories } = await loadCatalogData(shopSlug);
  return (
    <footer className="mt-16 rounded-t-[2.5rem] bg-[#3a1f2b] text-[#f3dcd6]">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-white/[0.06] p-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-1">
            <span className="font-display text-3xl font-bold text-white">نمی‌دانید چه چیزی مناسب پوستتان است؟</span>
            <span className="text-sm">کارشناس پوست ما در گفتگوی آنلاین، رایگان روتین مناسب شما را پیشنهاد می‌دهد.</span>
          </div>
          <Link href={`${basePath}/search?q=${encodeURIComponent("پوست")}`} className="shrink-0 rounded-full bg-[#fbe4e0] px-6 py-3 text-sm font-bold text-[#3a1f2b]">
            پیدا کردن محصول مناسب
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm md:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-2 md:col-span-1">
            <span className="font-display text-4xl font-bold text-white">{title}</span>
            <span className="text-xs leading-6 opacity-80">محصولات اصل مراقبت پوست و آرایشی، با تاریخ انقضای بلند و نگهداری استاندارد.</span>
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-white">دسته‌ها</strong>
            {categories.map((c) => (
              <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="opacity-80 hover:opacity-100">
                {c.title}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-white">راهنما</strong>
            <Link href={`${basePath}/authenticity`} className="opacity-80 hover:opacity-100">ضمانت اصالت</Link>
            <Link href={`${basePath}/returns`} className="opacity-80 hover:opacity-100">شرایط بازگشت</Link>
            <Link href={`${basePath}/order-tracking`} className="opacity-80 hover:opacity-100">پیگیری سفارش</Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-white">{title}</strong>
            <Link href={`${basePath}/about`} className="opacity-80 hover:opacity-100">درباره ما</Link>
            <Link href={`${basePath}/contact`} className="opacity-80 hover:opacity-100">تماس با ما</Link>
          </div>
        </div>
        <span className="border-t border-white/10 pt-5 text-xs opacity-60">© {title}. همه حقوق محفوظ است.</span>
      </div>
    </footer>
  );
}
