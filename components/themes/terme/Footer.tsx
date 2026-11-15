import Link from "next/link";
import { loadCatalogData } from "@/lib/catalog/remote";

/** پاورقی کرم‌رنگ ترمه با ستون‌های راهنما */
export async function TermeFooter({ title, basePath, shopSlug }: { title: string; basePath: string; shopSlug: string }) {
  const { categories } = await loadCatalogData(shopSlug);
  return (
    <footer className="mt-16 bg-[#f2efe9] text-[#111]">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#d6d0c4] pb-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-1">
            <span className="font-display text-3xl font-bold">از مجموعه‌های تازه جا نمانید</span>
            <span className="text-sm text-stone-600">کالکشن‌های جدید و حراج‌ها را در صفحه اینستاگرام و همین فروشگاه اعلام می‌کنیم.</span>
          </div>
          <Link href={`${basePath}/category/all`} className="self-start bg-[#111] px-6 py-3 text-sm font-bold text-white md:self-auto">
            دیدن تازه‌ها
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-6 text-sm md:grid-cols-4">
          <div className="flex flex-col gap-2.5">
            <strong className="text-xs tracking-wide">فروشگاه</strong>
            {categories.slice(0, 4).map((c) => (
              <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="text-stone-600 hover:text-[#111]">
                {c.title}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-xs">راهنما</strong>
            <Link href={`${basePath}/size-guide`} className="text-stone-600 hover:text-[#111]">جدول سایز</Link>
            <Link href={`${basePath}/returns`} className="text-stone-600 hover:text-[#111]">تعویض و مرجوعی</Link>
            <Link href={`${basePath}/order-tracking`} className="text-stone-600 hover:text-[#111]">پیگیری سفارش</Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-xs">{title}</strong>
            <Link href={`${basePath}/about`} className="text-stone-600 hover:text-[#111]">داستان ما</Link>
            <Link href={`${basePath}/contact`} className="text-stone-600 hover:text-[#111]">تماس با ما</Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <strong className="text-xs">خرید آسان</strong>
            <span className="text-stone-600">پرداخت اقساطی با اسنپ‌پی</span>
            <span className="text-stone-600">بسته‌بندی هدیه با کارت پیام</span>
          </div>
        </div>
        <span className="border-t border-[#d6d0c4] pt-5 text-xs text-stone-500">© {title}. همه حقوق محفوظ است.</span>
      </div>
    </footer>
  );
}
