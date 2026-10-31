/* eslint-disable @next/next/no-img-element -- تصاویر از CDN فروشگاه می‌آیند */
import Link from "next/link";
import { BadgeCheck, ChevronLeft, CreditCard, PackageCheck, Truck } from "lucide-react";
import { categories, formatNumber, getProducts, type Product } from "@/lib/catalog";
import { AddToCart, ProductCard, StockHint } from "./product-card";
import { DiscountBadge, Price } from "./price";
import { ScrollRow } from "./scroll-row";

const INSTALLMENTS = 4;

export function ProductPage({ product, basePath }: { product: Product; basePath: string }) {
  const category = categories.find((c) => product.categories.includes(c.slug));
  const related = category
    ? getProducts(`category:${category.slug}`, 12).filter((p) => p.id !== product.id)
    : [];
  const inStock = product.stock > 0;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-4 pb-28 md:pb-4">
      <nav aria-label="مسیر" className="mb-3 flex items-center gap-1 text-xs text-zinc-500">
        <Link href={basePath} className="hover:text-brand">خانه</Link>
        {category ? (
          <>
            <ChevronLeft className="size-3.5" />
            <Link href={`${basePath}/category/${category.slug}`} className="hover:text-brand">{category.title}</Link>
          </>
        ) : null}
        <ChevronLeft className="size-3.5" />
        <span className="line-clamp-1 text-zinc-800">{product.title}</span>
      </nav>

      <div className="grid gap-4 rounded-3xl bg-white p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)]">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-50">
          <img src={product.image} alt={product.title} className="size-full object-contain p-6 mix-blend-multiply" />
          <DiscountBadge product={product} className="absolute top-4 start-4 h-6 px-2.5 text-xs" />
        </div>

        <div className="flex flex-col gap-4 py-2">
          {category ? (
            <Link href={`${basePath}/category/${category.slug}`} className="text-xs font-medium text-brand">
              {category.title}
            </Link>
          ) : null}
          <h1 className="text-lg leading-9 font-black text-zinc-900 md:text-xl">{product.title}</h1>
          <ul className="space-y-3 border-t border-zinc-100 pt-4 text-sm text-zinc-600">
            <li className="flex items-center gap-2">
              <BadgeCheck className="size-5 text-emerald-600" /> ضمانت اصالت و سلامت فیزیکی کالا
            </li>
            <li className="flex items-center gap-2">
              <PackageCheck className="size-5 text-sky-600" />
              {inStock ? "موجود در انبار مثلث مارکت" : "در حال حاضر موجود نیست"}
            </li>
            <li className="flex items-center gap-2">
              <Truck className="size-5 text-amber-600" /> ارسال سریع؛ سفارش امروز، تحویل فردا
            </li>
          </ul>
        </div>

        <aside className="flex flex-col gap-4 rounded-2xl border border-zinc-200 p-4 md:col-span-2 lg:col-span-1 lg:self-start">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500">قیمت</span>
            <Price product={product} size="lg" />
          </div>
          <StockHint product={product} />
          <div className="hidden md:block">
            <AddToCart product={product} variant="full" />
          </div>
          {inStock ? (
            <div className="flex items-center gap-2 rounded-xl bg-zinc-50 p-3 text-xs text-zinc-600">
              <CreditCard className="size-5 shrink-0 text-brand" />
              <span>
                یا {formatNumber(INSTALLMENTS)} قسط{" "}
                <b className="text-zinc-900">{formatNumber(Math.ceil(product.price / INSTALLMENTS))}</b> تومانی با
                اسنپ‌پی، بدون کارمزد
              </span>
            </div>
          ) : null}
        </aside>
      </div>

      {related.length ? (
        <section className="mt-6 rounded-3xl bg-white p-4 md:p-6">
          <h2 className="mb-4 text-lg font-black text-zinc-900">کالاهای مشابه</h2>
          <ScrollRow>
            {related.map((p) => (
              <ProductCard key={p.id} product={p} className="ring-1 ring-zinc-100" />
            ))}
          </ScrollRow>
        </section>
      ) : null}

      {/* نوار خرید چسبان موبایل، بالای ناوبری پایین صفحه */}
      <div className="fixed inset-x-0 bottom-16 z-30 flex items-center justify-between gap-3 border-t border-zinc-200 bg-white px-4 py-3 md:hidden">
        <div className="w-40">
          <AddToCart product={product} variant="full" />
        </div>
        <Price product={product} />
      </div>
    </main>
  );
}
