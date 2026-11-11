/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useListingPage } from "@/components/storefront/page-data";
import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber, sortOptions, sortProducts, type SortKey } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { ProductListingProps } from "@/components/puck/blocks/ProductListing";

/** فهرست گلبرگ: دایره‌های دسته، کپسول‌های «نگرانی پوست» و کاشی تبلیغ روتین وسط شبکه */
export function GolbargListing({ columns }: ProductListingProps) {
  const grid = columns === 5 ? "md:grid-cols-4 xl:grid-cols-5" : "md:grid-cols-4";
  // TODO(backend): پیام واقعی نبود کالا بعداً از پنل مدیریت و API خوانده می‌شود
  const EMPTY_TITLE = "محصولی با این مشخصات پیدا نشد";

  const { basePath, catalog } = useStore();
  const router = useRouter();
  const page = useListingPage() ?? { categorySlug: "all", query: "", sort: "bestsellers" as SortKey, availableOnly: false };
  const [concern, setConcern] = useState<string | null>(null);

  const isSearch = page.categorySlug === null;
  const category = page.categorySlug ? catalog.getCategory(page.categorySlug) : undefined;
  const base = isSearch
    ? catalog.searchProducts(page.query)
    : category
      ? catalog.products.filter((p) => p.categories.includes(category.slug))
      : catalog.products;
  const concerns = [...new Set(base.flatMap((p) => p.tags ?? []))];
  const list = sortProducts(base.filter((p) => !concern || p.tags?.includes(concern)), page.sort);
  const title = isSearch ? `جستجو: ${page.query}` : category?.title ?? "همه محصولات";
  const path = isSearch ? `${basePath}/search?q=${encodeURIComponent(page.query)}&` : `${basePath}/category/${page.categorySlug}?`;

  return (
    <section className="my-6 flex flex-col gap-6 text-[#3a1f2b]">
      <div className="flex flex-col items-center gap-2 rounded-[2rem] bg-[#fbe4e0] px-4 py-8 text-center">
        <h1 className="font-display text-5xl font-bold">{title}</h1>
        <span className="text-sm text-[#8a6b72]">{formatNumber(list.length)} محصول</span>
      </div>
      {!isSearch ? (
        <div className="flex gap-4 overflow-x-auto pb-1 md:justify-center">
          {[{ slug: "all", title: "همه", image: catalog.products[0]?.image ?? "" }, ...catalog.categories.map((c) => ({ ...c, image: catalog.categoryCover(c) }))].map((c) => (
            <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className="flex w-20 shrink-0 flex-col items-center gap-1.5 text-center text-xs">
              <img src={c.image} alt="" className={cn("size-16 rounded-full object-cover ring-2 ring-offset-2 ring-offset-[#fff6f4]", c.slug === page.categorySlug ? "ring-brand" : "ring-transparent")} />
              <span className={cn(c.slug === page.categorySlug && "font-bold text-brand")}>{c.title}</span>
            </Link>
          ))}
        </div>
      ) : null}
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        {concerns.length ? (
          <div role="group" aria-label="مناسب برای" className="flex gap-2 overflow-x-auto pb-1">
            {[null, ...concerns].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={concern === c}
                onClick={() => setConcern(c)}
                className={cn("min-h-10 shrink-0 rounded-full px-4 text-sm ring-1", concern === c ? "bg-[#3a1f2b] text-white ring-[#3a1f2b]" : "bg-white ring-[#f1d5cf]")}
              >
                {c ?? "همه"}
              </button>
            ))}
          </div>
        ) : <span />}
        <label className="flex shrink-0 items-center gap-2 text-sm">
          <span className="text-[#8a6b72]">مرتب‌سازی</span>
          <select
            value={page.sort}
            onChange={(e) => router.push(`${path}sort=${e.target.value}`)}
            className="h-10 rounded-full bg-white px-3 ring-1 ring-[#f1d5cf]"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>
      </div>
      {list.length ? (
        <div className={cn("grid grid-cols-2 gap-3 md:gap-4", grid)}>
          {list.map((p, i) => (
            <Fragment key={p.id}>
              {i === 3 ? <RoutineTile href={`${basePath}/search?q=${encodeURIComponent("پوست")}`} /> : null}
              <ProductCard product={p} />
            </Fragment>
          ))}
        </div>
      ) : (
        <p className="rounded-[2rem] bg-white py-16 text-center text-[#8a6b72]">{EMPTY_TITLE}</p>
      )}
    </section>
  );
}

/** کاشی تبلیغ روتین بین کالاها؛ مشتری را از یک محصول به یک روتین کامل می‌برد */
function RoutineTile({ href }: { href: string }) {
  return (
    <Link href={href} className="flex flex-col justify-between gap-4 rounded-[1.75rem] bg-[#3a1f2b] p-5 text-[#fbe4e0] max-md:col-span-2">
      <span className="text-xs">روتین ۳ مرحله‌ای</span>
      <span className="font-display text-3xl leading-tight font-bold text-white">شست‌وشو، سرم، ضدآفتاب</span>
      <span className="text-sm leading-6">با خرید روتین کامل، ۱۵٪ کمتر بپردازید.</span>
      <span className="self-start rounded-full bg-[#fbe4e0] px-4 py-2 text-xs font-bold text-[#3a1f2b]">ساختن روتین من</span>
    </Link>
  );
}
