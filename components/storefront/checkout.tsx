/* eslint-disable @next/next/no-img-element -- تصاویر محصول از بک‌اند می‌آیند */
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button, Field, FormError, Input, Textarea } from "@/components/admin/ui";
import { LoginForm } from "@/components/auth/login-form";
import { api, ApiError, type DataResponse } from "@/lib/admin/api";
import { fa, toman } from "@/lib/admin/format";
import type { Address, Order } from "@/lib/admin/types";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import { useCartSummary } from "./cart-summary";
import { useCustomer } from "./customer";
import { useStore } from "./store-context";

interface SavedAddress extends Address {
  id: number;
  is_default: boolean;
}

interface Carrier {
  id: number;
  name: string;
  price: number;
  free_above: number | null;
  delivery_days: string;
}

interface PaymentMethod {
  key: string;
  label: string;
  description: string;
}

interface Totals {
  subtotal: number;
  discount_total: number;
  shipping_total: number;
  total: number;
  discount_code: string;
}

const emptyAddress: Address = { receiver: "", phone: "", state: "", city: "", address: "", postal_code: "", plaque: "", unit: "" };
const panel = "rounded-2xl border border-zinc-200 bg-white p-5";

/** گزینه رادیویی کارت‌مانند (آدرس، روش ارسال، روش پرداخت) */
function Choice({ checked, onSelect, name, title, note, trailing }: { checked: boolean; onSelect: () => void; name: string; title: string; note?: string; trailing?: string }) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition", checked ? "border-brand bg-brand/5" : "border-zinc-200 hover:border-zinc-300")}>
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="size-4 accent-[var(--brand)]" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-medium text-zinc-800">{title}</span>
        {note ? <span className="text-xs leading-6 text-zinc-500">{note}</span> : null}
      </span>
      {trailing ? <span className="shrink-0 text-xs text-zinc-600">{trailing}</span> : null}
    </label>
  );
}

