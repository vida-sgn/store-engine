"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Plus, Search } from "lucide-react";
import { useAdmin } from "@/components/admin/session";
import { Badge, Card, Input, ListState, PageHeader, Pagination, tableStyles } from "@/components/admin/ui";
import type { DataResponse, ListResponse } from "@/lib/admin/api";
import { fa, faDateTime, toman } from "@/lib/admin/format";
import { paymentStatus, statusTones, type Order, type OrderMeta } from "@/lib/admin/types";
import { cn } from "@/lib/utils";

export default function OrdersPage() {
  const { request, tenant, basePath, can } = useAdmin();
  const params = useSearchParams();
  const [filters, setFilters] = useState({ q: "", status: params.get("status") ?? "", page: 1 });
  const set = (patch: Partial<typeof filters>) => setFilters((f) => ({ ...f, page: 1, ...patch }));

  // برچسب وضعیت‌ها از سرور می‌آید تا با ماشین حالت بک‌اند یکی بماند
  const meta = useQuery({ queryKey: ["orders-meta", tenant], queryFn: () => request<DataResponse<OrderMeta>>("/admin/orders/meta"), staleTime: Infinity });
  const list = useQuery({
    queryKey: ["orders", tenant, filters],
    queryFn: () => request<ListResponse<Order>>("/admin/orders", { query: filters }),
    placeholderData: keepPreviousData,
  });
  const rows = list.data?.data ?? [];
  const tabs = [{ key: "", label: "همه" }, ...(meta.data?.data.statuses ?? [])];

  return (
    <>
      <PageHeader
        title="سفارش‌ها"
        description={list.data ? `${fa(list.data.meta.total)} سفارش` : undefined}
        actions={
          can("order.manage") ? (
            <Link href={`${basePath}/orders/new`} className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-500">
              <Plus className="size-4" />
              ثبت سفارش دستی
            </Link>
          ) : null
        }
      />
      <Card className="[&>div]:p-0">
        <div role="tablist" aria-label="وضعیت سفارش" className="flex gap-1 overflow-x-auto border-b border-slate-100 px-3 pt-3">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={filters.status === t.key}
              onClick={() => set({ status: t.key })}
              className={cn("shrink-0 rounded-t-lg border-b-2 px-3 py-2.5 text-sm", filters.status === t.key ? "border-indigo-600 font-bold text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800")}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="relative border-b border-slate-100 p-3">
          <Search className="pointer-events-none absolute top-1/2 right-6 size-4 -translate-y-1/2 text-slate-400" />
          <Input type="search" value={filters.q} onChange={(e) => set({ q: e.target.value })} placeholder="شماره سفارش، نام یا موبایل مشتری، کد رهگیری…" aria-label="جستجو" className="max-w-md ps-9" />
        </div>
        <ListState loading={list.isPending} error={list.error} empty={!rows.length} emptyText="سفارشی با این مشخصات پیدا نشد" onRetry={() => list.refetch()} />
        {rows.length ? (
          <div className={tableStyles.wrap}>
            <table className={tableStyles.table}>
              <thead>
                <tr>
                  <th className={tableStyles.th}>سفارش</th>
                  <th className={tableStyles.th}>مشتری</th>
                  <th className={tableStyles.th}>مبلغ</th>
                  <th className={tableStyles.th}>پرداخت</th>
                  <th className={tableStyles.th}>وضعیت</th>
                  <th className={tableStyles.th}>تاریخ</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o) => (
                  <tr key={o.id} className={tableStyles.row}>
                    <td className={tableStyles.td}>
                      <Link href={`${basePath}/orders/${o.id}`} className="font-medium text-indigo-700 hover:underline" dir="ltr">
                        #{o.number}
                      </Link>
                      <span className="block text-xs text-slate-500">{fa(o.item_count)} قلم</span>
                    </td>
                    <td className={tableStyles.td}>
                      {o.customer_name || "—"}
                      <span className="block text-xs text-slate-500" dir="ltr">
                        {o.customer_mobile}
                      </span>
                    </td>
                    <td className={`${tableStyles.td} whitespace-nowrap`}>{toman(o.total)}</td>
                    <td className={tableStyles.td}>
                      <Badge tone={paymentStatus[o.payment_status].tone}>{paymentStatus[o.payment_status].label}</Badge>
                      <span className="mt-1 block text-xs text-slate-500">{o.payment_method_label}</span>
                    </td>
                    <td className={tableStyles.td}>
                      <Badge tone={statusTones[o.status]}>{o.status_label}</Badge>
                    </td>
                    <td className={`${tableStyles.td} text-xs whitespace-nowrap text-slate-500`}>{faDateTime(o.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {list.data ? <Pagination page={list.data.meta.page} perPage={list.data.meta.per_page} total={list.data.meta.total} onPage={(page) => setFilters((f) => ({ ...f, page }))} /> : null}
      </Card>
    </>
  );
}
