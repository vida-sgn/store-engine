"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site/content";
import { cn } from "@/lib/utils";
import { Logo, Pill } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-v-line/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-4 px-4 md:px-8">
        <Link href="/" aria-label="ویترینو، صفحه اصلی">
          <Logo />
        </Link>
        <nav aria-label="منوی اصلی" className="mx-auto hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn("rounded-full px-4 py-2 text-sm font-medium transition-colors", isActive(item.href) ? "bg-v-sand text-v-ink" : "text-v-muted hover:bg-v-sand hover:text-v-ink")}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <Pill href="/login" variant="outline" size="sm" className="max-sm:hidden">
            ورود به پنل
          </Pill>
          <Pill href="/start" size="sm">
            شروع رایگان
          </Pill>
          <button type="button" onClick={() => setOpen(true)} aria-label="باز کردن منو" className="grid size-11 place-items-center rounded-full hover:bg-v-sand lg:hidden">
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="بستن منو" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/40" />
          <nav aria-label="منوی موبایل" className="absolute inset-x-3 top-3 flex flex-col gap-1 rounded-3xl bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2">
              <Logo />
              <button type="button" onClick={() => setOpen(false)} aria-label="بستن" className="grid size-11 place-items-center rounded-full hover:bg-v-sand">
                <X className="size-5" />
              </button>
            </div>
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={cn("rounded-2xl px-4 py-3.5 text-[15px] font-medium", isActive(item.href) ? "bg-v-sand" : "hover:bg-v-sand")}>
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-v-line pt-4">
              <Pill href="/login" variant="outline" onClick={() => setOpen(false)}>
                ورود به پنل
              </Pill>
              <Pill href="/start" onClick={() => setOpen(false)}>
                شروع رایگان
              </Pill>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
