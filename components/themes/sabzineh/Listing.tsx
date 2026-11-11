/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import Link from "next/link";
import { useCartSummary } from "@/components/storefront/cart-summary";
import { useListingPage } from "@/components/storefront/page-data";
import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber, sortOptions, sortProducts, type SortKey } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { ProductListingProps } from "@/components/puck/blocks/ProductListing";

/** فهرست سبزینه: درخت دسته‌ها کنار صفحه، شبکه کارت‌های افزودن سریع و سبد کوچک چسبان */
export function SabzinehListing({ columns }: ProductListingProps) {
  const grid = columns === 5 ? "sm:grid-cols-3 xl:grid-cols-5" : "sm:grid-cols-3 xl:grid-cols-4";
  // TODO(backend): پیام واقعی نبود کالا بعداً از پنل مدیریت و API خوانده می‌شود
  const EMPTY_TITLE = "کالایی با این مشخصات پیدا نشد";

  const { basePath, catalog } = useStore();
  const { items, total } = useCartSummary();
  const page = useListingPage() ?? { categorySlug: "all", query: "", sort: "bestsellers" as SortKey, availableOnly: false };

  const isSearch = page.categorySlug === null;
  const category = page.categorySlug ? catalog.getCategory(page.categorySlug) : undefined;
  const base = isSearch
    ? catalog.searchProducts(page.query)
    : category
      ? catalog.products.filter((p) => p.categories.includes(category.slug))
      : catalog.products;
  const list = sortProducts(page.availableOnly ? base.filter((p) => p.stock > 0) : base, page.sort);
  const title = isSearch ? `جستجو: ${page.query}` : category?.title ?? "همه کالاها";
  const path = isSearch ? `${basePath}/search?q=${encodeURIComponent(page.query)}&` : `${basePath}/category/${page.categorySlug}?`;

  return (
    <section className="my-6 flex flex-col gap-5 text-[#17301f] lg:flex-row lg:items-start">
      <aside aria-label="دسته‌ها" className="flex gap-2 overflow-x-auto lg:sticky lg:top-32 lg:w-56 lg:shrink-0 lg:flex-col lg:gap-1 lg:rounded-3xl lg:bg-white lg:p-3 lg:ring-1 lg:ring-[#e3ebe0]">
        {[{ slug: "all", title: "همه کالاها", image: "" }, ...catalog.categories.map((c) => ({ ...c, image: catalog.categoryCover(c) }))].map((c) => (
          <Link
            key={c.slug}
            href={`${basePath}/category/${c.slug}`}
            className={cn(
              "flex min-h-11 shrink-0 items-center gap-2.5 rounded-2xl px-3 text-sm max-lg:bg-white max-lg:ring-1 max-lg:ring-[#e3ebe0]",
              c.slug === page.categorySlug ? "bg-[#e6f2e8] font-bold text-brand max-lg:ring-brand" : "hover:bg-[#f3f7f1]"
            )}
          >
            {c.image ? <img src={c.image} alt="" className="size-8 rounded-xl object-cover max-lg:hidden" /> : null}
            {c.title}
          </Link>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="font-display text-4xl">
            {title} <span className="font-sans text-sm text-[#5f7a66]">{formatNumber(list.length)} کالا</span>
          </h1>
          <div className="flex gap-1.5 overflow-x-auto">
            {sortOptions.slice(0, 4).map((o) => (
              <Link
                key={o.value}
                href={`${path}sort=${o.value}`}
                className={cn("shrink-0 rounded-full px-3 py-2 text-xs", o.value === page.sort ? "bg-brand text-white" : "bg-white ring-1 ring-[#e3ebe0]")}
              >
                {o.label}
              </Link>
            ))}
          </div>
        </div>
        {list.length ? (
          <div className={cn("grid grid-cols-2 gap-3", grid)}>
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="rounded-3xl bg-white py-16 text-center text-[#5f7a66]">{EMPTY_TITLE}</p>
        )}
      </div>

      <aside aria-label="سبد شما" className="hidden flex-col gap-3 rounded-3xl bg-white p-4 ring-1 ring-[#e3ebe0] xl:sticky xl:top-32 xl:flex xl:w-64 xl:shrink-0">
        <strong className="font-display text-2xl">سبد شما</strong>
        {items.length ? (
          <>
            <ul className="flex max-h-72 flex-col gap-2 overflow-y-auto">
              {items.map(({ product, qty, line }) => (
                <li key={product.id} className="flex items-center gap-2 text-xs">
                  <img src={product.image} alt="" className="size-10 rounded-xl object-cover" />
                  <span className="flex-1 truncate">{product.title}</span>
                  <span className="text-[#5f7a66]">×{formatNumber(qty)}</span>
                  <span className="sr-only">{formatNumber(line)} تومان</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-[#e3ebe0] pt-3 text-sm font-bold">
              <span>جمع</span>
              <span>{formatNumber(total)} تومان</span>
            </div>
            <Link href={`${basePath}/cart`} className="grid h-11 place-items-center rounded-full bg-brand text-sm font-bold text-white">
              انتخاب زمان ارسال
            </Link>
          </>
        ) : (
          <span className="text-xs leading-6 text-[#5f7a66]">با دکمه + روی هر کالا، بدون ترک این صفحه به سبد اضافه کنید.</span>
        )}
      </aside>
    </section>
  );
}
