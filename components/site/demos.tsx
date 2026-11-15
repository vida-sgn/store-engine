/* eslint-disable @next/next/no-img-element -- تصاویر نمونه محلی‌اند و اندازه ثابت دارند */
"use client";

import { useState } from "react";
import { Check as CheckIcon, Minus, Plus, RotateCcw, Search, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);
const toman = (n: number) => `${fa(n)} تومان`;

export interface DemoTheme {
  id: string;
  name: string;
  storeType: string;
  brand: string;
  page: string;
  dark: boolean;
  images: string[];
}

/** نمونه زنده قالب‌ها: با انتخاب هر قالب، رنگ و چیدمان گوشی عوض می‌شود */
export function ThemeDemo({ themes }: { themes: DemoTheme[] }) {
  const [active, setActive] = useState(0);
  const theme = themes[active];
  const ink = theme.dark ? "#e5e7eb" : "#18181b";
  const surface = theme.dark ? "#121826" : "#ffffff";

  return (
    <div className="flex flex-col items-center gap-5">
      <div role="group" aria-label="انتخاب قالب" className="flex flex-wrap justify-center gap-2">
        {themes.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn("v-pill flex h-10 items-center gap-2 rounded-full px-4 text-sm font-bold", i === active ? "bg-v-ink text-white" : "bg-white/85 text-v-ink hover:bg-white")}
          >
            <span className="size-3 rounded-full ring-2 ring-white" style={{ background: t.brand }} />
            {t.name}
          </button>
        ))}
      </div>
      <div className="w-64 rounded-[34px] bg-v-ink p-2.5 shadow-2xl">
        <div className="flex h-[440px] flex-col gap-3 overflow-hidden rounded-[26px] p-3 transition-colors duration-500" style={{ background: theme.page, color: ink }}>
          <div className="flex items-center justify-between">
            <strong className="text-base">{theme.name}</strong>
            <span className="grid size-8 place-items-center rounded-full text-white" style={{ background: theme.brand }}>
              <ShoppingBag className="size-4" />
            </span>
          </div>
          <div className="flex h-9 items-center gap-2 rounded-full px-3 text-xs opacity-80" style={{ background: surface }}>
            <Search className="size-3.5" />
            جستجوی محصول…
          </div>
          <div className="relative h-32 overflow-hidden rounded-2xl">
            <img src={theme.images[0]} alt="" className="size-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-sm font-bold text-white">{theme.storeType}</span>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2">
            {theme.images.slice(1, 3).map((src, i) => (
              <div key={src} className="flex flex-col gap-1.5 rounded-2xl p-2" style={{ background: surface }}>
                <img src={src} alt="" className="aspect-square w-full rounded-xl object-cover" />
                <span className="h-2 w-4/5 rounded-full bg-current opacity-20" />
                <span className="flex items-center justify-between">
                  <span className="h-2 w-1/2 rounded-full bg-current opacity-40" />
                  <span className="grid size-6 place-items-center rounded-full text-white" style={{ background: theme.brand }}>
                    <Plus className="size-3.5" />
                  </span>
                </span>
                <span className="sr-only">محصول نمونه {fa(i + 1)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const colors = [
  { name: "مشکی", hex: "#18181b", stock: 7 },
  { name: "سفید", hex: "#f4f4f5", stock: 3 },
  { name: "سرمه‌ای", hex: "#1e3a8a", stock: 0 },
];
const editions = [
  { name: "استاندارد", price: 6_490_000 },
  { name: "همراه کیف سخت", price: 6_990_000 },
];

/** نمونه زنده تنوع محصول: هر ترکیب رنگ و نسخه قیمت و موجودی خودش را دارد */
export function VariantDemo() {
  const [color, setColor] = useState(0);
  const [edition, setEdition] = useState(0);
  const stock = colors[color].stock;

  return (
    <div className="w-full max-w-sm rounded-3xl bg-white p-4 shadow-xl">
      <img src="/demo/pixel/headphones2.jpg" alt="هدفون بی‌سیم نمونه" className="aspect-[4/3] w-full rounded-2xl object-cover" />
      <div className="flex flex-col gap-4 p-2 pt-4">
        <strong>هدفون بی‌سیم نویزگیر</strong>
        <fieldset>
          <legend className="mb-2 text-xs text-v-muted">
            رنگ: <span className="font-bold text-v-ink">{colors[color].name}</span>
          </legend>
          <div className="flex gap-2">
            {colors.map((c, i) => (
              <button key={c.name} type="button" aria-label={c.name} aria-pressed={i === color} onClick={() => setColor(i)} className={cn("size-10 rounded-full ring-2 ring-offset-2", i === color ? "ring-v-blue" : "ring-v-line")} style={{ background: c.hex }} />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-xs text-v-muted">نسخه</legend>
          <div className="grid grid-cols-2 gap-2">
            {editions.map((e, i) => (
              <button key={e.name} type="button" aria-pressed={i === edition} onClick={() => setEdition(i)} className={cn("h-11 rounded-xl border text-sm", i === edition ? "border-v-blue bg-v-sky/50 font-bold" : "border-v-line")}>
                {e.name}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex items-center justify-between border-t border-v-line pt-4" aria-live="polite">
          <span className={cn("rounded-full px-3 py-1 text-xs font-bold", stock === 0 ? "bg-[#ffe1cc] text-[#b34700]" : stock <= 3 ? "bg-[#fff3c4] text-[#7a5b00]" : "bg-v-lime text-[#2f6b0f]")}>
            {stock === 0 ? "ناموجود" : `${fa(stock)} عدد در انبار`}
          </span>
          <strong className="text-lg">{toman(editions[edition].price)}</strong>
        </div>
      </div>
    </div>
  );
}

const UNIT_PRICE = 1_450_000;
const DISCOUNT_PERCENT = 10;
const DISCOUNT_CAP = 300_000;
const carriers = [
  { name: "پست پیشتاز", price: 65_000, freeAbove: 3_000_000, note: "رایگان برای خرید بالای ۳ میلیون" },
  { name: "پیک همان روز", price: 90_000, freeAbove: null, note: "فقط شهر فروشگاه" },
];

/** نمونه زنده تسویه حساب با همان قاعده‌های واقعی: تخفیف با سقف، بعد ارسال رایگان روی مبلغ بعد از تخفیف */
export function CheckoutDemo() {
  const [quantity, setQuantity] = useState(2);
  const [coupon, setCoupon] = useState(false);
  const [carrier, setCarrier] = useState(0);
  const subtotal = UNIT_PRICE * quantity;
  const discount = coupon ? Math.min(Math.round((subtotal * DISCOUNT_PERCENT) / 100), DISCOUNT_CAP) : 0;
  const selected = carriers[carrier];
  const shipping = selected.freeAbove !== null && subtotal - discount >= selected.freeAbove ? 0 : selected.price;

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-3xl bg-white p-5 shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold">پاوربانک فست‌شارژ</span>
        <div className="flex h-10 items-center rounded-full border border-v-line">
          <button type="button" onClick={() => setQuantity((q) => Math.min(q + 1, 5))} disabled={quantity >= 5} aria-label="افزایش تعداد" className="grid size-10 place-items-center disabled:opacity-30">
            <Plus className="size-4" />
          </button>
          <span className="w-6 text-center text-sm font-bold" aria-live="polite">
            {fa(quantity)}
          </span>
          <button type="button" onClick={() => setQuantity((q) => Math.max(q - 1, 1))} disabled={quantity <= 1} aria-label="کاهش تعداد" className="grid size-10 place-items-center disabled:opacity-30">
            <Minus className="size-4" />
          </button>
        </div>
      </div>
      <button type="button" aria-pressed={coupon} onClick={() => setCoupon((v) => !v)} className={cn("flex h-12 items-center justify-between rounded-2xl border px-4 text-sm", coupon ? "border-v-blue bg-v-sky/50" : "border-dashed border-v-ink/25")}>
        <span>
          کد تخفیف <strong dir="ltr">WELCOME10</strong>
        </span>
        <span className="text-xs text-v-muted">{coupon ? "اعمال شد" : "برای اعمال بزنید"}</span>
      </button>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-xs text-v-muted">روش ارسال</legend>
        {carriers.map((c, i) => (
          <label key={c.name} className={cn("flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-sm", i === carrier ? "border-v-blue bg-v-sky/40" : "border-v-line")}>
            <input type="radio" name="demo-carrier" checked={i === carrier} onChange={() => setCarrier(i)} className="size-4 accent-[#4570ff]" />
            <span className="flex flex-1 flex-col">
              <span className="font-bold">{c.name}</span>
              <span className="text-xs text-v-muted">{c.note}</span>
            </span>
            <span className="text-xs">{fa(c.price)}</span>
          </label>
        ))}
      </fieldset>
      <dl className="flex flex-col gap-2 border-t border-v-line pt-4 text-sm" aria-live="polite">
        <div className="flex justify-between"><dt className="text-v-muted">جمع کالاها</dt><dd>{toman(subtotal)}</dd></div>
        {discount ? <div className="flex justify-between text-[#c2410c]"><dt>تخفیف ۱۰٪ (سقف ۳۰۰ هزار)</dt><dd>− {toman(discount)}</dd></div> : null}
        <div className="flex justify-between"><dt className="text-v-muted">ارسال</dt><dd>{shipping ? toman(shipping) : "رایگان"}</dd></div>
        <div className="flex justify-between text-base font-black"><dt>قابل پرداخت</dt><dd>{toman(subtotal - discount + shipping)}</dd></div>
      </dl>
    </div>
  );
}

const flow = [
  { key: "pending", label: "در انتظار پرداخت", action: "تأیید پرداخت" },
  { key: "processing", label: "در حال پردازش", action: "آماده ارسال شد" },
  { key: "packed", label: "آماده ارسال", action: "تحویل پست شد" },
  { key: "shipped", label: "ارسال شده", action: "تحویل مشتری شد" },
  { key: "delivered", label: "تحویل شده", action: null },
];

/** نمونه زنده مدیریت سفارش: همان مرحله‌هایی که فروشنده در پنل جلو می‌برد */
export function OrderFlowDemo() {
  const [step, setStep] = useState(1);
  const [cancelled, setCancelled] = useState(false);
  const current = flow[step];
  const canCancel = !cancelled && step <= 2;

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-3xl bg-white p-5 shadow-xl">
      <div className="flex items-center justify-between">
        <strong className="text-sm">سفارش #۱۲۴۸ · سارا م.</strong>
        <span className={cn("rounded-full px-3 py-1 text-xs font-bold", cancelled ? "bg-[#ffe1cc] text-[#b34700]" : "bg-v-sky text-v-blue-deep")} aria-live="polite">
          {cancelled ? "لغو شده" : current.label}
        </span>
      </div>
      <ol className="flex flex-col gap-3">
        {flow.map((s, i) => {
          const done = !cancelled && i <= step;
          return (
            <li key={s.key} className={cn("flex items-center gap-3 text-sm", done ? "text-v-ink" : "text-v-muted/60")}>
              <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", done ? "bg-v-blue text-white" : "border border-v-line")}>{done ? <CheckIcon className="size-3.5" strokeWidth={3} /> : null}</span>
              {s.label}
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap gap-2 border-t border-v-line pt-4">
        {!cancelled && current.action ? (
          <button type="button" onClick={() => setStep((s) => s + 1)} className="v-pill h-11 flex-1 rounded-full bg-v-blue px-4 text-sm font-bold text-white hover:bg-v-blue-deep">
            {current.action}
          </button>
        ) : null}
        {canCancel ? (
          <button type="button" onClick={() => setCancelled(true)} className="v-pill h-11 rounded-full border border-v-line px-4 text-sm">
            لغو سفارش
          </button>
        ) : null}
        {cancelled || !current.action ? (
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setCancelled(false);
            }}
            className="v-pill flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-v-line px-4 text-sm"
          >
            <RotateCcw className="size-4" />
            از نو
          </button>
        ) : null}
      </div>
      <p className="text-xs leading-6 text-v-muted">{cancelled ? "با لغو سفارش، کالاها خودکار به موجودی انبار برمی‌گردند." : "هر تغییر با زمان و نام کارمند در تاریخچه سفارش ثبت می‌شود."}</p>
    </div>
  );
}
