/* eslint-disable @next/next/no-img-element -- تصاویر محصول از بک‌اند می‌آیند */
"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Package, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { useAdmin } from "@/components/admin/session";
import { Badge, Card, ListState, PageHeader } from "@/components/admin/ui";
import type { DataResponse } from "@/lib/admin/api";
import { fa, faDateTime, faDay, toman } from "@/lib/admin/format";
import { statusTones } from "@/lib/admin/types";

interface Summary {
  today: { sales: number; orders: number };
  month: { sales: number; orders: number };
  products: number;
  customers: number;
  low_stock: number;
  out_of_stock: number;
  chart: { date: string; sales: number; orders: number }[];
  by_status: { status: string; label: string; count: number }[];
  top_products: { product_id: number; title: string; image: string; quantity: number; sales: number }[];
  recent_orders: { id: number; number: string; customer_name: string; status: string; status_label: string; total: number; created_at: string }[];
}

function Stat({ icon: Icon, label, value, hint, href }: { icon: typeof Package; label: string; value: string; hint?: string; href?: string }) {
  const body = (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-200">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon className="size-6" strokeWidth={1.8} />
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="text-xs text-slate-500">{label}</span>
        <strong className="text-base leading-7 text-slate-800">{value}</strong>
        {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </div>
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

/** نمودار میله‌ای فروش ۱۴ روز اخیر؛ هر میله با title مقدار دقیق را نشان می‌دهد */
function SalesChart({ days }: { days: Summary["chart"] }) {
  const max = Math.max(...days.map((d) => d.sales), 1);
  return (
    <div className="flex h-48 items-end gap-1.5" role="img" aria-label="فروش ۱۴ روز اخیر">
      {days.map((d) => (
        <div key={d.date} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5" title={`${faDay(d.date)}: ${toman(d.sales)} · ${fa(d.orders)} سفارش`}>
          <div className="w-full rounded-t-md bg-indigo-500/80 transition group-hover:bg-indigo-600" style={{ height: `${Math.max((d.sales / max) * 100, d.sales ? 3 : 1)}%` }} />
          <span className="text-[10px] whitespace-nowrap text-slate-400">{faDay(d.date).split(" ")[0]}</span>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { request, tenant, basePath, user, can } = useAdmin();
  const summary = useQuery({
    queryKey: ["dashboard", tenant],
    queryFn: () => request<DataResponse<Summary>>("/admin/dashboard"),
    enabled: can("dashboard.view"),
  });
  if (!can("dashboard.view")) {
    return <p className="py-20 text-center text-sm text-slate-500">{user.name}، از منوی کنار یکی از بخش‌هایی را که به آن دسترسی دارید باز کنید.</p>;
  }
  const d = summary.data?.data;

  return (
    <>
      <PageHeader title={`سلام ${user.name || ""}`} description="خلاصه وضعیت فروشگاه در یک نگاه" />
      <ListState loading={summary.isPending} error={summary.error} empty={false} onRetry={() => summary.refetch()} />
      {d ? (
        <div className="flex flex-col gap-5">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Stat icon={TrendingUp} label="فروش امروز" value={toman(d.today.sales)} hint={`${fa(d.today.orders)} سفارش`} />
            <Stat icon={ShoppingCart} label="فروش ۳۰ روز اخیر" value={toman(d.month.sales)} hint={`${fa(d.month.orders)} سفارش`} href={`${basePath}/orders`} />
            <Stat icon={Users} label="مشتری‌ها" value={fa(d.customers)} hint={`${fa(d.products)} محصول`} href={`${basePath}/customers`} />
            <Stat icon={AlertTriangle} label="نیازمند شارژ انبار" value={`${fa(d.out_of_stock)} ناموجود`} hint={`${fa(d.low_stock)} رو به اتمام`} href={`${basePath}/inventory?state=empty`} />
          </div>

          <div className="grid gap-5 xl:grid-cols-3">
            <Card title="فروش ۱۴ روز اخیر" className="xl:col-span-2">
              <SalesChart days={d.chart} />
            </Card>
            <Card title="سفارش‌ها بر اساس وضعیت">
              <ul className="flex flex-col gap-1">
                {d.by_status.map((s) => (
                  <li key={s.status}>
                    <Link href={`${basePath}/orders?status=${s.status}`} className="flex min-h-10 items-center justify-between rounded-lg px-2 text-sm hover:bg-slate-50">
                      <Badge tone={statusTones[s.status]}>{s.label}</Badge>
                      <strong>{fa(s.count)}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            <Card title="آخرین سفارش‌ها" action={<Link href={`${basePath}/orders`} className="text-sm text-indigo-600 hover:underline">همه سفارش‌ها</Link>}>
              {d.recent_orders.length ? (
                <ul className="flex flex-col divide-y divide-slate-100">
                  {d.recent_orders.map((o) => (
                    <li key={o.id}>
                      <Link href={`${basePath}/orders/${o.id}`} className="flex items-center justify-between gap-3 py-3 text-sm hover:text-indigo-700">
                        <span className="flex min-w-0 flex-col">
                          <span className="truncate font-medium">{o.customer_name || "—"}</span>
                          <span className="text-xs text-slate-500">
                            #{o.number} · {faDateTime(o.created_at)}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-3">
                          <Badge tone={statusTones[o.status]}>{o.status_label}</Badge>
                          <strong className="whitespace-nowrap">{toman(o.total)}</strong>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-8 text-center text-sm text-slate-500">هنوز سفارشی ثبت نشده است</p>
              )}
            </Card>
            <Card title="پرفروش‌های ۳۰ روز اخیر">
              {d.top_products.length ? (
                <ul className="flex flex-col divide-y divide-slate-100">
                  {d.top_products.map((p) => (
                    <li key={p.product_id}>
                      <Link href={`${basePath}/products/${p.product_id}`} className="flex items-center gap-3 py-2.5 text-sm hover:text-indigo-700">
                        {p.image ? <img src={p.image} alt="" className="size-11 shrink-0 rounded-lg object-cover ring-1 ring-slate-200" /> : <span className="size-11 shrink-0 rounded-lg bg-slate-100" />}
                        <span className="min-w-0 flex-1 truncate">{p.title}</span>
                        <span className="shrink-0 text-xs text-slate-500">{fa(p.quantity)} عدد</span>
                        <strong className="shrink-0 whitespace-nowrap">{toman(p.sales)}</strong>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-8 text-center text-sm text-slate-500">هنوز فروشی ثبت نشده است</p>
              )}
            </Card>
          </div>
        </div>
      ) : null}
    </>
  );
}
