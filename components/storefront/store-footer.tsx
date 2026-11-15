import Link from "next/link";
import { BadgeCheck, CreditCard, Headset, Truck } from "lucide-react";
import { loadCatalogData } from "@/lib/catalog/remote";

const promises = [
  { icon: Truck, title: "ارسال برای فردا", text: "سفارش امروز، فردا دم در" },
  { icon: BadgeCheck, title: "ضمانت اصالت کالا", text: "همه کالاها اورجینال و سالم" },
  { icon: CreditCard, title: "خرید اقساطی", text: "پرداخت قسطی با اسنپ‌پی" },
  { icon: Headset, title: "پشتیبانی سریع", text: "پاسخ‌گویی در کوتاه‌ترین زمان" },
];

export async function StoreFooter({ title, basePath, shopSlug }: { title: string; basePath: string; shopSlug: string }) {
  const { categories } = await loadCatalogData(shopSlug);
  return (
    <footer className="mt-10 border-t border-zinc-200 bg-white pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4">
        <ul className="grid grid-cols-2 gap-4 border-b border-zinc-100 py-8 lg:grid-cols-4">
          {promises.map((item) => (
            <li key={item.title} className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand">
                <item.icon className="size-6" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-bold text-zinc-800">{item.title}</span>
                <span className="text-xs text-zinc-500">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="text-lg font-black text-zinc-900">{title}</p>
            <p className="max-w-sm text-sm leading-7 text-zinc-500">
              قیمت و موجودی همه کالاها به‌روز است. کالاها با ضمانت اصالت و بسته‌بندی ایمن
              به دست شما می‌رسند؛ با خیال راحت خرید کنید.
            </p>
          </div>
          <FooterLinks
            heading="دسترسی سریع"
            links={categories.slice(0, 5).map((c) => ({ label: c.title, href: `${basePath}/category/${c.slug}` }))}
          />
          <FooterLinks
            heading="خدمات مشتریان"
            links={[
              { label: "پیگیری سفارش", href: `${basePath}/order-tracking` },
              { label: "شرایط بازگشت کالا", href: `${basePath}/returns` },
              { label: "سوالات متداول", href: `${basePath}/faq` },
              { label: "تماس با ما", href: `${basePath}/contact` },
            ]}
          />
          <div className="space-y-3">
            <p className="text-sm font-bold text-zinc-800">نمادهای اعتماد</p>
            <div className="flex gap-2">
              {["نماد اعتماد الکترونیکی", "ساماندهی"].map((label) => (
                <span
                  key={label}
                  className="grid size-20 place-items-center rounded-xl border border-dashed border-zinc-300 p-2 text-center text-[10px] leading-4 text-zinc-400"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="border-t border-zinc-100 py-4 text-center text-xs text-zinc-400">
        کلیه حقوق این وب‌سایت برای {title} محفوظ است.
      </p>
    </footer>
  );
}

function FooterLinks({ heading, links }: { heading: string; links: { label: string; href: string }[] }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold text-zinc-800">{heading}</p>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-zinc-500 transition hover:text-brand">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
