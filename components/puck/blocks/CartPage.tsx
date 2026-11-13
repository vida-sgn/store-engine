/* eslint-disable @next/next/no-img-element -- تصاویر از CDN فروشگاه می‌آیند و داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { AddToCart } from "@/components/storefront/add-to-cart";
import { useCartSummary } from "@/components/storefront/cart-summary";
import { useStore } from "@/components/storefront/store-context";
import { themeCartPages } from "@/components/themes/cart-pages";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { customBg, fontStyle, textOr, toneSurface, type SectionFont, type Tone } from "./shared";

export interface CartPageProps {
  /** عنوان صفحه؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  /** متن حالت سبد خالی */
  emptyText?: string;
  showHeading?: boolean;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

/** صفحه سبد مارکت: فهرست اقلام کنار خلاصه سفارش و باکس اسنپ‌پی */
function MarketCartPage({ showHeading = true, heading, emptyText }: CartPageProps) {
  const HEADING = textOr(heading, "سبد خرید");
  const EMPTY_TEXT = textOr(emptyText, "سبد خرید شما خالی است");

  const { basePath, shopTitle, snappPay } = useStore();
  const { items, count, total, saved, gross } = useCartSummary();

  // عنوان در سبد خالی هم دیده می‌شود؛ عدد کنارش فقط وقتی کالایی در سبد هست
  const headingBlock = showHeading ? (
    <div className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand-text">
        <ShoppingCart className="size-5" />
      </span>
      <div className="flex flex-col">
        <h1 className="font-display text-xl leading-tight font-black text-zinc-900 md:text-2xl">{HEADING}</h1>
        {count > 0 ? (
          <span className="text-xs font-medium text-zinc-600">({formatNumber(count)} کالا)</span>
        ) : null}
      </div>
    </div>
  ) : null;

  if (!items.length) {
    return (
      <section dir="rtl" className="my-4 flex flex-col gap-4">
        {headingBlock}
        <EmptyCart text={EMPTY_TEXT} href={basePath} />
      </section>
    );
  }

  return (
    <section dir="rtl" className="my-4 flex flex-col gap-4">
      {headingBlock}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="flex-1 rounded-3xl bg-white px-5 py-2 ring-1 ring-zinc-200">
          {items.map(({ product, qty, line, saved: itemSaved }) => (
            <article key={product.id} className="flex gap-4 border-b border-zinc-100 py-4 last:border-0">
              <div className="flex shrink-0 flex-col items-center gap-2">
                <img src={product.image} alt="" className="size-24 object-contain mix-blend-multiply" />
                <AddToCart product={product} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <Link href={`${basePath}/product/${product.id}`} className="text-sm leading-7 font-bold text-zinc-800 hover:text-brand">
                  {product.title}
                </Link>
                <span className="text-xs text-zinc-600">ضمانت اصالت و سلامت فیزیکی کالا · فروشنده: {shopTitle}</span>
                {itemSaved > 0 ? <span className="text-xs text-brand">{formatNumber(itemSaved)} تومان تخفیف</span> : null}
                <strong className="mt-auto text-lg">
                  {formatNumber(line)} <span className="text-xs font-normal text-zinc-600">تومان</span>
                </strong>
                <span className="sr-only">تعداد {formatNumber(qty)}</span>
              </div>
            </article>
          ))}
        </div>
        <aside className="flex flex-col gap-3 lg:sticky lg:top-24 lg:w-[340px]">
          <div className="flex flex-col gap-3 rounded-3xl bg-white p-5 ring-1 ring-zinc-200">
            <Row label={`قیمت کالاها (${formatNumber(count)})`} value={gross} />
            {saved > 0 ? <Row label="سود شما از خرید" value={saved} accent /> : null}
            <div className="flex justify-between border-t border-zinc-100 pt-3 font-bold">
              <span>جمع سبد خرید</span>
              <span>{formatNumber(total)} تومان</span>
            </div>
            <Link href={`${basePath}/checkout`} className="flex h-12 items-center justify-center rounded-xl bg-brand font-bold text-on-brand">
              ثبت سفارش
            </Link>
          </div>
          {snappPay ? (
            <section className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg bg-[#0798ed] px-3.5 py-3 text-white">
              <div className="grid gap-1">
                <strong className="text-[15px] font-extrabold">خرید اقساطی با اسنپ‌پی!</strong>
                <span className="text-[11px] text-white/80">
                  پرداخت ماهانه (۴ قسط) <b className="text-[13px] text-white">{formatNumber(Math.ceil(total / 4))} تومان</b>
                </span>
              </div>
              <img src={snappPay.productLogo} alt="Snapp Pay" className="h-[42px] w-[72px] object-contain" />
            </section>
          ) : null}
        </aside>
      </div>
    </section>
  );
}

function Row({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={accent ? "flex justify-between text-sm font-bold text-brand" : "flex justify-between text-sm text-zinc-600"}>
      <span>{label}</span>
      <span>{formatNumber(value)} تومان</span>
    </div>
  );
}

export function EmptyCart({ text, href }: { text: string; href: string }) {
  return (
    <section dir="rtl" className="my-10 flex flex-col items-center gap-3 text-center">
      <ShoppingCart className="size-16 opacity-25" />
      <p className="font-bold">{text}</p>
      <Link href={href} className="rounded-xl bg-brand px-6 py-3 text-sm font-bold text-on-brand">
        رفتن به فروشگاه
      </Link>
    </section>
  );
}

/** صفحه سبد خرید؛ هر تم چیدمان خودش را دارد (انتخاب زمان ارسال، نمونه هدیه، بسته‌بندی هدیه و …) */
export const CartPage = ({ background = "none", font, weight, ...props }: CartPageProps) => {
  const { themeId } = useStore();
  const Variant = themeCartPages[themeId] ?? MarketCartPage;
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
