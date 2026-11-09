/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { EmptyCart } from "@/components/puck/blocks/CartPage";
import { useCartSummary } from "@/components/storefront/cart-summary";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import type { CartPageVariantProps } from "../cart-pages";

/** سبد ترمه: مراحل خرید، اقلام با عکس عمودی، بسته‌بندی هدیه و خلاصه سفارش */
export function TermeCartPage({ showHeading = true }: CartPageVariantProps) {
  // TODO(backend): عنوان صفحه و متن سبد خالی بعداً از پنل مدیریت و API خوانده می‌شوند
  const HEADING = "سبد خرید";
  const EMPTY_TEXT = "سبد خرید شما خالی است";

  const { shopSlug, basePath } = useStore();
  const { items, count, total, saved, gross, setQuantity } = useCartSummary();
  const favorites = useProductList(shopSlug, "favorites");
  const [gift, setGift] = useState(false);

  // عنوان در سبد خالی هم دیده می‌شود؛ عدد کنارش فقط وقتی کالایی در سبد هست
  const heading = showHeading ? (
    <h1 className="font-display text-5xl font-bold">
      {HEADING}
      {count > 0 ? <span className="font-sans text-base font-normal text-stone-500"> {formatNumber(count)} کالا</span> : null}
    </h1>
  ) : null;

  if (!items.length) {
    return (
      <section className="my-8 flex flex-col gap-8 text-[#111]">
        {heading}
        <EmptyCart text={EMPTY_TEXT} href={basePath} />
      </section>
    );
  }

  return (
    <section className="my-8 flex flex-col gap-8 text-[#111]">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        {heading}
        <ol aria-label="مراحل خرید" className="flex gap-2 text-xs">
          <li className="bg-[#111] px-3 py-2 text-white">۱. سبد</li>
          <li className="border border-stone-200 px-3 py-2 text-stone-500">۲. ارسال</li>
          <li className="border border-stone-200 px-3 py-2 text-stone-500">۳. پرداخت</li>
        </ol>
      </div>
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
        <div className="flex-1">
          {items.map(({ product, qty, line }) => (
            <article key={product.id} className="flex gap-5 border-b border-stone-200 py-6">
              <img src={product.image} alt="" className="aspect-[3/4] w-28 shrink-0 bg-[#f2efe9] object-cover md:w-32" />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex justify-between gap-3">
                  <Link href={`${basePath}/product/${product.id}`} className="font-bold hover:underline">
                    {product.title}
                  </Link>
                  <strong className="text-sm whitespace-nowrap">{formatNumber(line)} تومان</strong>
                </div>
                {product.colors?.length ? <span className="text-xs text-stone-500">رنگ: {product.colors[0].name}</span> : null}
                <div className="mt-auto flex flex-wrap items-center gap-4 text-sm">
                  <label className="flex items-center gap-2">
                    تعداد
                    <select
                      value={qty}
                      onChange={(e) => setQuantity(product.id, Number(e.target.value))}
                      className="h-10 border border-stone-300 bg-white px-2"
                    >
                      {Array.from({ length: Math.min(product.stock, 5) }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>{formatNumber(n)}</option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (!favorites.has(product.id)) favorites.toggle(product.id);
                      setQuantity(product.id, 0);
                    }}
                    className="min-h-11 text-stone-600 underline"
                  >
                    ذخیره برای بعد
                  </button>
                  <button type="button" onClick={() => setQuantity(product.id, 0)} className="min-h-11 text-brand-ink underline">
                    حذف
                  </button>
                </div>
              </div>
            </article>
          ))}
          <label className="flex items-start gap-3 border-b border-stone-200 py-6 text-sm">
            <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} className="mt-1 size-5 accent-[#111]" />
            <span className="flex flex-1 flex-col gap-2">
              <strong>بسته‌بندی هدیه</strong>
              <span className="text-xs text-stone-500">جعبه پارچه‌ای با کارت پیام دلخواه، رایگان</span>
              {gift ? <textarea rows={2} placeholder="متن کارت پیام" aria-label="متن کارت پیام" className="border border-stone-300 p-2.5 text-sm" /> : null}
            </span>
          </label>
        </div>
        <aside className="flex flex-col gap-4 bg-[#f7f5f1] p-7 lg:sticky lg:top-28 lg:w-96">
          <h2 className="text-lg font-bold">خلاصه سفارش</h2>
          <div className="flex justify-between text-sm"><span>جمع کالاها</span><span>{formatNumber(gross)} تومان</span></div>
          {saved > 0 ? (
            <div className="flex justify-between text-sm text-brand-ink"><span>تخفیف حراج</span><span>{formatNumber(saved)} تومان</span></div>
          ) : null}
          {gift ? <div className="flex justify-between text-sm"><span>بسته‌بندی هدیه</span><span>رایگان</span></div> : null}
          <div className="flex justify-between text-sm"><span>هزینه ارسال</span><span>در مرحله بعد</span></div>
          <div className="flex justify-between border-t border-[#d6d0c4] pt-4 text-lg font-bold"><span>قابل پرداخت</span><span>{formatNumber(total)} تومان</span></div>
          <Link href={`${basePath}/checkout`} className="grid h-14 place-items-center bg-[#111] font-bold text-white">
            ادامه و ثبت آدرس
          </Link>
          <span className="text-center text-xs text-stone-500">پرداخت امن · امکان خرید اقساطی با اسنپ‌پی</span>
        </aside>
      </div>
    </section>
  );
}
