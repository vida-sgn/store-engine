/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";
import { useListingPage } from "@/components/storefront/page-data";
import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { discountPercent, formatNumber, sortOptions, sortProducts, type Product, type SortKey } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";
import type { ProductListingProps } from "@/components/puck/blocks/ProductListing";

/** فهرست پیکسل: فیلتر ویژگی‌ها، نمای شبکه یا فهرستی با مشخصات فنی و تیک مقایسه */
export function PixelListing({ columns }: ProductListingProps) {
  const grid = columns === 5 ? "lg:grid-cols-4 xl:grid-cols-5" : "lg:grid-cols-4";
  // TODO(backend): پیام واقعی نبود کالا بعداً از پنل مدیریت و API خوانده می‌شود
  const EMPTY_TITLE = "کالایی با این مشخصات پیدا نشد";

  const { basePath, catalog } = useStore();
  const page = useListingPage() ?? { categorySlug: "all", query: "", sort: "bestsellers" as SortKey, availableOnly: false };
  const [view, setView] = useState<"grid" | "list">("grid");
  const [features, setFeatures] = useState<string[]>([]);
  const [inStock, setInStock] = useState(page.availableOnly);
  const [onSale, setOnSale] = useState(false);

  const isSearch = page.categorySlug === null;
  const category = page.categorySlug ? catalog.getCategory(page.categorySlug) : undefined;
  const base = isSearch
    ? catalog.searchProducts(page.query)
    : category
      ? catalog.products.filter((p) => p.categories.includes(category.slug))
      : catalog.products;

  const allFeatures = [...new Set(base.flatMap((p) => p.tags ?? []))];
  const list = sortProducts(
    base.filter(
      (p) =>
        features.every((f) => p.tags?.includes(f)) &&
        (!inStock || p.stock > 0) &&
        (!onSale || discountPercent(p) > 0)
    ),
    page.sort
  );
  const title = isSearch ? `نتایج «${page.query}»` : category?.title ?? "همه کالاها";
  const path = isSearch ? `${basePath}/search?q=${encodeURIComponent(page.query)}&` : `${basePath}/category/${page.categorySlug}?`;
  const toggleFeature = (f: string) => setFeatures((cur) => (cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f]));

  return (
    <section className="my-6 flex flex-col gap-5 text-slate-100">
      <nav aria-label="مسیر" className="flex gap-1.5 text-xs text-slate-400">
        <Link href={basePath} className="hover:text-slate-200">خانه</Link>›<span className="text-slate-300">{title}</span>
      </nav>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">
          {title} <span className="font-sans text-sm font-normal text-slate-400">{formatNumber(list.length)} کالا</span>
        </h1>
        <div role="group" aria-label="نمایش" className="flex rounded-xl bg-surface p-1 ring-1 ring-white/10">
          {([["grid", LayoutGrid, "شبکه‌ای"], ["list", List, "فهرستی با مشخصات"]] as const).map(([v, Icon, label]) => (
            <button key={v} type="button" aria-label={label} aria-pressed={view === v} onClick={() => setView(v)} className={cn("grid size-10 place-items-center rounded-lg", view === v ? "bg-brand text-white" : "text-slate-400")}>
              <Icon className="size-[18px]" />
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {sortOptions.map((o) => (
          <Link
            key={o.value}
            href={`${path}sort=${o.value}`}
            className={cn("shrink-0 rounded-full px-4 py-2 text-sm ring-1", o.value === page.sort ? "bg-brand/15 font-bold text-white ring-brand" : "text-slate-400 ring-white/10 hover:text-slate-200")}
          >
            {o.label}
          </Link>
        ))}
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <aside aria-label="فیلترها" className="flex flex-col gap-5 rounded-2xl bg-surface p-4 text-sm ring-1 ring-white/10 md:sticky md:top-32 md:w-64 md:shrink-0">
          {!isSearch ? (
            <div className="flex flex-col gap-1">
              <strong className="mb-1">دسته‌بندی</strong>
              {[{ slug: "all", title: "همه کالاها" }, ...catalog.categories].map((c) => (
                <Link key={c.slug} href={`${basePath}/category/${c.slug}`} className={cn("rounded-lg px-2 py-2", c.slug === page.categorySlug ? "bg-white/[0.06] font-bold text-white" : "text-slate-400 hover:text-slate-200")}>
                  {c.title}
                </Link>
              ))}
            </div>
          ) : null}
          {allFeatures.length ? (
            <fieldset className="flex flex-col gap-1 border-t border-white/10 pt-4">
              <legend className="mb-2 font-bold">ویژگی‌ها</legend>
              {allFeatures.map((f) => (
                <label key={f} className="flex min-h-10 items-center gap-2.5 text-slate-300">
                  <input type="checkbox" checked={features.includes(f)} onChange={() => toggleFeature(f)} className="size-4 accent-[var(--brand)]" />
                  {f}
                </label>
              ))}
            </fieldset>
          ) : null}
          <div className="flex flex-col gap-1 border-t border-white/10 pt-4">
            <label className="flex min-h-10 items-center justify-between">
              فقط کالاهای موجود
              <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="size-4 accent-[var(--brand)]" />
            </label>
            <label className="flex min-h-10 items-center justify-between">
              فقط تخفیف‌دارها
              <input type="checkbox" checked={onSale} onChange={(e) => setOnSale(e.target.checked)} className="size-4 accent-[var(--brand)]" />
            </label>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {!list.length ? (
            <p className="rounded-2xl bg-surface py-16 text-center text-slate-400 ring-1 ring-white/10">{EMPTY_TITLE}</p>
          ) : view === "grid" ? (
            <div className={cn("grid grid-cols-2 gap-3", grid)}>
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {list.map((p) => (
                <SpecRow key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** ردیف نمای فهرستی: مشخصات کلیدی کنار عکس تا بدون باز کردن صفحه بتوان مقایسه کرد */
function SpecRow({ product }: { product: Product }) {
  const { shopSlug, basePath } = useStore();
  const compare = useProductList(shopSlug, "compare");
  const href = `${basePath}/product/${product.id}`;
  return (
    <article className="flex gap-4 rounded-2xl bg-surface p-3 ring-1 ring-white/10 md:items-center">
      <Link href={href} className="shrink-0">
        <img src={product.image} alt="" className="size-24 rounded-xl object-cover md:size-32" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Link href={href} className="font-bold hover:text-white">{product.title}</Link>
        {product.specs?.length ? (
          <dl className="grid grid-cols-1 gap-x-6 gap-y-1 text-xs sm:grid-cols-2">
            {product.specs.slice(0, 4).map(([k, v], i) => (
              <div key={i} className="flex gap-2">
                <dt className="text-slate-400">{k}:</dt>
                <dd className="text-slate-300">{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <strong className="text-sm md:hidden">{product.stock > 0 ? `${formatNumber(product.price)} تومان` : "ناموجود"}</strong>
        <label className="flex min-h-9 items-center gap-2 text-xs text-slate-400">
          <input type="checkbox" checked={compare.has(product.id)} onChange={() => compare.toggle(product.id)} className="size-4 accent-[var(--brand-ink)]" />
          افزودن به مقایسه
        </label>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1 max-md:hidden">
        {product.compareAt ? <s className="text-xs text-slate-400">{formatNumber(product.compareAt)}</s> : null}
        <strong className="text-lg">{product.stock > 0 ? `${formatNumber(product.price)} تومان` : "ناموجود"}</strong>
        <Link href={href} className="mt-1 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">مشاهده و خرید</Link>
      </div>
    </article>
  );
}
