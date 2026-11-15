"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";
import { navGroups } from "@/lib/admin/nav";
import { cn } from "@/lib/utils";
import { useAdmin } from "./session";

/** قاب پنل مدیریت: سایدبار راست با منوی گروه‌بندی‌شده و نوار بالا */
export function AdminShell({ storeHref, children }: { storeHref?: string; children: ReactNode }) {
  const { basePath, shopTitle, user, can, logout } = useAdmin();
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const current = pathname.slice(basePath.length);

  // مورد فعال: دقیق‌ترین مسیری که آدرس فعلی با آن شروع می‌شود
  const hrefs = navGroups.flatMap((g) => g.items.map((i) => i.href));
  const active = hrefs.filter((href) => (href === "" ? current === "" : current === href || current.startsWith(`${href}/`))).sort((a, b) => b.length - a.length)[0];

  const sidebar = (
    <nav aria-label="منوی پنل مدیریت" className="flex h-full flex-col overflow-y-auto bg-white">
      <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-100 px-5">
        <Link href={basePath} className="truncate text-lg font-black text-slate-800">
          {shopTitle}
        </Link>
        <button type="button" onClick={() => setOpen(false)} aria-label="بستن منو" className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden">
          <X className="size-5" />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-5 p-3">
        {navGroups.map((group) => {
          const items = group.items.filter((item) => can(item.permission));
          if (!items.length) return null;
          return (
            <div key={group.label || "main"} className="flex flex-col gap-0.5">
              {group.label ? <span className="px-3 pb-1 text-[11px] font-bold text-slate-400">{group.label}</span> : null}
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = item.href === active;
                return (
                  <Link
                    key={item.href}
                    href={`${basePath}${item.href}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn("flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm transition", isActive ? "bg-indigo-50 font-bold text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900")}
                  >
                    <Icon className="size-[18px] shrink-0" strokeWidth={isActive ? 2.2 : 1.8} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>
    </nav>
  );

  return (
    <div dir="rtl" className="flex min-h-screen bg-slate-50 text-slate-800">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-l border-slate-200 lg:block">{sidebar}</aside>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="بستن منو" onClick={() => setOpen(false)} className="absolute inset-0 bg-slate-900/40" />
          <aside className="absolute inset-y-0 right-0 w-72 max-w-[85%] shadow-xl">{sidebar}</aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:px-6">
          <button type="button" onClick={() => setOpen(true)} aria-label="باز کردن منو" className="grid size-10 place-items-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden">
            <Menu className="size-5" />
          </button>
          <span className="text-sm text-slate-500 max-sm:hidden">پنل مدیریت</span>
          <div className="ms-auto flex items-center gap-2">
            {storeHref ? (
              <Link href={storeHref} target="_blank" className="flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm text-slate-600 hover:bg-slate-100">
                <ExternalLink className="size-4" />
                <span className="max-sm:hidden">مشاهده فروشگاه</span>
              </Link>
            ) : null}
            <div className="flex flex-col items-end leading-tight">
              <span className="text-sm font-medium">{user.name || user.mobile}</span>
              <span className="text-[11px] text-slate-500">{user.roles.join("، ") || "بدون نقش"}</span>
            </div>
            <button type="button" onClick={logout} aria-label="خروج از حساب" title="خروج" className="grid size-10 place-items-center rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600">
              <LogOut className="size-[18px]" />
            </button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