/** تسویه حساب: ورود، نشانی، روش ارسال و پرداخت؛ مبلغ‌ها را همیشه بک‌اند حساب می‌کند. */
export function Checkout() {
  const { shopSlug, basePath, live } = useStore();
  const { items } = useCartSummary();
  const { setQuantity } = useCart(shopSlug);
  const { state, reload } = useCustomer();

  const [addresses, setAddresses] = useState<SavedAddress[] | null>(null);
  const [addressId, setAddressId] = useState<number | "new">("new");
  const [draft, setDraft] = useState<Address>(emptyAddress);
  const [carriers, setCarriers] = useState<Carrier[]>([]);
  const [carrierId, setCarrierId] = useState<number | null>(null);
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [method, setMethod] = useState("");
  const [discountInput, setDiscountInput] = useState("");
  const [discount, setDiscount] = useState("");
  const [note, setNote] = useState("");
  const [totals, setTotals] = useState<Totals | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);

  const customer = state.status === "ready" ? state.customer : null;
  const lines = useMemo(() => items.flatMap(({ product, qty }) => (product.variantId ? [{ variant_id: product.variantId, quantity: qty }] : [])), [items]);
  const address = addressId === "new" ? draft : (addresses?.find((a) => a.id === addressId) ?? draft);
  const city = address.city.trim();

  // آدرس‌های ذخیره‌شده و روش‌های پرداخت بعد از ورود
  useEffect(() => {
    if (!customer) return;
    let cancelled = false;
    Promise.all([api<DataResponse<SavedAddress[]>>(shopSlug, "/store/addresses"), api<DataResponse<PaymentMethod[]>>(shopSlug, "/store/payment-methods")])
      .then(([saved, pay]) => {
        if (cancelled) return;
        setAddresses(saved.data);
        const preferred = saved.data.find((a) => a.is_default) ?? saved.data[0];
        if (preferred) setAddressId(preferred.id);
        else setDraft((d) => ({ ...d, receiver: d.receiver || customer.name, phone: d.phone || customer.mobile }));
        setMethods(pay.data);
        setMethod((m) => m || pay.data.find((p) => p.key === "online")?.key || pay.data[0]?.key || "");
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [customer, shopSlug]);

  // روش‌های ارسال به شهر مقصد بستگی دارند
  useEffect(() => {
    if (!customer) return;
    let cancelled = false;
    const id = setTimeout(() => {
      api<DataResponse<Carrier[]>>(shopSlug, "/store/carriers", { query: { city } })
        .then((res) => {
          if (cancelled) return;
          setCarriers(res.data);
          setCarrierId((current) => (res.data.some((c) => c.id === current) ? current : (res.data[0]?.id ?? null)));
        })
        .catch(() => undefined);
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [customer, shopSlug, city]);

  // پیش‌فاکتور: با هر تغییر سبد، کد تخفیف یا روش ارسال از بک‌اند گرفته می‌شود
  const quoteKey = JSON.stringify({ items: lines, discount_code: discount, carrier_id: carrierId ?? 0, city });
  useEffect(() => {
    if (!live || !lines.length) return;
    let cancelled = false;
    const id = setTimeout(() => {
      api<DataResponse<{ totals: Totals }>>(shopSlug, "/store/checkout/quote", { method: "POST", body: JSON.parse(quoteKey) })
        .then((res) => {
          if (cancelled) return;
          setTotals(res.data.totals);
          setQuoteError(null);
        })
        .catch((e) => {
          if (cancelled) return;
          setQuoteError(e instanceof Error ? e.message : "محاسبه مبلغ انجام نشد");
          // کد تخفیف نامعتبر کنار گذاشته می‌شود تا بقیه مبلغ‌ها دوباره حساب شوند
          if (e instanceof ApiError && e.code.startsWith("discount_")) setDiscount("");
        });
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [live, lines.length, quoteKey, shopSlug]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setPlacing(true);
    setError(null);
    try {
      let deliverTo = address;
      // نشانی تازه اول در دفترچه مشتری ذخیره می‌شود تا دفعه بعد آماده باشد
      if (addressId === "new") {
        const saved = await api<DataResponse<SavedAddress>>(shopSlug, "/store/addresses", { method: "POST", body: draft });
        deliverTo = saved.data;
        setAddresses((list) => [saved.data, ...(list ?? [])]);
        setAddressId(saved.data.id);
      }
      const res = await api<DataResponse<Order>>(shopSlug, "/store/orders", {
        method: "POST",
        body: { items: lines, discount_code: discount, carrier_id: carrierId ?? 0, address: deliverTo, payment_method: method, note },
      });
      for (const { product } of items) setQuantity(product.id, 0);
      setPlaced(res.data);
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof ApiError ? err : new ApiError(0, "unknown", "ثبت سفارش انجام نشد"));
    } finally {
      setPlacing(false);
    }
  };

  const shell = (children: React.ReactNode) => (
    <section dir="rtl" className="mx-auto my-6 w-full max-w-5xl px-4 text-zinc-800">
      {children}
    </section>
  );

  if (placed) {
    return shell(
      <div className={cn(panel, "flex flex-col items-center gap-3 py-12 text-center")}>
        <CheckCircle2 className="size-14 text-emerald-500" strokeWidth={1.5} />
        <h1 className="text-xl font-black">سفارش شما ثبت شد</h1>
        <p className="text-sm leading-7 text-zinc-600">
          شماره سفارش <strong dir="ltr">{placed.number}</strong> · مبلغ {toman(placed.total)} · {placed.payment_method_label}
          <br />
          وضعیت: {placed.status_label}
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <Link href={`${basePath}/account`} className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">
            پیگیری سفارش‌ها
          </Link>
          <Link href={basePath} className="rounded-xl border border-zinc-200 px-5 py-2.5 text-sm">
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    );
  }
  if (!live) {
    return shell(<p className={cn(panel, "py-12 text-center text-sm text-zinc-600")}>این فروشگاه نمایشی است و خرید آنلاین در آن فعال نیست.</p>);
  }
  if (!items.length) {
    return shell(
      <div className={cn(panel, "flex flex-col items-center gap-3 py-12 text-center")}>
        <p className="font-bold">سبد خرید شما خالی است</p>
        <Link href={basePath} className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">
          رفتن به فروشگاه
        </Link>
      </div>
    );
  }
  if (state.status === "loading") return shell(<p className="py-16 text-center text-sm text-zinc-500">در حال بارگذاری…</p>);
  if (state.status === "error") return shell(<FormError message={state.message} />);
  if (!customer) {
    return shell(
      <div className="mx-auto flex max-w-sm flex-col gap-4">
        <h1 className="text-center text-lg font-black">برای ثبت سفارش وارد شوید</h1>
        <p className="text-center text-sm text-zinc-500">با شماره موبایل؛ اگر حساب ندارید همین‌جا ساخته می‌شود.</p>
        <LoginForm tenant={shopSlug} variant="brand" onDone={reload} />
      </div>
    );
  }

  const fieldError = (name: string) => error?.fields[name] ?? error?.fields[`address.${name}`];
  const setField = (key: keyof Address) => (e: { target: { value: string } }) => setDraft((d) => ({ ...d, [key]: e.target.value }));
  const generalError = error && !Object.keys(error.fields).length ? error.message : error ? "برخی فیلدها نیاز به اصلاح دارند." : null;

  return shell(
    <form onSubmit={submit} className="flex flex-col gap-5">
      <h1 className="text-xl font-black">تسویه حساب</h1>
      <div className="grid gap-5 lg:grid-cols-[1fr_340px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-5">
          <fieldset className={cn(panel, "flex flex-col gap-3")}>
            <legend className="sr-only">نشانی تحویل</legend>
            <h2 className="font-bold">نشانی تحویل</h2>
            {addresses?.map((a) => (
              <Choice key={a.id} name="address" checked={addressId === a.id} onSelect={() => setAddressId(a.id)} title={a.receiver} note={`${a.state}، ${a.city}، ${a.address}`} trailing={a.phone} />
            ))}
            {addresses?.length ? <Choice name="address" checked={addressId === "new"} onSelect={() => setAddressId("new")} title="نشانی تازه" /> : null}
            {addressId === "new" ? (
              <div className="grid gap-4 pt-1 sm:grid-cols-2">
                <Field label="نام گیرنده" required error={fieldError("receiver")}>
                  <Input value={draft.receiver} onChange={setField("receiver")} autoComplete="name" />
                </Field>
                <Field label="موبایل گیرنده" required error={fieldError("phone")}>
                  <Input dir="ltr" inputMode="tel" value={draft.phone} onChange={setField("phone")} autoComplete="tel" />
                </Field>
                <Field label="استان" required error={fieldError("state")}>
                  <Input value={draft.state} onChange={setField("state")} autoComplete="address-level1" />
                </Field>
                <Field label="شهر" required error={fieldError("city")}>
                  <Input value={draft.city} onChange={setField("city")} autoComplete="address-level2" />
                </Field>
                <Field label="نشانی کامل" required error={fieldError("address")} className="sm:col-span-2">
                  <Textarea value={draft.address} onChange={setField("address")} className="min-h-20" autoComplete="street-address" />
                </Field>
                <Field label="کد پستی" error={fieldError("postal_code")}>
                  <Input dir="ltr" inputMode="numeric" value={draft.postal_code} onChange={setField("postal_code")} autoComplete="postal-code" />
                </Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="پلاک">
                    <Input value={draft.plaque} onChange={setField("plaque")} />
                  </Field>
                  <Field label="واحد">
                    <Input value={draft.unit} onChange={setField("unit")} />
                  </Field>
                </div>
              </div>
            ) : null}
          </fieldset>

          <fieldset className={cn(panel, "flex flex-col gap-3")}>
            <legend className="sr-only">روش ارسال</legend>
            <h2 className="font-bold">روش ارسال</h2>
            {carriers.length ? (
              carriers.map((c) => (
                <Choice
                  key={c.id}
                  name="carrier"
                  checked={carrierId === c.id}
                  onSelect={() => setCarrierId(c.id)}
                  title={c.name}
                  note={[c.delivery_days, c.free_above != null ? `رایگان برای خرید بالای ${toman(c.free_above)}` : ""].filter(Boolean).join(" · ")}
                  trailing={c.price ? toman(c.price) : "رایگان"}
                />
              ))
            ) : (
              <p className="text-sm text-zinc-500">برای این شهر روش ارسالی تعریف نشده است.</p>
            )}
            {error?.fields.carrier_id ? <span className="text-xs text-rose-600">{error.fields.carrier_id}</span> : null}
          </fieldset>

          <fieldset className={cn(panel, "flex flex-col gap-3")}>
            <legend className="sr-only">روش پرداخت</legend>
            <h2 className="font-bold">روش پرداخت</h2>
            {methods.map((m) => (
              <Choice key={m.key} name="payment" checked={method === m.key} onSelect={() => setMethod(m.key)} title={m.label} note={m.description} />
            ))}
            {error?.fields.payment_method ? <span className="text-xs text-rose-600">{error.fields.payment_method}</span> : null}
          </fieldset>

          <div className={panel}>
            <Field label="توضیح سفارش (اختیاری)">
              <Textarea value={note} onChange={(e) => setNote(e.target.value)} className="min-h-20" />
            </Field>
          </div>
        </div>

        <aside className={cn(panel, "flex flex-col gap-4 lg:sticky lg:top-28")}>
          <h2 className="font-bold">خلاصه سفارش</h2>
          <ul className="flex max-h-64 flex-col gap-3 overflow-y-auto">
            {items.map(({ product, qty, line }) => (
              <li key={product.id} className="flex items-center gap-3 text-sm">
                <img src={product.image} alt="" className="size-12 shrink-0 rounded-lg object-cover ring-1 ring-zinc-200" />
                <span className="line-clamp-2 min-w-0 flex-1 text-xs leading-5">{product.title}</span>
                <span className="shrink-0 text-xs text-zinc-500">×{fa(qty)}</span>
                <span className="shrink-0 text-xs font-bold whitespace-nowrap">{fa(line)}</span>
              </li>
            ))}
          </ul>
          <div className="flex gap-2 border-t border-zinc-100 pt-4">
            <Input dir="ltr" value={discountInput} onChange={(e) => setDiscountInput(e.target.value)} placeholder="کد تخفیف" aria-label="کد تخفیف" />
            <Button variant="outline" disabled={!discountInput.trim()} onClick={() => setDiscount(discountInput.trim())}>
              اعمال
            </Button>
          </div>
          {quoteError ? <span className="text-xs text-rose-600">{quoteError}</span> : null}
          {totals ? (
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between"><dt className="text-zinc-500">جمع کالاها</dt><dd>{toman(totals.subtotal)}</dd></div>
              {totals.discount_total ? (
                <div className="flex justify-between text-rose-600"><dt>تخفیف ({totals.discount_code})</dt><dd>− {toman(totals.discount_total)}</dd></div>
              ) : null}
              <div className="flex justify-between"><dt className="text-zinc-500">ارسال</dt><dd>{carrierId ? (totals.shipping_total ? toman(totals.shipping_total) : "رایگان") : "—"}</dd></div>
              <div className="flex justify-between border-t border-zinc-100 pt-3 text-base font-black"><dt>قابل پرداخت</dt><dd>{toman(totals.total)}</dd></div>
            </dl>
          ) : null}
          <FormError message={generalError} />
          <Button type="submit" variant="brand" loading={placing} disabled={!carrierId || !method} className="h-12">
            ثبت سفارش
          </Button>
          <span className="text-center text-xs text-zinc-500">ورود با {customer.mobile}</span>
        </aside>
      </div>
    </form>
  );
}
