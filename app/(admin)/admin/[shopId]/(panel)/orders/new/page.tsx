/* eslint-disable @next/next/no-img-element -- تصاویر محصول از بک‌اند می‌آیند */
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Minus, Plus, Search, Trash2 } from "lucide-react";
import { useAdmin } from "@/components/admin/session";
import { Button, Card, Field, FormError, Input, PageHeader, Select, Textarea } from "@/components/admin/ui";
import { ApiError, type DataResponse, type ListResponse } from "@/lib/admin/api";
import { fa, toman } from "@/lib/admin/format";
import type { Address, Named, Order, OrderMeta, Product, ProductSummary } from "@/lib/admin/types";

interface Line {
  product: Product;
  variantId: number;
  quantity: number;
}

interface Quote {
  totals: { subtotal: number; discount_total: number; shipping_total: number; total: number; carrier_name: string };
}

const emptyAddress: Address = { receiver: "", phone: "", state: "", city: "", address: "", postal_code: "", plaque: "", unit: "" };

const variantLabel = (v: Product["variants"][number]) => [v.color_name, v.size, v.guarantee_name].filter(Boolean).join(" / ") || "پیش‌فرض";

/** ثبت سفارش دستی (تلفنی یا حضوری): مشتری با موبایل پیدا یا ساخته می‌شود. */
export default function NewOrderPage() {
  const { request, tenant, basePath } = useAdmin();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [customer, setCustomer] = useState({ mobile: "", name: "" });
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [carrierId, setCarrierId] = useState("");
  const [method, setMethod] = useState("");
  const [discount, setDiscount] = useState("");
  const [note, setNote] = useState("");

  const meta = useQuery({ queryKey: ["orders-meta", tenant], queryFn: () => request<DataResponse<OrderMeta>>("/admin/orders/meta"), staleTime: Infinity });
  const carriers = useQuery({ queryKey: ["options", tenant, "/admin/carriers"], queryFn: () => request<ListResponse<Named & { enabled: boolean }>>("/admin/carriers", { query: { all: 1 } }) });
  const results = useQuery({
    queryKey: ["order-product-search", tenant, search],
    queryFn: () => request<ListResponse<ProductSummary>>("/admin/products", { query: { q: search, status: "active", stock: "in", per_page: 6 } }),
    enabled: search.trim().length >= 2,
  });

  const addProduct = useMutation({
    mutationFn: (id: number) => request<DataResponse<Product>>(`/admin/products/${id}`),
    onSuccess: ({ data: product }) => {
      const variant = product.variants.find((v) => v.is_default && (v.stock ?? 0) > 0) ?? product.variants.find((v) => (v.stock ?? 0) > 0);
      if (!variant?.id) return;
      setLines((current) => (current.some((l) => l.variantId === variant.id) ? current : [...current, { product, variantId: variant.id!, quantity: 1 }]));
      setSearch("");
    },
  });

  const items = lines.map((l) => ({ variant_id: l.variantId, quantity: l.quantity }));
  const quoteInput = { items, discount_code: discount.trim(), carrier_id: Number(carrierId) || 0, city: address.city };
  const quoteKey = JSON.stringify(quoteInput);
  // پیش‌فاکتور با کمی تأخیر بعد از آخرین تغییر گرفته می‌شود تا هر ضربه کلید یک درخواست نشود
  const [debouncedKey, setDebouncedKey] = useState(quoteKey);
  useEffect(() => {
    const id = setTimeout(() => setDebouncedKey(quoteKey), 400);
    return () => clearTimeout(id);
  }, [quoteKey]);
  const quote = useQuery({
    queryKey: ["order-quote", tenant, debouncedKey],
    queryFn: () => request<DataResponse<Quote>>("/admin/orders/quote", { method: "POST", body: JSON.parse(debouncedKey) }),
    enabled: lines.length > 0,
    retry: false,
  });

  const place = useMutation({
    mutationFn: () =>
      request<DataResponse<Order>>("/admin/orders", {
        method: "POST",
        body: { ...quoteInput, address: { ...address, phone: address.phone || customer.mobile, receiver: address.receiver || customer.name }, payment_method: method, note, customer_mobile: customer.mobile, customer_name: customer.name },
      }),
    onSuccess: (res) => router.push(`${basePath}/orders/${res.data.id}`),
  });
  const errors = place.error instanceof ApiError ? place.error.fields : {};
  const setLine = (variantId: number, patch: Partial<Line>) => setLines((current) => current.map((l) => (l.variantId === variantId ? { ...l, ...patch } : l)));
  const totals = quote.data?.data.totals;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        place.mutate();
      }}
    >
      <PageHeader
        title="ثبت سفارش دستی"
        description="برای سفارش‌های تلفنی یا حضوری؛ قیمت و موجودی از کاتالوگ خوانده می‌شود"
        actions={
          <Button type="submit" loading={place.isPending} disabled={!lines.length}>
            ثبت سفارش
          </Button>
        }
      />
      {place.error && !Object.keys(errors).length ? (
        <div className="mb-4">
          <FormError message={place.error.message} />
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card title="کالاها">
            <div className="relative">
              <Search className="pointer-events-none absolute top-3 right-3 size-4 text-slate-400" />
              <Input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="نام یا کد کالا را بنویسید…" aria-label="جستجوی کالا" className="ps-9" />
              {search.trim().length >= 2 ? (
                <ul className="absolute inset-x-0 top-11 z-10 flex max-h-72 flex-col overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
                  {results.isPending ? <li className="px-3 py-3 text-sm text-slate-500">در حال جستجو…</li> : null}
                  {results.data && !results.data.data.length ? <li className="px-3 py-3 text-sm text-slate-500">کالای موجودی با این نام پیدا نشد</li> : null}
                  {results.data?.data.map((p) => (
                    <li key={p.id}>
                      <button type="button" disabled={addProduct.isPending} onClick={() => addProduct.mutate(p.id)} className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-right text-sm hover:bg-slate-50">
                        {p.image ? <img src={p.image} alt="" className="size-10 shrink-0 rounded-lg object-cover" /> : <span className="size-10 shrink-0 rounded-lg bg-slate-100" />}
                        <span className="min-w-0 flex-1 truncate">{p.title}</span>
                        <span className="shrink-0 text-xs text-slate-500">{fa(p.total_stock)} عدد</span>
                        <strong className="shrink-0 whitespace-nowrap">{toman(p.price)}</strong>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            {errors.items ? <p className="mt-2 text-xs text-rose-600">{errors.items}</p> : null}
            {lines.length ? (
              <ul className="mt-4 flex flex-col divide-y divide-slate-100">
                {lines.map((line) => {
                  const variant = line.product.variants.find((v) => v.id === line.variantId)!;
                  const max = variant.stock ?? 0;
                  return (
                    <li key={line.variantId} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                      {line.product.images[0] ? <img src={line.product.images[0]} alt="" className="size-12 shrink-0 rounded-lg object-cover ring-1 ring-slate-200" /> : null}
                      <div className="flex min-w-40 flex-1 flex-col gap-1">
                        <span className="font-medium">{line.product.title}</span>
                        {line.product.variants.length > 1 ? (
                          <Select value={line.variantId} onChange={(e) => setLine(line.variantId, { variantId: Number(e.target.value), quantity: 1 })} aria-label="تنوع" className="h-8 max-w-xs text-xs">
                            {line.product.variants.map((v) => (
                              <option key={v.id} value={v.id} disabled={(v.stock ?? 0) < 1 || (v.id !== line.variantId && lines.some((l) => l.variantId === v.id))}>
                                {variantLabel(v)} · {toman(v.price)} · {fa(v.stock ?? 0)} عدد
                              </option>
                            ))}
                          </Select>
                        ) : (
                          <span className="text-xs text-slate-500">{fa(max)} عدد در انبار</span>
                        )}
                      </div>
                      <div className="flex h-9 items-center rounded-xl border border-slate-200">
                        <button type="button" onClick={() => setLine(line.variantId, { quantity: Math.min(line.quantity + 1, max) })} disabled={line.quantity >= max} aria-label="افزایش" className="grid size-9 place-items-center disabled:opacity-30">
                          <Plus className="size-4" />
                        </button>
                        <span className="w-7 text-center font-bold">{fa(line.quantity)}</span>
                        <button type="button" onClick={() => setLine(line.variantId, { quantity: Math.max(line.quantity - 1, 1) })} disabled={line.quantity <= 1} aria-label="کاهش" className="grid size-9 place-items-center disabled:opacity-30">
                          <Minus className="size-4" />
                        </button>
                      </div>
                      <strong className="w-32 text-left whitespace-nowrap">{toman((variant.price ?? 0) * line.quantity)}</strong>
                      <Button variant="ghost" size="sm" className="text-rose-600 hover:bg-rose-50" onClick={() => setLines((current) => current.filter((l) => l.variantId !== line.variantId))} aria-label="حذف از سفارش">
                        <Trash2 className="size-4" />
                      </Button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="py-8 text-center text-sm text-slate-500">کالایی اضافه نشده است؛ از جستجوی بالا کالا انتخاب کنید.</p>
            )}
          </Card>

          <Card title="مشتری و نشانی تحویل">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="موبایل مشتری" required error={errors.customer_mobile} help="اگر حسابی با این شماره نباشد ساخته می‌شود">
                <Input dir="ltr" inputMode="tel" value={customer.mobile} onChange={(e) => setCustomer({ ...customer, mobile: e.target.value })} placeholder="09xxxxxxxxx" />
              </Field>
              <Field label="نام مشتری">
                <Input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />
              </Field>
              <Field label="نام گیرنده" error={errors["address.receiver"]} help="خالی بماند نام مشتری استفاده می‌شود">
                <Input value={address.receiver} onChange={(e) => setAddress({ ...address, receiver: e.target.value })} />
              </Field>
              <Field label="موبایل گیرنده" error={errors["address.phone"]} help="خالی بماند موبایل مشتری استفاده می‌شود">
                <Input dir="ltr" inputMode="tel" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} />
              </Field>
              <Field label="استان" required error={errors["address.state"]}>
                <Input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
              </Field>
              <Field label="شهر" required error={errors["address.city"]}>
                <Input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
              </Field>
              <Field label="نشانی کامل" required error={errors["address.address"]} className="sm:col-span-2">
                <Textarea value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} className="min-h-20" />
              </Field>
              <Field label="کد پستی" error={errors["address.postal_code"]}>
                <Input dir="ltr" inputMode="numeric" value={address.postal_code} onChange={(e) => setAddress({ ...address, postal_code: e.target.value })} />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="پلاک">
                  <Input value={address.plaque} onChange={(e) => setAddress({ ...address, plaque: e.target.value })} />
                </Field>
                <Field label="واحد">
                  <Input value={address.unit} onChange={(e) => setAddress({ ...address, unit: e.target.value })} />
                </Field>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card title="ارسال و پرداخت">
            <div className="flex flex-col gap-4">
              <Field label="روش ارسال" required error={errors.carrier_id}>
                <Select value={carrierId} onChange={(e) => setCarrierId(e.target.value)}>
                  <option value="">انتخاب کنید</option>
                  {carriers.data?.data.filter((c) => c.enabled).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="روش پرداخت" required error={errors.payment_method}>
                <Select value={method} onChange={(e) => setMethod(e.target.value)}>
                  <option value="">انتخاب کنید</option>
                  {meta.data?.data.payment_methods.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="کد تخفیف">
                <Input dir="ltr" value={discount} onChange={(e) => setDiscount(e.target.value)} />
              </Field>
              <Field label="یادداشت سفارش">
                <Textarea value={note} onChange={(e) => setNote(e.target.value)} className="min-h-20" />
              </Field>
            </div>
          </Card>
          <Card title="پیش‌فاکتور">
            {!lines.length ? (
              <p className="text-sm text-slate-500">بعد از افزودن کالا محاسبه می‌شود.</p>
            ) : quote.error ? (
              <FormError message={quote.error.message} />
            ) : totals ? (
              <dl className="flex flex-col gap-2 text-sm">
                <div className="flex justify-between"><dt className="text-slate-500">جمع کالاها</dt><dd>{toman(totals.subtotal)}</dd></div>
                {totals.discount_total ? <div className="flex justify-between text-rose-600"><dt>تخفیف</dt><dd>− {toman(totals.discount_total)}</dd></div> : null}
                <div className="flex justify-between"><dt className="text-slate-500">ارسال</dt><dd>{carrierId ? (totals.shipping_total ? toman(totals.shipping_total) : "رایگان") : "انتخاب نشده"}</dd></div>
                <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold"><dt>قابل پرداخت</dt><dd>{toman(totals.total)}</dd></div>
              </dl>
            ) : (
              <p className="text-sm text-slate-500">در حال محاسبه…</p>
            )}
          </Card>
        </div>
      </div>
    </form>
  );
}
