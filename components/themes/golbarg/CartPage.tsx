/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus, Plus } from "lucide-react";
import { EmptyCart } from "@/components/puck/blocks/CartPage";
import { useCartSummary } from "@/components/storefront/cart-summary";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { CartPageVariantProps } from "../cart-pages";

const FREE_SHIPPING = 1_500_000;
const SHIPPING_COST = 65_000;
const SAMPLE_LIMIT = 2;
const samples = ["نمونه سرم ویتامین C", "نمونه کرم شب", "نمونه ضدآفتاب رنگی", "نمونه عطر گرم", "نمونه پاک‌کننده آرایش"];

/** سبد گلبرگ: نوار پیشرفت تا ارسال رایگان، انتخاب ۲ نمونه هدیه و خلاصه سفارش */
export function GolbargCartPage({ showHeading = true }: CartPageVariantProps) {
  // TODO(backend): عنوان صفحه و متن سبد خالی بعداً از پنل مدیریت و API خوانده می‌شوند
  const HEADING = "سبد خرید";
  const EMPTY_TEXT = "سبد خرید شما خالی است";

  const { basePath } = useStore();
  const { items, count, total, saved, gross, setQuantity } = useCartSummary();
  const [picked, setPicked] = useState<string[]>([]);

  // عنوان در سبد خالی هم دیده می‌شود؛ عدد کنارش فقط وقتی کالایی در سبد هست
  const heading = showHeading ? (
    <h1 className="font-display text-5xl font-bold">
      {HEADING}
      {count > 0 ? <span className="font-sans text-base font-normal text-[#8a6b72]"> {formatNumber(count)} محصول</span> : null}
    </h1>
  ) : null;

  if (!items.length) {
    return (
      <section className="my-8 flex flex-col gap-6 text-[#3a1f2b]">
        {heading}
        <EmptyCart text={EMPTY_TEXT} href={basePath} />
      </section>
    );
  }

  const remaining = Math.max(0, FREE_SHIPPING - total);
  const shipping = remaining ? SHIPPING_COST : 0;
  const togglePick = (s: string) =>
    setPicked((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : cur.length < SAMPLE_LIMIT ? [...cur, s] : cur));

  return (
    <section className="my-8 flex flex-col gap-6 text-[#3a1f2b]">
      {heading}
      <div className="flex flex-col gap-2 rounded-[1.75rem] bg-white p-5 ring-1 ring-[#f1d5cf]">
        <span className="text-sm">
          {remaining ? (
            <>
              فقط <strong className="text-brand">{formatNumber(remaining)} تومان</strong> تا ارسال رایگان
            </>
          ) : (
            <strong className="text-brand">ارسال این سفارش رایگان است</strong>
          )}
        </span>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#fbe4e0]" role="progressbar" aria-valuemin={0} aria-valuemax={FREE_SHIPPING} aria-valuenow={Math.min(total, FREE_SHIPPING)} aria-label="پیشرفت تا ارسال رایگان">
          <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${Math.min(100, (total / FREE_SHIPPING) * 100)}%` }} />
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-col gap-3">
            {items.map(({ product, qty, line }) => (
              <article key={product.id} className="flex items-center gap-4 rounded-[1.75rem] bg-white p-3 ring-1 ring-[#f1d5cf]">
                <img src={product.image} alt="" className="size-24 shrink-0 rounded-[1.25rem] bg-[#fbe4e0] object-cover" />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <Link href={`${basePath}/product/${product.id}`} className="font-bold">{product.title}</Link>
                  {product.variants?.length ? <span className="text-xs text-[#8a6b72]">{product.variantLabel}: {product.variants.find((v) => v.price === product.price)?.name ?? product.variants[0].name}</span> : null}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 items-center rounded-full bg-[#fbe4e0] px-1">
                      <button type="button" onClick={() => setQuantity(product.id, qty + 1)} disabled={qty >= product.stock} aria-label="افزایش" className="grid size-8 place-items-center disabled:opacity-30">
                        <Plus className="size-4" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{formatNumber(qty)}</span>
                      <button type="button" onClick={() => setQuantity(product.id, qty - 1)} aria-label="کاهش" className="grid size-8 place-items-center">
                        <Minus className="size-4" />
                      </button>
                    </div>
                    <strong className="text-sm whitespace-nowrap">{formatNumber(line)} تومان</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <fieldset className="flex flex-col gap-3 rounded-[1.75rem] bg-[#fbe4e0] p-5">
            <legend className="sr-only">نمونه‌های رایگان</legend>
            <div className="flex items-baseline justify-between">
              <strong className="font-display text-2xl">{formatNumber(SAMPLE_LIMIT)} نمونه رایگان انتخاب کنید</strong>
              <span className="text-xs text-[#8a6b72]">{formatNumber(picked.length)} از {formatNumber(SAMPLE_LIMIT)}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {samples.map((s) => {
                const on = picked.includes(s);
                const full = !on && picked.length >= SAMPLE_LIMIT;
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={on}
                    disabled={full}
                    onClick={() => togglePick(s)}
                    className={cn("flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm", on ? "bg-[#3a1f2b] text-white" : "bg-white", full && "opacity-40")}
                  >
                    {on ? <Check className="size-4" /> : null}
                    {s}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <aside className="flex flex-col gap-3 rounded-[1.75rem] bg-white p-6 ring-1 ring-[#f1d5cf] lg:sticky lg:top-40 lg:w-96">
          <h2 className="font-display text-2xl font-bold">خلاصه سفارش</h2>
          <div className="flex justify-between text-sm"><span>جمع محصولات</span><span>{formatNumber(gross)} تومان</span></div>
          {saved > 0 ? <div className="flex justify-between text-sm text-brand"><span>تخفیف</span><span>{formatNumber(saved)} تومان</span></div> : null}
          <div className="flex justify-between text-sm"><span>نمونه‌های هدیه</span><span>{picked.length ? `${formatNumber(picked.length)} عدد، رایگان` : "انتخاب نشده"}</span></div>
          <div className="flex justify-between text-sm"><span>ارسال</span><span>{shipping ? `${formatNumber(shipping)} تومان` : "رایگان"}</span></div>
          <div className="flex justify-between border-t border-[#f1d5cf] pt-3 text-lg font-bold"><span>قابل پرداخت</span><span>{formatNumber(total + shipping)} تومان</span></div>
          <Link href={`${basePath}/checkout`} className="grid h-12 place-items-center rounded-full bg-brand font-bold text-white">
            ادامه خرید
          </Link>
          <span className="text-center text-xs text-[#8a6b72]">ضمانت اصالت کالا · امکان پرداخت اقساطی</span>
        </aside>
      </div>
    </section>
  );
}
