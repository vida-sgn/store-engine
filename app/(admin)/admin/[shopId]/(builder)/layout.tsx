import React from "react";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import Link from "next/link";
import { listPublishedPages } from "@/lib/page-store";
import { RegisterShop } from "@/components/admin/register-shop";
import { findShop } from "@/lib/shop-lookup";
import { templatePages } from "@/lib/templates";
import { AdminProvider } from "@/components/admin/session";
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
  const shop = await findShop(shopId);
  if (!shop) notFound();
  const published = await listPublishedPages(shopId, (await headers()).get("cookie"));

  const templateIds = new Set<string>(templatePages.map((p) => p.id));
  const pages = [
    ...templatePages,
    ...Object.entries(customPageLabels).map(([id, label]) => ({ id, label })),
    ...published
      .filter((id) => !templateIds.has(id) && !(id in customPageLabels))
      .map((id) => ({ id, label: id })),
  ];

  return (
    // صفحه‌ساز و تم هم پشت ورود ادمین هستند
    <AdminProvider tenant={shop.slug} shopTitle={shop.title} basePath={`/admin/${shopId}`}>
    <RegisterShop shop={shop}>
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header
        dir="rtl"
        className="flex h-14 items-center justify-between gap-4 border-b bg-white px-6"
      >
        <span className="min-w-0 truncate font-bold text-slate-800">
          پنل مدیریت {shop?.title ?? "فروشگاه‌ساز"}
        </span>
        <nav className="flex min-w-0 items-center gap-4 overflow-x-auto text-sm [&>*]:shrink-0">
          <Link href={`/admin/${shopId}`} className="text-slate-600 transition hover:text-indigo-600">
            ← پنل مدیریت
          </Link>
          <PageSwitcher shopId={shopId} pages={pages} />
          <Link
            href={`/admin/${shopId}/theme`}
            className="text-slate-600 transition hover:text-indigo-600"
          >
            تم فروشگاه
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
    </RegisterShop>
    </AdminProvider>
  );
}
