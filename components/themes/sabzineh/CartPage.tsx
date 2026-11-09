/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { EmptyCart } from "@/components/puck/blocks/CartPage";
import { useCartSummary } from "@/components/storefront/cart-summary";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { CartPageVariantProps } from "../cart-pages";
import { Stepper } from "./Stepper";

const FREE_DELIVERY = 500_000;
const DELIVERY_COST = 35_000;
const MIN_ORDER = 200_000;
const days = ["امروز", "فردا", "پس‌فردا"];
const slots = ["۱۰ تا ۱۲", "۱۴ تا ۱۶", "۱۸ تا ۲۰", "۲۰ تا ۲۲"];
const substitutions = [
  { id: "similar", label: "جایگزین مشابه بگذارید" },
  { id: "call", label: "با من تماس بگیرید" },
  { id: "remove", label: "از سفارش حذف شود" },
] as const;

/** سبد سبزینه: انتخاب روز و بازه ارسال، ترجیح جایگزینی کالای تمام‌شده و حداقل سفارش */
export function SabzinehCartPage({ showHeading = true }: CartPageVariantProps) {
  // TODO(backend): عنوان صفحه و متن سبد خالی بعداً از پنل مدیریت و API خوانده می‌شوند
  const HEADING = "سبد خرید";
  const EMPTY_TEXT = "سبد خرید شما خالی است";

  const { basePath } = useStore();
  const { items, count, total, saved } = useCartSummary();
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [sub, setSub] = useState<(typeof substitutions)[number]["id"]>("similar");

  // عنوان در سبد خالی هم دیده می‌شود؛ عدد کنارش فقط وقتی کالایی در سبد هست
  const heading = showHeading ? (
    <h1 className="font-display text-5xl">
      {HEADING}
      {count > 0 ? <span className="font-sans text-base text-[#5f7a66]"> {formatNumber(count)} قلم</span> : null}
    </h1>
  ) : null;

  if (!items.length) {
    return (
      <section className="my-8 flex flex-col gap-6 text-[#17301f]">
        {heading}
        <EmptyCart text={EMPTY_TEXT} href={basePath} />
      </section>
    );
  }

  // بازه‌های امروز که گذشته‌اند انتخاب‌شدنی نیستند؛ نمونه ثابت: دو بازه اول امروز پر است
  const unavailable = (d: number, i: number) => d === 0 && i < 2;
  const delivery = total >= FREE_DELIVERY ? 0 : DELIVERY_COST;
  const belowMin = total < MIN_ORDER;

  return (
    <section className="my-8 flex flex-col gap-6 text-[#17301f]">
      {heading}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-col divide-y divide-[#eef3ec] rounded-3xl bg-white px-4 ring-1 ring-[#e3ebe0]">
            {items.map(({ product, line }) => (
              <article key={product.id} className="flex items-center gap-3 py-3">
                <img src={product.image} alt="" className="size-16 shrink-0 rounded-2xl object-cover" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link href={`${basePath}/product/${product.id}`} className="truncate text-sm font-bold">{product.title}</Link>
                  {product.unit ? <span className="text-xs text-[#5f7a66]">{product.unit}</span> : null}
                  <strong className="text-sm">{formatNumber(line)} تومان</strong>
                </div>
                <Stepper product={product} />
              </article>
            ))}
          </div>

          <fieldset className="flex flex-col gap-3 rounded-3xl bg-white p-5 ring-1 ring-[#e3ebe0]">
            <legend className="sr-only">زمان ارسال</legend>
            <strong className="font-display text-2xl">زمان ارسال</strong>
            <div role="tablist" aria-label="روز ارسال" className="grid grid-cols-3 gap-2">
              {days.map((d, i) => (
                <button key={d} type="button" role="tab" aria-selected={day === i} onClick={() => { setDay(i); setSlot(null); }} className={cn("min-h-11 rounded-2xl text-sm", day === i ? "bg-brand font-bold text-white" : "bg-[#f3f7f1]")}>
                  {d}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {slots.map((s, i) => {
                const off = unavailable(day, i);
                const key = `${days[day]} ${s}`;
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={off}
                    aria-pressed={slot === key}
                    onClick={() => setSlot(key)}
                    className={cn("flex min-h-12 flex-col items-center justify-center rounded-2xl text-sm ring-1", slot === key ? "bg-[#e6f2e8] font-bold ring-brand" : "ring-[#e3ebe0]", off && "opacity-40")}
                  >
                    ساعت {s}
                    {off ? <span className="text-[10px]">تکمیل ظرفیت</span> : null}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-2 rounded-3xl bg-white p-5 ring-1 ring-[#e3ebe0]">
            <legend className="sr-only">اگر کالایی تمام شد</legend>
            <strong className="mb-1">اگر کالایی تمام شد</strong>
            {substitutions.map((s) => (
              <label key={s.id} className="flex min-h-10 items-center gap-2.5 text-sm">
                <input type="radio" name="substitution" checked={sub === s.id} onChange={() => setSub(s.id)} className="size-4 accent-[var(--brand)]" />
                {s.label}
              </label>
            ))}
          </fieldset>
        </div>

        <aside className="flex flex-col gap-3 rounded-3xl bg-white p-6 ring-1 ring-[#e3ebe0] lg:sticky lg:top-36 lg:w-96">
          <div className="flex justify-between text-sm"><span>جمع کالاها</span><span>{formatNumber(total)} تومان</span></div>
          {saved > 0 ? <div className="flex justify-between text-sm text-brand"><span>سود شما</span><span>{formatNumber(saved)} تومان</span></div> : null}
          <div className="flex justify-between text-sm">
            <span>هزینه ارسال</span>
            <span>{delivery ? `${formatNumber(delivery)} تومان` : "رایگان"}</span>
          </div>
          {delivery ? <span className="rounded-2xl bg-[#fff5d6] px-3 py-2 text-xs">{formatNumber(FREE_DELIVERY - total)} تومان دیگر تا ارسال رایگان</span> : null}
          <div className="flex justify-between text-sm"><span>زمان ارسال</span><span className="font-bold">{slot ?? "انتخاب نشده"}</span></div>
          <div className="flex justify-between border-t border-[#e3ebe0] pt-3 text-lg font-bold"><span>قابل پرداخت</span><span>{formatNumber(total + delivery)} تومان</span></div>
          {belowMin ? (
            <span className="text-center text-xs text-[#a16207]">حداقل سفارش {formatNumber(MIN_ORDER)} تومان است</span>
          ) : !slot ? (
            <span className="text-center text-xs text-[#5f7a66]">برای ادامه، یک بازه ارسال انتخاب کنید</span>
          ) : null}
          <Link
            href={`${basePath}/checkout`}
            aria-disabled={belowMin || !slot}
            className={cn("grid h-12 place-items-center rounded-full bg-brand font-bold text-white", (belowMin || !slot) && "pointer-events-none opacity-50")}
          >
            ثبت سفارش
          </Link>
        </aside>
      </div>
    </section>
  );
}
