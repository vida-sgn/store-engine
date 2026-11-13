"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import type { HeaderShop } from "../index";

/** هدر گلبرگ: نوار پیام پودری، لوگوی مرکزی با فونت مرکزی و دسته‌ها به شکل کپسول */
export function GolbargHeader({ shop }: { shop: HeaderShop }) {
  const { shopSlug, basePath, catalog } = useStore();
  const { count } = useCart(shopSlug);
  const [menu, setMenu] = useState(false);

  return (
    <header data-store-header className="sticky top-0 z-40 bg-[#fff6f4]/95 text-[#3a1f2b] backdrop-blur">
      <p className="bg-[#3a1f2b] px-4 py-2 text-center text-xs text-[#fbe4e0]">
        {shop.announcement ?? "۲ نمونه رایگان با هر سفارش · ارسال رایگان بالای ۱٫۵ میلیون تومان"}
      </p>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:h-20">
        <button type="button" onClick={() => setMenu(true)} aria-label="منو" className="grid size-11 place-items-center rounded-full md:hidden">
          <Menu className="size-6" strokeWidth={1.5} />
        </button>
        <form action={`${basePath}/search`} role="search" className="hidden h-11 w-64 items-center gap-2 rounded-full bg-white px-4 ring-1 ring-[#f1d5cf] md:flex">
          <Search className="size-4 text-[#8a6b72]" />
          <input name="q" type="search" placeholder="جستجوی محصول یا نوع پوست" aria-label="جستجو" className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#b39aa0]" />
        </form>
        <Link href={basePath} className="mx-auto font-display text-4xl font-bold text-brand md:text-5xl">
          {shop.title}
        </Link>
        <div className="flex items-center gap-0.5 md:w-64 md:justify-end">
          <Link href={`${basePath}/account`} aria-label="حساب کاربری" className="hidden size-11 place-items-center rounded-full hover:bg-[#fbe4e0] md:grid">
            <User className="size-5" strokeWidth={1.5} />
          </Link>
          <Link href={`${basePath}/favorites`} aria-label="علاقه‌مندی‌ها" className="hidden size-11 place-items-center rounded-full hover:bg-[#fbe4e0] md:grid">
            <Heart className="size-5" strokeWidth={1.5} />
          </Link>
          <Link href={`${basePath}/cart`} aria-label="سبد خرید" className="relative grid size-11 place-items-center rounded-full bg-brand text-white">
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            {count ? (
              <span className="absolute -top-1 -left-1 grid min-w-5 place-items-center rounded-full bg-[#3a1f2b] px-1 text-[11px] font-bold">{formatNumber(count)}</span>
            ) : null}
          </Link>
        </div>
      </div>
      <nav aria-label="دسته‌ها" className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 text-sm md:justify-center">
        {catalog.categories.map((c) => (
          <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="shrink-0 rounded-full bg-white px-4 py-2 ring-1 ring-[#f1d5cf] hover:ring-brand">
            {c.title}
          </Link>
        ))}
        <Link href={`${basePath}/category/all?sort=discount`} className="shrink-0 rounded-full bg-[#fbe4e0] px-4 py-2 font-bold text-brand">
          پیشنهاد ویژه
        </Link>
      </nav>

      {menu ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" aria-label="بستن منو" onClick={() => setMenu(false)} className="absolute inset-0 bg-[#3a1f2b]/40" />
          <nav aria-label="منو" className="absolute inset-y-0 right-0 flex w-4/5 max-w-xs flex-col gap-1 rounded-l-3xl bg-[#fff6f4] p-4">
            <div className="flex items-center justify-between pb-2">
              <span className="font-display text-3xl font-bold text-brand">{shop.title}</span>
              <button type="button" onClick={() => setMenu(false)} aria-label="بستن" className="grid size-11 place-items-center">
                <X className="size-5" />
              </button>
            </div>
            <form action={`${basePath}/search`} role="search" className="mb-2 flex h-11 items-center gap-2 rounded-full bg-white px-4 ring-1 ring-[#f1d5cf]">
              <Search className="size-4 text-[#8a6b72]" />
              <input name="q" type="search" placeholder="جستجو…" aria-label="جستجو" className="flex-1 bg-transparent text-sm outline-none" />
            </form>
            {catalog.categories.map((c) => (
              <Link key={c.slug} href={`${basePath}/category/${c.slug}`} onClick={() => setMenu(false)} className="rounded-2xl px-3 py-3.5 text-sm hover:bg-[#fbe4e0]">
                {c.title}
              </Link>
            ))}
            <Link href={`${basePath}/favorites`} onClick={() => setMenu(false)} className="rounded-2xl px-3 py-3.5 text-sm hover:bg-[#fbe4e0]">
              علاقه‌مندی‌ها
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
