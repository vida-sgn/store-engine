"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, MapPin, Menu, Search, ShoppingBasket, X } from "lucide-react";
import { useCartSummary } from "@/components/storefront/cart-summary";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import type { HeaderShop } from "../index";

/** هدر سبزینه: آدرس و زودترین زمان ارسال، جستجوی بزرگ و دکمه سبد با مبلغ */
export function SabzinehHeader({ shop }: { shop: HeaderShop }) {
  const { basePath, catalog } = useStore();
  const { count, total } = useCartSummary();
  const [menu, setMenu] = useState(false);

  return (
    <header data-store-header className="sticky top-0 z-40 bg-white text-[#17301f] shadow-[0_1px_0_#e3ebe0]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <button type="button" onClick={() => setMenu(true)} aria-label="منو" className="grid size-11 place-items-center rounded-full md:hidden">
          <Menu className="size-6" />
        </button>
        <Link href={basePath} className="font-display text-3xl text-brand">
          {shop.title}
        </Link>
        <div className="hidden items-center gap-2 text-xs lg:flex">
          <span className="flex items-center gap-1.5 rounded-full bg-[#f3f7f1] px-3 py-2">
            <MapPin className="size-4 text-brand" />
            ارسال به: <strong>تهران، محدوده شما</strong>
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-[#fff5d6] px-3 py-2">
            <Clock className="size-4 text-[#a16207]" />
            زودترین ارسال: <strong>امروز ۱۸ تا ۲۰</strong>
          </span>
        </div>
        <form action={`${basePath}/search`} role="search" className="order-last flex h-12 w-full items-center gap-2 rounded-full bg-[#f3f7f1] px-4 md:order-none md:ms-auto md:w-80">
          <Search className="size-5 text-[#5f7a66]" />
          <input name="q" type="search" placeholder="جستجو در هزاران کالا…" aria-label="جستجو" className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#8aa290]" />
        </form>
        <Link href={`${basePath}/cart`} className="ms-auto flex h-12 items-center gap-2 rounded-full bg-brand px-4 text-sm font-bold text-white md:ms-0">
          <ShoppingBasket className="size-5" />
          {count ? (
            <span>
              {formatNumber(count)} قلم · {formatNumber(total)} <span className="text-xs font-normal">تومان</span>
            </span>
          ) : (
            <span>سبد خرید</span>
          )}
        </Link>
      </div>
      <nav aria-label="دسته‌ها" className="mx-auto hidden max-w-7xl gap-1 px-4 pb-2 text-sm md:flex">
        {catalog.categories.map((c) => (
          <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="rounded-full px-3 py-2 hover:bg-[#f3f7f1]">
            {c.title}
          </Link>
        ))}
        <Link href={`${basePath}/category/all?sort=discount`} className="ms-auto rounded-full bg-[#fff5d6] px-3 py-2 font-bold text-[#a16207]">
          تخفیف‌های امروز
        </Link>
      </nav>

      {menu ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" aria-label="بستن منو" onClick={() => setMenu(false)} className="absolute inset-0 bg-black/40" />
          <nav aria-label="دسته‌ها" className="absolute inset-y-0 right-0 flex w-4/5 max-w-xs flex-col gap-1 bg-white p-4">
            <div className="flex items-center justify-between pb-2">
              <span className="font-display text-3xl text-brand">{shop.title}</span>
              <button type="button" onClick={() => setMenu(false)} aria-label="بستن" className="grid size-11 place-items-center">
                <X className="size-5" />
              </button>
            </div>
            <span className="mb-2 flex items-center gap-1.5 rounded-2xl bg-[#fff5d6] px-3 py-2.5 text-xs">
              <Clock className="size-4 text-[#a16207]" />
              زودترین ارسال: امروز ۱۸ تا ۲۰
            </span>
            {catalog.categories.map((c) => (
              <Link key={c.slug} href={`${basePath}/category/${c.slug}`} onClick={() => setMenu(false)} className="rounded-2xl px-3 py-3.5 text-sm hover:bg-[#f3f7f1]">
                {c.title}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
