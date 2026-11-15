import Link from "next/link";
import { Logo } from "./ui";

const columns = [
  {
    title: "محصول",
    links: [
      { href: "/features", label: "همه قابلیت‌ها" },
      { href: "/#templates", label: "قالب‌های آماده" },
      { href: "/pricing", label: "تعرفه‌ها" },
    ],
  },
  {
    title: "شروع",
    links: [
      { href: "/start", label: "ساخت فروشگاه رایگان" },
      { href: "/login", label: "ورود به پنل فروشگاه" },
      { href: "/store/mosalas", label: "فروشگاه نمونه" },
    ],
  },
  {
    title: "ویترینو",
    links: [{ href: "/contact", label: "تماس با ما" }],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-v-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_2fr] md:px-8">
        <div className="flex max-w-sm flex-col gap-4">
          <Logo />
          <p className="text-sm leading-7 text-v-muted">فروشگاه‌ساز فارسی با صفحه‌ساز، قالب‌های آماده، مدیریت محصول و انبار، سفارش و کد تخفیف؛ همه در یک پنل.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3 text-sm">
              <strong className="text-v-ink">{column.title}</strong>
              {column.links.map((link) => (
                <Link key={link.href} href={link.href} className="text-v-muted hover:text-v-blue-deep">
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-v-line px-4 py-5 text-center text-xs text-v-muted">© ۱۴۰۵ ویترینو. همه حقوق محفوظ است.</div>
    </footer>
  );
}
