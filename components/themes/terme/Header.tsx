"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import type { HeaderShop } from "../index";

/**
 * هدر ترمه — Round O.
 *
 * قبلاً یک نوار اعلان ضخیم + عنوان وسط‌چین با فونت نسخ + دسته‌هایی بود که هر
 * کدام دو خط می‌شدند و هدر را بلند و شلوغ می‌کردند. حالا دو نوار تمیز:
 *   ۱) نوار اعلان باریک (۳۶px) با یک نقطهٔ سبز
 *   ۲) نوار اصلی: برند در راست، ناوبری تک‌خطی در وسط، اکشن‌ها در چپ
 * همهٔ لینک‌های ناوبری `whitespace-nowrap` دارند و ردیفشان در عرض کم اسکرول
 * افقی می‌شود (بدون نوار اسکرول) — هیچ‌وقت دو خطی نمی‌شوند.
 */
export function TermeHeader({ shop }: { shop: HeaderShop }) {
  const { shopSlug, basePath, catalog } = useStore();
  const { count } = useCart(shopSlug);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const nav = catalog.categories.slice(0, 5);

  return (
    <header data-store-header className="text-zinc-900">
      {/* ۱) نوار اعلان — باریک، تیره و آرام */}
      <div className="flex h-9 items-center justify-center gap-2 bg-zinc-900 px-4 text-xs font-medium text-zinc-100">
        <span className="size-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
        <span className="truncate">
          {shop.announcement ?? "ارسال رایگان برای خریدهای بالای ۳ میلیون تومان · ۱۴ روز مهلت تعویض"}
        </span>
      </div>

      {/* ۲) نوار اصلی — چسبان، شیشه‌ای و تک‌خطی */}
      <div className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/95 shadow-xs backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 md:h-[72px] md:gap-4 md:px-8 lg:gap-6">
          {/* برند — سمت راست */}
          <Link href={basePath} className="flex shrink-0 items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-base font-black text-on-brand md:size-10 md:text-lg">
              {shop.title.slice(0, 1)}
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="text-lg font-black tracking-tight whitespace-nowrap text-zinc-900">{shop.title}</span>
              {shop.tagline ? (
                <span className="mt-1 hidden truncate text-[11px] font-medium text-zinc-500 md:block">{shop.tagline}</span>
              ) : null}
            </span>
          </Link>

          {/* ناوبری — وسط، تک‌خطی */}
          <nav
            aria-label="دسته‌ها"
            className="no-scrollbar hidden flex-1 items-center gap-1 overflow-x-auto md:flex lg:gap-2"
          >
            {nav.map((c) => (
              <Link
                key={c.slug}
                href={`${basePath}/category/${c.slug}`}
                className="whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium text-zinc-600 transition hover:bg-zinc-100/80 hover:text-zinc-950"
              >
                {c.title}
              </Link>
            ))}
            <Link
              href={`${basePath}/category/all?sort=discount`}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-bold text-brand-text transition hover:bg-zinc-100/80"
            >
              حراج فصل
            </Link>
          </nav>

          {/* اکشن‌ها — سمت چپ */}
          <div className="ms-auto flex shrink-0 items-center gap-0.5 md:ms-0 md:gap-1">
            <button
              type="button"
              onClick={() => setSearch((v) => !v)}
              aria-label="جستجو"
              aria-expanded={search}
              className="grid size-10 place-items-center rounded-xl text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              <Search className="size-[18px]" strokeWidth={1.8} />
            </button>
            <Link
              href={`${basePath}/favorites`}
              aria-label="علاقه‌مندی‌ها"
              className="hidden size-10 place-items-center rounded-xl text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 sm:grid"
            >
              <Heart className="size-[18px]" strokeWidth={1.8} />
            </Link>
            <Link
              href={`${basePath}/account`}
              aria-label="حساب کاربری"
              className="hidden size-10 place-items-center rounded-xl text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 sm:grid"
            >
              <User className="size-[18px]" strokeWidth={1.8} />
            </Link>
            <Link
              href={`${basePath}/cart`}
              className="ms-1 flex h-10 items-center gap-2 rounded-xl bg-zinc-900 px-3 text-xs font-bold whitespace-nowrap text-white shadow-xs transition hover:bg-zinc-800 md:px-4"
            >
              <ShoppingBag className="size-[18px]" strokeWidth={1.8} />
              <span className="hidden sm:inline">سبد</span>
              <span className="grid min-w-5 place-items-center rounded-md bg-white/15 px-1 text-[11px] tabular-nums">
                {formatNumber(count)}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMenu(true)}
              aria-label="منو"
              className="grid size-10 place-items-center rounded-xl text-zinc-700 transition hover:bg-zinc-100 md:hidden"
            >
              <Menu className="size-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* جستجوی بازشو — تمام‌عرض، فقط وقتی روشن است */}
        {search ? (
          <form
            action={`${basePath}/search`}
            role="search"
            className="mx-auto flex max-w-7xl items-center gap-2 border-t border-zinc-200/80 px-4 md:px-8"
          >
            <Search className="size-4 shrink-0 text-zinc-400" aria-hidden />
            <input
              name="q"
              type="search"
              autoFocus
              placeholder="جستجو در فروشگاه…"
              aria-label="جستجو"
              className="h-12 flex-1 border-0 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
            />
            <button type="submit" className="rounded-lg px-3 py-1.5 text-xs font-bold text-zinc-900 hover:bg-zinc-100">
              جستجو
            </button>
            <button
              type="button"
              onClick={() => setSearch(false)}
              aria-label="بستن جستجو"
              className="grid size-8 place-items-center rounded-lg text-zinc-500 hover:bg-zinc-100"
            >
              <X className="size-4" />
            </button>
          </form>
        ) : null}
      </div>

      {menu ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" aria-label="بستن منو" onClick={() => setMenu(false)} className="absolute inset-0 bg-black/40" />
          <nav aria-label="دسته‌ها" className="absolute inset-y-0 right-0 flex w-4/5 max-w-xs flex-col bg-white">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-4">
              <span className="flex items-center gap-2 text-lg font-black tracking-tight whitespace-nowrap">
                <span className="grid size-8 place-items-center rounded-lg bg-brand text-sm font-black text-on-brand">
                  {shop.title.slice(0, 1)}
                </span>
                {shop.title}
              </span>
              <button type="button" onClick={() => setMenu(false)} aria-label="بستن" className="grid size-10 place-items-center">
                <X className="size-5" />
              </button>
            </div>
            <form action={`${basePath}/search`} role="search" className="flex items-center gap-2 border-b border-zinc-200 px-4">
              <Search className="size-4 shrink-0 text-zinc-400" aria-hidden />
              <input name="q" type="search" placeholder="جستجو…" aria-label="جستجو" className="h-12 w-full border-0 bg-transparent text-sm outline-none" />
            </form>
            <div className="flex-1 overflow-y-auto">
              {catalog.categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`${basePath}/category/${c.slug}`}
                  onClick={() => setMenu(false)}
                  className="block border-b border-zinc-100 px-4 py-3.5 text-sm whitespace-nowrap text-zinc-700"
                >
                  {c.title}
                </Link>
              ))}
              <Link href={`${basePath}/favorites`} onClick={() => setMenu(false)} className="block px-4 py-3.5 text-sm whitespace-nowrap text-zinc-700">
                علاقه‌مندی‌ها
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
