import React from "react";
import Link from "next/link";
import { listPublishedPages } from "@/lib/page-store";
import { resolveShop } from "@/lib/shops";
import { templatePages } from "@/lib/templates";
import { PageSwitcher } from "./page-switcher";

const customPageLabels: Record<string, string> = {
  about: "درباره ما",
  contact: "تماس با ما",
  faq: "سوالات متداول",
  returns: "شرایط بازگشت کالا",
};

export default async function AdminLayout({
  children,
  params,
}: LayoutProps<"/admin/[shopId]">) {
  const { shopId } = await params;
  const shop = resolveShop(shopId);
  const published = await listPublishedPages(shopId);

  const templateIds = new Set<string>(templatePages.map((p) => p.id));
  const pages = [
    ...templatePages,
    ...Object.entries(customPageLabels).map(([id, label]) => ({ id, label })),
    ...published
      .filter((id) => !templateIds.has(id) && !(id in customPageLabels))
      .map((id) => ({ id, label: id })),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header
        dir="rtl"
        className="flex h-14 items-center justify-between gap-4 border-b bg-white px-6"
      >
        <span className="font-bold text-slate-800">
          پنل مدیریت {shop?.title ?? "فروشگاه‌ساز"}
        </span>
        <nav className="flex items-center gap-4 text-sm">
          <PageSwitcher shopId={shopId} pages={pages} />
          <Link
            href={`/admin/${shopId}/inbox`}
            className="text-slate-600 transition hover:text-indigo-600"
          >
            صندوق پیام
          </Link>
          <Link
            href={`/admin/${shopId}/theme`}
            className="text-slate-600 transition hover:text-indigo-600"
          >
            تم فروشگاه
          </Link>
          <Link
            href={`/admin/${shopId}/products`}
            className="text-slate-600 transition hover:text-indigo-600"
          >
            محصولات
          </Link>
          {shop ? (
            <Link
              href={`/store/${shop.slug}`}
              target="_blank"
              className="text-slate-600 transition hover:text-indigo-600"
            >
              مشاهده فروشگاه ↗
            </Link>
          ) : null}
        </nav>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}
