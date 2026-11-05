"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import type { HeaderShop } from "../index";

/** هدر مجله‌ای ترمه: دسته‌ها سمت راست، لوگوی نسخ وسط، سبد مشکی سمت چپ */
export function TermeHeader({ shop }: { shop: HeaderShop }) {
  const { shopSlug, basePath, catalog } = useStore();
  const { count } = useCart(shopSlug);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const nav = catalog.categories.slice(0, 5);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white text-[#111]">
      <p className="bg-[#111] px-4 py-2 text-center text-xs tracking-wide text-stone-100">
        {shop.announcement ?? "ارسال رایگان برای خریدهای بالای ۳ میلیون تومان · ۱۴ روز مهلت تعویض"}
      </p>
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:h-20 md:px-8">
        <nav aria-label="دسته‌ها" className="hidden gap-6 text-sm font-medium md:flex">
          {nav.map((c) => (
            <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="hover:text-brand-ink">
              {c.title}
            </Link>
          ))}
          <Link href={`${basePath}/category/all?sort=discount`} className="font-bold text-brand-ink">
            حراج فصل
          </Link>
        </nav>
        <button type="button" onClick={() => setMenu(true)} aria-label="منو" className="grid size-11 place-items-center md:hidden">
          <Menu className="size-6" strokeWidth={1.5} />
        </button>
        <Link href={basePath} className="font-display text-3xl font-bold tracking-wider md:text-4xl">
          {shop.title}
        </Link>
        <div className="flex items-center justify-end gap-0.5">
          <button type="button" onClick={() => setSearch((v) => !v)} aria-label="جستجو" className="hidden size-11 place-items-center md:grid">
            <Search className="size-5" strokeWidth={1.5} />
          </button>
          <Link href={`${basePath}/account`} aria-label="حساب کاربری" className="hidden size-11 place-items-center md:grid">
            <User className="size-5" strokeWidth={1.5} />
          </Link>
          <Link href={`${basePath}/favorites`} aria-label="علاقه‌مندی‌ها" className="hidden size-11 place-items-center md:grid">
            <Heart className="size-5" strokeWidth={1.5} />
          </Link>
          <Link href={`${basePath}/cart`} className="flex h-11 items-center gap-2 bg-[#111] px-4 text-sm font-bold text-white max-md:bg-transparent max-md:px-2 max-md:text-[#111]">
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            <span className="max-md:hidden">سبد ·</span> {formatNumber(count)}
          </Link>
        </div>
      </div>
      {search ? (
        <form action={`${basePath}/search`} role="search" className="mx-auto flex max-w-7xl border-t border-stone-200 px-4 md:px-8">
          <input name="q" type="search" autoFocus placeholder="جستجو در ترمه…" aria-label="جستجو" className="h-14 flex-1 bg-transparent text-sm outline-none" />
          <button type="submit" className="px-4 text-sm font-bold">جستجو</button>
        </form>
      ) : null}

      {menu ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" aria-label="بستن منو" onClick={() => setMenu(false)} className="absolute inset-0 bg-black/40" />
          <nav aria-label="دسته‌ها" className="absolute inset-y-0 right-0 flex w-4/5 max-w-xs flex-col bg-white">
            <div className="flex items-center justify-between border-b border-stone-200 px-4 py-4">
              <span className="font-display text-2xl font-bold">{shop.title}</span>
              <button type="button" onClick={() => setMenu(false)} aria-label="بستن" className="grid size-11 place-items-center">
                <X className="size-5" />
              </button>
            </div>
            <form action={`${basePath}/search`} role="search" className="border-b border-stone-200 px-4">
              <input name="q" type="search" placeholder="جستجو…" aria-label="جستجو" className="h-12 w-full bg-transparent text-sm outline-none" />
            </form>
            {catalog.categories.map((c) => (
              <Link key={c.slug} href={`${basePath}/category/${c.slug}`} onClick={() => setMenu(false)} className="border-b border-stone-100 px-4 py-4 text-sm">
                {c.title}
              </Link>
            ))}
            <Link href={`${basePath}/favorites`} onClick={() => setMenu(false)} className="px-4 py-4 text-sm">
              علاقه‌مندی‌ها
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
