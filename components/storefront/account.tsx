/* eslint-disable @next/next/no-img-element -- تصاویر محصول از بک‌اند می‌آیند */
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { Badge, Button, FormError } from "@/components/admin/ui";
import { LoginForm } from "@/components/auth/login-form";
import { api, type DataResponse, type ListResponse } from "@/lib/admin/api";
import { fa, faDateTime, toman } from "@/lib/admin/format";
import { paymentStatus, statusTones, type Order } from "@/lib/admin/types";
import { useCustomer } from "./customer";
import { useStore } from "./store-context";

const panel = "rounded-2xl border border-zinc-200 bg-white p-5";
/** مشتری فقط تا پیش از ارسال می‌تواند خودش سفارش را لغو کند (همان قاعده بک‌اند) */
const cancellable = new Set(["pending_payment", "processing"]);

function OrderCard({ order, onChanged }: { order: Order; onChanged: () => void }) {
  const { shopSlug, basePath } = useStore();
  const [detail, setDetail] = useState<Order | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggle = async () => {
    setOpen((v) => !v);
    if (detail) return;
    try {
      setDetail((await api<DataResponse<Order>>(shopSlug, `/store/orders/${order.number}`)).data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "جزئیات سفارش دریافت نشد");
    }
  };
  const cancel = async () => {
    if (!window.confirm("این سفارش لغو شود؟")) return;
    setBusy(true);
    setError(null);
    try {
      await api(shopSlug, `/store/orders/${order.number}/cancel`, { method: "POST" });
      onChanged();
    } catch (e) {
      setError(e instanceof Error ? e.message : "لغو سفارش انجام نشد");
    } finally {
      setBusy(false);
    }
  };

  return (
    <article className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <strong dir="ltr" className="text-right">#{order.number}</strong>
          <span className="text-xs text-zinc-500">
            {faDateTime(order.created_at)} · {fa(order.item_count)} قلم
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={statusTones[order.status]}>{order.status_label}</Badge>
          <Badge tone={paymentStatus[order.payment_status].tone}>{paymentStatus[order.payment_status].label}</Badge>
          <strong className="text-sm whitespace-nowrap">{toman(order.total)}</strong>
        </div>
      </div>
      {order.tracking_code ? (
        <p className="mt-3 text-sm text-zinc-600">
          کد رهگیری مرسوله: <strong dir="ltr">{order.tracking_code}</strong>
        </p>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={toggle} aria-expanded={open}>
          {open ? "بستن جزئیات" : "جزئیات سفارش"}
        </Button>
        {cancellable.has(order.status) ? (
          <Button variant="danger" size="sm" loading={busy} onClick={cancel}>
            لغو سفارش
          </Button>
        ) : null}
      </div>
      {error ? <p className="mt-3 text-xs text-rose-600">{error}</p> : null}
      {open && detail ? (
        <div className="mt-4 flex flex-col gap-3 border-t border-zinc-100 pt-4 text-sm">
          <ul className="flex flex-col gap-3">
            {detail.items?.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                {item.image ? <img src={item.image} alt="" className="size-12 shrink-0 rounded-lg object-cover ring-1 ring-zinc-200" /> : null}
                {item.product_id ? (
                  <Link href={`${basePath}/product/${item.product_id}`} className="min-w-0 flex-1 truncate hover:underline">
                    {item.title}
                  </Link>
                ) : (
                  <span className="min-w-0 flex-1 truncate">{item.title}</span>
                )}
                <span className="shrink-0 text-xs text-zinc-500">×{fa(item.quantity)}</span>
                <span className="shrink-0 whitespace-nowrap">{toman(item.total)}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs leading-6 text-zinc-600">
            تحویل به {detail.address.receiver}، {detail.address.state}، {detail.address.city}، {detail.address.address} · {detail.carrier_name} · {detail.payment_method_label}
          </p>
        </div>
      ) : null}
    </article>
  );
}

/** حساب مشتری: سفارش‌ها با وضعیت و امکان لغو پیش از ارسال */
export function Account() {
  const { shopSlug, basePath } = useStore();
  const { state, reload, logout } = useCustomer();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const customer = state.status === "ready" ? state.customer : null;

  const loadOrders = useCallback(async () => {
    try {
      setOrders((await api<ListResponse<Order>>(shopSlug, "/store/orders", { query: { per_page: 50 } })).data);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "سفارش‌ها دریافت نشد");
    }
  }, [shopSlug]);

  useEffect(() => {
    // فهرست سفارش‌ها بعد از مشخص شدن مشتری؛ نتیجه با setState داخل loadOrders ثبت می‌شود
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (customer) void loadOrders();
  }, [customer, loadOrders]);

  const shell = (children: React.ReactNode) => (
    <section dir="rtl" className="mx-auto my-6 flex w-full max-w-3xl flex-col gap-5 px-4 text-zinc-800">
      {children}
    </section>
  );
  if (state.status === "loading") return shell(<p className="py-16 text-center text-sm text-zinc-500">در حال بارگذاری…</p>);
  if (state.status === "error") return shell(<FormError message={state.message} />);
  if (!customer) {
    return shell(
      <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
        <h1 className="text-center text-lg font-black">ورود به حساب کاربری</h1>
        <LoginForm tenant={shopSlug} variant="brand" onDone={reload} />
      </div>
    );
  }

  return shell(
    <>
      <div className={`${panel} flex flex-wrap items-center justify-between gap-3`}>
        <div className="flex flex-col">
          <h1 className="text-lg font-black">{customer.name || "حساب من"}</h1>
          <span dir="ltr" className="text-right text-sm text-zinc-500">{customer.mobile}</span>
        </div>
        <Button
          variant="outline"
          onClick={async () => {
            await logout();
            setOrders(null);
          }}
        >
          <LogOut className="size-4" />
          خروج
        </Button>
      </div>
      <h2 className="font-bold">سفارش‌های من</h2>
      <FormError message={error} />
      {orders === null && !error ? <p className="py-8 text-center text-sm text-zinc-500">در حال بارگذاری…</p> : null}
      {orders?.length === 0 ? (
        <div className={`${panel} flex flex-col items-center gap-3 py-10 text-center`}>
          <p className="text-sm text-zinc-600">هنوز سفارشی ثبت نکرده‌اید.</p>
          <Link href={basePath} className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">
            شروع خرید
          </Link>
        </div>
      ) : null}
      {orders?.map((order) => <OrderCard key={order.id} order={order} onChanged={loadOrders} />)}
    </>
  );
}
