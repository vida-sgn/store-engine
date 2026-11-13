"use client";

import { useState } from "react";
import Link from "next/link";
import { GitCompareArrows, Heart, Menu, Search, ShoppingCart, User, X, Zap } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import { useProductList } from "@/lib/list-store";
import type { HeaderShop } from "../index";

/** هدر تیره پیکسل: لوگوی کوفی، جستجوی بزرگ وسط، مقایسه و سبد؛ ردیف دسته‌ها زیرش */
export function PixelHeader({ shop }: { shop: HeaderShop }) {
  const { shopSlug, basePath, catalog } = useStore();
  const { count } = useCart(shopSlug);
  const compare = useProductList(shopSlug, "compare");
  const [menu, setMenu] = useState(false);

  const searchForm = (
    <form action={`${basePath}/search`} role="search" className="flex h-11 flex-1 items-center gap-2 rounded-xl bg-white/[0.06] px-3 ring-1 ring-white/10 focus-within:ring-brand">
      <Search className="size-[18px] text-slate-400" />
      <input name="q" type="search" placeholder="جستجوی مدل، برند یا مشخصه…" aria-label="جستجو" className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-500" />
    </form>
  );

  return (
    <header data-store-header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0f17]/95 text-slate-100 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:h-[72px] md:gap-6">
        <button type="button" onClick={() => setMenu(true)} aria-label="منو" className="grid size-11 place-items-center rounded-xl md:hidden">
          <Menu className="size-6" />
        </button>
        <Link href={basePath} className="flex items-center gap-2 font-display text-2xl font-bold">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-ink text-base text-white">
            <Zap className="size-5" />
          </span>
          {shop.title}
        </Link>
        <div className="hidden flex-1 md:flex">{searchForm}</div>
        <div className="ms-auto flex items-center gap-1 md:ms-0">
          <Link href={`${basePath}/compare`} aria-label="مقایسه" className="relative hidden size-11 place-items-center rounded-xl hover:bg-white/5 md:grid">
            <GitCompareArrows className="size-5" />
            {compare.ids.length ? (
              <span className="absolute top-1 left-1 grid min-w-4 place-items-center rounded-full bg-brand-ink px-1 text-[10px] font-bold text-[#0b0f17]">
                {formatNumber(compare.ids.length)}
              </span>
            ) : null}
          </Link>
          <Link href={`${basePath}/favorites`} aria-label="علاقه‌مندی‌ها" className="hidden size-11 place-items-center rounded-xl hover:bg-white/5 md:grid">
            <Heart className="size-5" />
          </Link>
          <Link href={`${basePath}/account`} aria-label="حساب کاربری" className="hidden size-11 place-items-center rounded-xl hover:bg-white/5 md:grid">
            <User className="size-5" />
          </Link>
          <Link href={`${basePath}/cart`} className="flex h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white">
            <ShoppingCart className="size-5" />
            <span className="max-md:hidden">سبد خرید</span>
            <span className="grid min-w-5 place-items-center rounded-md bg-white/20 px-1 text-xs">{formatNumber(count)}</span>
          </Link>
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden">{searchForm}</div>
      <nav aria-label="دسته‌ها" className="mx-auto hidden h-11 max-w-7xl items-center gap-6 px-4 text-sm text-slate-300 md:flex">
        {catalog.categories.map((c) => (
          <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="hover:text-white">
            {c.title}
          </Link>
        ))}
        <Link href={`${basePath}/category/all?sort=discount`} className="ms-auto flex items-center gap-1.5 font-bold text-brand-ink">
          <Zap className="size-4" />
          پیشنهادهای ویژه
        </Link>
      </nav>

      {menu ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" aria-label="بستن منو" onClick={() => setMenu(false)} className="absolute inset-0 bg-black/60" />
          <nav aria-label="دسته‌ها" className="absolute inset-y-0 right-0 flex w-4/5 max-w-xs flex-col gap-1 bg-[#0f1420] p-3 text-slate-100">
            <div className="flex items-center justify-between px-2 py-2">
              <span className="font-display text-xl font-bold">{shop.title}</span>
              <button type="button" onClick={() => setMenu(false)} aria-label="بستن" className="grid size-11 place-items-center">
                <X className="size-5" />
              </button>
            </div>
            {catalog.categories.map((c) => (
              <Link key={c.slug} href={`${basePath}/category/${c.slug}`} onClick={() => setMenu(false)} className="rounded-xl px-3 py-3.5 text-sm hover:bg-white/5">
                {c.title}
              </Link>
            ))}
            <Link href={`${basePath}/compare`} onClick={() => setMenu(false)} className="rounded-xl px-3 py-3.5 text-sm hover:bg-white/5">
              مقایسه کالاها
            </Link>
            <Link href={`${basePath}/favorites`} onClick={() => setMenu(false)} className="rounded-xl px-3 py-3.5 text-sm hover:bg-white/5">
              علاقه‌مندی‌ها
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
