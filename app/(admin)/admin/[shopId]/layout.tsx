import React from "react";
import Link from "next/link";

export default async function AdminLayout({
  children,
  params,
}: LayoutProps<"/admin/[shopId]">) {
  const { shopId } = await params;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header
        dir="rtl"
        className="flex h-14 items-center justify-between border-b bg-white px-6"
      >
        <span className="font-bold text-slate-800">پنل مدیریت فروشگاه‌ساز</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href={`/admin/${shopId}/builder/home`}
            className="text-slate-600 transition hover:text-indigo-600"
          >
            صفحه‌ساز
          </Link>
          <Link
            href={`/admin/${shopId}/products`}
            className="text-slate-600 transition hover:text-indigo-600"
          >
            محصولات
          </Link>
        </nav>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}
