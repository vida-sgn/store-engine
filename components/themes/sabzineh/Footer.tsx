import Link from "next/link";
import { loadCatalogData } from "@/lib/catalog/remote";

/** پاورقی سبزینه: ساعت‌های ارسال، دسته‌ها و راه‌های تماس روی زمینه سبز تیره */
export async function SabzinehFooter({ title, basePath, shopSlug }: { title: string; basePath: string; shopSlug: string }) {
  const { categories } = await loadCatalogData(shopSlug);
  return (
    <footer className="mt-16 bg-[#17301f] text-[#cfe3d3]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 text-sm md:grid-cols-4">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
          <span className="font-display text-4xl text-white">{title}</span>
          <span className="text-xs leading-6">میوه و سبزی تازه هر روز صبح از میدان، لبنیات و نان تازه؛ تحویل در بازه دوساعته‌ای که خودتان انتخاب می‌کنید.</span>
        </div>
        <div className="flex flex-col gap-2.5">
          <strong className="text-white">دسته‌ها</strong>
          {categories.slice(0, 6).map((c) => (
            <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="hover:text-white">
              {c.title}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2.5">
          <strong className="text-white">ساعت‌های ارسال</strong>
          <span>هر روز ۸ صبح تا ۱۰ شب</span>
          <span>بازه‌های دوساعته</span>
          <span>ارسال رایگان بالای ۵۰۰ هزار تومان</span>
        </div>
        <div className="flex flex-col gap-2.5">
          <strong className="text-white">{title}</strong>
          <Link href={`${basePath}/about`} className="hover:text-white">درباره ما</Link>
          <Link href={`${basePath}/order-tracking`} className="hover:text-white">پیگیری سفارش</Link>
          <Link href={`${basePath}/contact`} className="hover:text-white">تماس با ما</Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs opacity-70">© {title}. همه حقوق محفوظ است.</div>
    </footer>
  );
}
