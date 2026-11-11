"use client";

import { useState } from "react";
import Link from "next/link";
import { useListingPage } from "@/components/storefront/page-data";
import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber, sortOptions, sortProducts, type SortKey } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { ProductListingProps } from "@/components/puck/blocks/ProductListing";

const PAGE = 9;

/** شبکهٔ کارت‌ها: «ستون‌ها در دسکتاپ» از تنظیم بلاک می‌آید و پیش‌فرض تم سه‌ستونه است */
const termeGrid = (columns: ProductListingProps["columns"]) =>
  columns === 4
    ? "md:grid-cols-3 lg:grid-cols-4"
    : columns === 5
      ? "md:grid-cols-3 xl:grid-cols-5"
      : "md:grid-cols-3";

/** فهرست ترمه: فیلتر کناری سایز/رنگ/موجودی و شبکه سه‌ستونه عکس‌های عمودی */
export function TermeListing({ columns }: ProductListingProps) {
  // TODO(backend): پیام واقعی نبود کالا بعداً از پنل مدیریت و API خوانده می‌شود
  const EMPTY_TITLE = "کالایی با این مشخصات پیدا نشد";

  const { basePath, catalog } = useStore();
  const page = useListingPage() ?? { categorySlug: "all", query: "", sort: "newest" as SortKey, availableOnly: false };
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [inStock, setInStock] = useState(page.availableOnly);
  const [shown, setShown] = useState(PAGE);

  const isSearch = page.categorySlug === null;
  const category = page.categorySlug ? catalog.getCategory(page.categorySlug) : undefined;
  const base = isSearch
    ? catalog.searchProducts(page.query)
    : category
      ? catalog.products.filter((p) => p.categories.includes(category.slug))
      : catalog.products;

  const sizes = [...new Set(base.flatMap((p) => p.sizes ?? []))];
  const colors = [...new Map(base.flatMap((p) => p.colors ?? []).map((c) => [c.name, c])).values()];
  let list = base.filter(
    (p) =>
      (!size || p.sizes?.includes(size)) &&
      (!color || p.colors?.some((c) => c.name === color)) &&
      (!inStock || p.stock > 0)
  );
  list = sortProducts(list, page.sort);
  const title = isSearch ? `جستجو: «${page.query}»` : category?.title ?? "همه محصولات";
  const path = isSearch ? `${basePath}/search?q=${encodeURIComponent(page.query)}&` : `${basePath}/category/${page.categorySlug}?`;
  const active = [size && `سایز ${size}`, color, inStock && "فقط موجود"].filter(Boolean) as string[];

  return (
    <section className="mx-auto my-6 flex max-w-7xl flex-col gap-6 px-0 text-[#111]">
      <nav aria-label="مسیر" className="flex gap-1.5 text-xs text-stone-500">
        <Link href={basePath} className="hover:text-[#111]">خانه</Link>/<span className="text-[#111]">{title}</span>
      </nav>
      <div className="flex flex-col justify-between gap-3 border-b border-stone-200 pb-5 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
          <span className="text-sm text-stone-500">{formatNumber(list.length)} کالا</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="text-stone-500">مرتب‌سازی:</span>
          {sortOptions.slice(0, 4).map((o) => (
            <Link
              key={o.value}
              href={`${path}sort=${o.value}`}
              className={cn("py-2", o.value === page.sort ? "border-b border-[#111] font-bold" : "text-stone-600")}
            >
              {o.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-start">
        <aside aria-label="فیلترها" className="flex flex-col gap-7 text-sm md:sticky md:top-28 md:w-60 md:shrink-0">
          {active.length ? (
            <div className="flex flex-wrap items-center gap-2">
              {active.map((a) => (
                <span key={a} className="border border-[#111] px-2.5 py-1 text-xs">{a}</span>
              ))}
              <button type="button" onClick={() => { setSize(null); setColor(null); setInStock(false); }} className="text-xs text-stone-500 underline">
                پاک کردن
              </button>
            </div>
          ) : null}
          {!isSearch ? (
            <div className="flex flex-wrap gap-2 md:flex-col md:gap-2.5">
              {[{ slug: "all", title: "همه" }, ...catalog.categories].map((c) => (
                <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className={cn(c.slug === page.categorySlug ? "font-bold" : "text-stone-600 hover:text-[#111]")}>
                  {c.title}
                </Link>
              ))}
            </div>
          ) : null}
          {sizes.length ? (
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 font-bold">سایز</legend>
              <div className="grid grid-cols-4 gap-1.5">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={size === s}
                    onClick={() => setSize(size === s ? null : s)}
                    className={cn("h-11 border text-xs", size === s ? "border-[#111] bg-[#111] text-white" : "border-stone-300")}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}
          {colors.length ? (
            <fieldset>
              <legend className="mb-3 font-bold">رنگ</legend>
              <div className="grid grid-cols-2 gap-2">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-pressed={color === c.name}
                    onClick={() => setColor(color === c.name ? null : c.name)}
                    className="flex min-h-11 items-center gap-2 text-xs"
                  >
                    <span
                      className={cn("size-5 rounded-full ring-1 ring-black/10", color === c.name && "ring-2 ring-[#111] ring-offset-2")}
                      style={{ background: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}
          <label className="flex min-h-11 items-center justify-between font-bold">
            فقط کالاهای موجود
            <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="size-[18px] accent-[#111]" />
          </label>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-10">
          {list.length ? (
            <div className={cn("grid grid-cols-2 gap-x-3 gap-y-9 md:gap-x-4", termeGrid(columns))}>
              {list.slice(0, shown).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-stone-500">{EMPTY_TITLE}</p>
          )}
          {list.length > shown ? (
            <div className="flex flex-col items-center gap-3">
              <span className="text-xs text-stone-500">
                نمایش {formatNumber(Math.min(shown, list.length))} از {formatNumber(list.length)} کالا
              </span>
              <button type="button" onClick={() => setShown(shown + PAGE)} className="h-12 border border-[#111] px-10 text-sm font-bold">
                نمایش بیشتر
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
