/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { EmptyCart } from "@/components/puck/blocks/CartPage";
import { useCartSummary } from "@/components/storefront/cart-summary";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { CartPageVariantProps } from "../cart-pages";

const shipping = [
  { id: "standard", title: "ارسال عادی", note: "۲ تا ۳ روز کاری", price: 0 },
  { id: "express", title: "اکسپرس همان روز", note: "سفارش تا ساعت ۱۴، فقط تهران", price: 95000 },
] as const;

/** دسته‌هایی که کالاهایشان به‌عنوان لوازم جانبی کنار سبد پیشنهاد می‌شوند */
const ACCESSORY_CATEGORIES = ["power", "audio"];

/** سبد پیکسل: اقلام با گارانتی، انتخاب نحوه ارسال و پیشنهاد لوازم جانبی */
export function PixelCartPage({ showHeading = true }: CartPageVariantProps) {
  // TODO(backend): عنوان صفحه و متن سبد خالی بعداً از پنل مدیریت و API خوانده می‌شوند
  const HEADING = "سبد خرید";
  const EMPTY_TEXT = "سبد خرید شما خالی است";

  const { basePath, catalog } = useStore();
  const { items, count, total, saved, gross, setQuantity } = useCartSummary();
  const [ship, setShip] = useState<(typeof shipping)[number]["id"]>("standard");

  // عنوان در سبد خالی هم دیده می‌شود؛ عدد کنارش فقط وقتی کالایی در سبد هست
  const heading = showHeading ? (
    <h1 className="font-display text-3xl font-bold">
      {HEADING}
      {count > 0 ? <span className="font-sans text-sm font-normal text-slate-400"> {formatNumber(count)} کالا</span> : null}
    </h1>
  ) : null;

  if (!items.length) {
    return (
      <section className="my-8 flex flex-col gap-6 text-slate-100">
        {heading}
        <EmptyCart text={EMPTY_TEXT} href={basePath} />
      </section>
    );
  }

  const shipCost = shipping.find((s) => s.id === ship)?.price ?? 0;
  const inCart = new Set(items.map((i) => i.product.id));
  const accessories = catalog.products
    .filter((p) => !inCart.has(p.id) && p.stock > 0 && p.categories.some((c) => ACCESSORY_CATEGORIES.includes(c)))
    .slice(0, 3);

  return (
    <section className="my-8 flex flex-col gap-6 text-slate-100">
      {heading}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-col divide-y divide-white/10 rounded-3xl bg-surface px-5 ring-1 ring-white/10">
            {items.map(({ product, qty, line }) => {
              const warranty = product.specs?.find(([k]) => k === "گارانتی")?.[1];
              return (
                <article key={product.id} className="flex gap-4 py-5">
                  <img src={product.image} alt="" className="size-24 shrink-0 rounded-xl object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <Link href={`${basePath}/product/${product.id}`} className="font-bold hover:text-white">{product.title}</Link>
                    {product.colors?.length ? <span className="text-xs text-slate-400">رنگ: {product.colors[0].name}</span> : null}
                    {warranty ? <span className="text-xs text-brand-ink">گارانتی {warranty}</span> : null}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                      <div className="flex h-10 items-center gap-1 rounded-xl px-1 ring-1 ring-white/15">
                        <button type="button" onClick={() => setQuantity(product.id, qty + 1)} disabled={qty >= product.stock} aria-label="افزایش" className="grid size-8 place-items-center text-brand disabled:opacity-30">
                          <Plus className="size-4" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold">{formatNumber(qty)}</span>
                        <button type="button" onClick={() => setQuantity(product.id, qty - 1)} aria-label={qty > 1 ? "کاهش" : "حذف"} className="grid size-8 place-items-center text-brand">
                          {qty > 1 ? <Minus className="size-4" /> : <Trash2 className="size-4" />}
                        </button>
                      </div>
                      <strong className="text-sm whitespace-nowrap">{formatNumber(line)} تومان</strong>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <fieldset className="flex flex-col gap-3 rounded-3xl bg-surface p-5 ring-1 ring-white/10">
            <legend className="sr-only">نحوه ارسال</legend>
            <strong>نحوه ارسال</strong>
            <div className="grid gap-2 sm:grid-cols-2">
              {shipping.map((s) => (
                <label key={s.id} className={cn("flex cursor-pointer items-center gap-3 rounded-xl p-3.5 ring-1", ship === s.id ? "bg-brand/15 ring-brand" : "ring-white/10")}>
                  <input type="radio" name="shipping" checked={ship === s.id} onChange={() => setShip(s.id)} className="size-4 accent-[var(--brand)]" />
                  <span className="flex flex-1 flex-col">
                    <span className="text-sm font-bold">{s.title}</span>
                    <span className="text-xs text-slate-400">{s.note}</span>
                  </span>
                  <span className="text-xs">{s.price ? `${formatNumber(s.price)} تومان` : "رایگان"}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {accessories.length ? (
            <div className="flex flex-col gap-3 rounded-3xl bg-surface p-5 ring-1 ring-white/10">
              <strong>لوازم جانبی پیشنهادی</strong>
              <div className="grid gap-2 sm:grid-cols-3">
                {accessories.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-2.5">
                    <img src={p.image} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <Link href={`${basePath}/product/${p.id}`} className="truncate text-xs hover:text-white">{p.title}</Link>
                      <span className="text-xs font-bold">{formatNumber(p.price)} تومان</span>
                    </div>
                    <button type="button" onClick={() => setQuantity(p.id, 1)} aria-label={`افزودن ${p.title}`} className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand text-white">
                      <Plus className="size-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <aside className="flex flex-col gap-3 rounded-3xl bg-surface p-6 ring-1 ring-white/10 lg:sticky lg:top-32 lg:w-96">
          <div className="flex justify-between text-sm text-slate-300"><span>قیمت کالاها</span><span>{formatNumber(gross)} تومان</span></div>
          {saved > 0 ? (
            <div className="flex justify-between text-sm text-brand-ink"><span>سود شما از خرید</span><span>{formatNumber(saved)} تومان</span></div>
          ) : null}
          <div className="flex justify-between text-sm text-slate-300"><span>هزینه ارسال</span><span>{shipCost ? `${formatNumber(shipCost)} تومان` : "رایگان"}</span></div>
          <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-bold"><span>قابل پرداخت</span><span>{formatNumber(total + shipCost)} تومان</span></div>
          <Link href={`${basePath}/checkout`} className="grid h-12 place-items-center rounded-xl bg-brand font-bold text-white shadow-lg shadow-brand/30">
            تأیید و ادامه خرید
          </Link>
          <span className="text-center text-xs text-slate-400">ضمانت اصالت و سلامت فیزیکی همه کالاها</span>
        </aside>
      </div>
    </section>
  );
}
