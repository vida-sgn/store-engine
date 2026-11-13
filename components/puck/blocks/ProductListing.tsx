"use client";

import Link from "next/link";
import { ChevronLeft, SearchX } from "lucide-react";
import { useListingPage } from "@/components/storefront/page-data";
import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import {
  formatNumber,
  sortOptions,
  sortProducts,
  type Product,
  type SortKey,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { customBg, fontStyle, toneSurface, type SectionFont, type Tone } from "./shared";
import { themeListings } from "@/components/themes/listings";

export interface ProductListingProps {
  showCategoryChips?: boolean;
  columns?: 4 | 5;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const gridCols = {
  4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
};

/** فهرست کالاهای تم مارکت: دکمه‌های دسته، مرتب‌سازی و شبکه کارت‌ها */
const MarketListing = ({ showCategoryChips = true, columns = 5 }: ProductListingProps) => {
  // TODO(backend): پیام واقعی نبود کالا بعداً از پنل مدیریت و API خوانده می‌شود
  const EMPTY_TITLE = "کالایی با این مشخصات پیدا نشد";

  const { basePath, catalog } = useStore();
  const { categories, products: allProducts, searchProducts } = catalog;
  // بیرون از قالب دسته/جستجو (مثلاً در صفحه دلخواه) همه کالاها را نشان می‌دهد
  const { categorySlug, query, sort, availableOnly } = useListingPage() ?? {
    categorySlug: "all",
    query: "",
    sort: "newest" as SortKey,
    availableOnly: false,
  };

  const category = categorySlug ? categories.find((c) => c.slug === categorySlug) : undefined;
  const isSearch = categorySlug === null;

  let list: Product[] = isSearch
    ? searchProducts(query)
    : category
      ? allProducts.filter((p) => p.categories.includes(category.slug))
      : allProducts;
  if (availableOnly) list = list.filter((p) => p.stock > 0);
  list = sortProducts(list, sort);

  const title = isSearch ? `نتایج جستجو برای «${query}»` : category?.title ?? "همه کالاها";
  const pagePath = isSearch ? `${basePath}/search` : `${basePath}/category/${categorySlug}`;
  const hrefWith = (next: Partial<{ sort: SortKey; available: boolean }>) => {
    const params = new URLSearchParams();
    if (isSearch) params.set("q", query);
    params.set("sort", next.sort ?? sort);
    if (next.available ?? availableOnly) params.set("available", "1");
    return `${pagePath}?${params}`;
  };

  return (
    <section dir="rtl" className="my-4">
      <nav aria-label="مسیر" className="mb-3 flex items-center gap-1 text-xs text-zinc-600">
        <Link href={basePath} className="hover:text-brand">خانه</Link>
        <ChevronLeft className="size-3.5" />
        <span className="text-zinc-800">{title}</span>
      </nav>

      {showCategoryChips && !isSearch ? (
        <ul className="mb-4 flex flex-wrap items-center gap-2">
          {[{ slug: "all", title: "همه کالاها" }, ...categories].map((c) => (
            <li key={c.slug} className="shrink-0">
              <Link
                href={`${basePath}/category/${c.slug}`}
                className={cn(
                  "block rounded-full border px-4 py-1.5 text-xs font-medium transition",
                  c.slug === categorySlug
                    ? "border-brand bg-brand text-on-brand"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300"
                )}
              >
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="rounded-3xl bg-white p-3 md:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-zinc-100 pb-4">
          <h1 className="flex flex-wrap items-baseline gap-x-2 text-lg leading-7 font-black text-zinc-900">
            <span>{title}</span>
            <span className="text-sm font-normal whitespace-nowrap text-zinc-600">{formatNumber(list.length)} کالا</span>
          </h1>
          <div className="flex flex-wrap items-center gap-x-1 gap-y-1 text-xs">
            <span className="shrink-0 font-bold whitespace-nowrap text-zinc-700">مرتب‌سازی:</span>
            {sortOptions.map((option) => (
              <Link
                key={option.value}
                href={hrefWith({ sort: option.value })}
                className={cn(
                  "shrink-0 rounded-lg px-2.5 py-1.5 whitespace-nowrap transition",
                  option.value === sort ? "bg-brand/10 font-bold text-brand-text" : "text-zinc-600 hover:text-zinc-800"
                )}
              >
                {option.label}
              </Link>
            ))}
            <span className="mx-1 h-4 w-px shrink-0 bg-zinc-200" />
            <Link
              href={hrefWith({ available: !availableOnly })}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap py-1 text-zinc-600 hover:text-zinc-800"
              role="switch"
              aria-checked={availableOnly}
            >
              <span className={cn("relative h-5 w-9 rounded-full transition", availableOnly ? "bg-brand" : "bg-zinc-300")}>
                <span className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow transition-all", availableOnly ? "left-0.5" : "left-[18px]")} />
              </span>
              فقط کالاهای موجود
            </Link>
          </div>
        </div>

        {list.length ? (
          <div className={cn("grid gap-2 md:gap-3", gridCols[columns] ?? gridCols[5])}>
            {list.map((product) => (
              <ProductCard key={product.id} product={product} className="ring-1 ring-zinc-100" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <SearchX className="size-14 text-zinc-300" />
            <p className="font-bold text-zinc-800">
              {isSearch && !query.trim() ? "عبارتی برای جستجو وارد کنید" : EMPTY_TITLE}
            </p>
            <p className="text-sm text-zinc-600">املای عبارت را بررسی کنید یا از دسته‌بندی‌ها کمک بگیرید.</p>
            <Link href={`${basePath}/category/all`} className="mt-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-on-brand">
              مشاهده همه کالاها
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

/** صفحه دسته/جستجو؛ هر تم چیدمان خودش را دارد (فیلتر کناری، نمای فهرستی، درخت دسته و …) */
export const ProductListing = ({ background = "none", font, weight, ...props }: ProductListingProps) => {
  const { themeId } = useStore();
  const Variant = themeListings[themeId] ?? MarketListing;
  const surf = toneSurface(background);
  /** رنگ سفارشی (هگز) کلاس ندارد؛ با استایل درون‌خطی روی همان قاب می‌آید */
  const custom = customBg(background);
  /** فونت انتخابی؛ «معمولی» استایلی نمی‌دهد تا پیش‌فرض دست‌نخورده بماند */
  const fontCss = fontStyle(font, weight);
  // چیدمان هر تم جداست و رنگ متنش را خودش تعیین می‌کند؛ پس تن به‌صورت قاب دور صفحه می‌آید
  // و محتوا روی سطح صفحهٔ خودش (bg-page) می‌ماند تا روی هر تمی خوانا باشد.
  // بدون قاب و بدون فونت، همان DOM قبلی برمی‌گردد (بدون هیچ wrapper اضافه).
  const framed = Boolean(surf || custom);
  if (!framed && !fontCss) return <Variant {...props} />;
  return (
    <div
      className={cn(framed && "rounded-3xl p-3 md:p-5", surf?.bg)}
      style={{ ...custom, ...fontCss }}
    >
      <div className={cn(framed && "rounded-2xl bg-page p-3 md:p-4")}>
        <Variant {...props} />
      </div>
    </div>
  );
};
