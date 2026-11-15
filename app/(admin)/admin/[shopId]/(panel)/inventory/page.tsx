/* eslint-disable @next/next/no-img-element -- تصاویر محصول از بک‌اند می‌آیند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Search, SlidersHorizontal } from "lucide-react";
import { NumberInput } from "@/components/admin/form-fields";
import { useAdmin } from "@/components/admin/session";
import { Badge, Button, Card, Field, FormError, Input, ListState, Modal, PageHeader, Pagination, Select, tableStyles } from "@/components/admin/ui";
import type { ListResponse } from "@/lib/admin/api";
import { fa, faDateTime } from "@/lib/admin/format";
import type { Named } from "@/lib/admin/types";
import { cn } from "@/lib/utils";

interface StockRow {
  variant_id: number;
  product_id: number;
  product_title: string;
  variant_label: string;
  sku: string;
  image: string;
  total: number;
  levels: { warehouse_id: number; warehouse: string; quantity: number }[];
}

interface Movement {
  id: number;
  product_title: string;
  variant_label: string;
  warehouse: string;
  delta: number;
  reason: string;
  note: string;
  user_name: string;
  created_at: string;
}

const states = [
  { key: "", label: "همه" },
  { key: "low", label: "رو به اتمام" },
  { key: "empty", label: "ناموجود" },
];

const reasons: Record<string, string> = { initial: "موجودی اولیه", adjustment: "اصلاح دستی", order: "فروش", return: "برگشت از سفارش" };

function AdjustDialog({ row, onClose }: { row: StockRow; onClose: () => void }) {
  const { request, tenant } = useAdmin();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"in" | "out">("in");
  const [amount, setAmount] = useState<number | null>(null);
  const [warehouseId, setWarehouseId] = useState("");
  const [note, setNote] = useState("");
  const warehouses = useQuery({ queryKey: ["options", tenant, "/admin/warehouses"], queryFn: () => request<ListResponse<Named>>("/admin/warehouses", { query: { all: 1 } }) });
  const adjust = useMutation({
    mutationFn: () => request("/admin/inventory/adjust", { method: "POST", body: { variant_id: row.variant_id, warehouse_id: Number(warehouseId) || 0, delta: (mode === "in" ? 1 : -1) * (amount ?? 0), note } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory", tenant] });
      queryClient.invalidateQueries({ queryKey: ["products", tenant] });
      onClose();
    },
  });

  return (
    <Modal
      open
      onClose={onClose}
      title="تغییر موجودی"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            انصراف
          </Button>
          <Button loading={adjust.isPending} disabled={!amount} onClick={() => adjust.mutate()}>
            ثبت
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm text-slate-600">
          <strong>{row.product_title}</strong>
          {row.variant_label ? ` — ${row.variant_label}` : ""} · موجودی فعلی {fa(row.total)} عدد
        </p>
        <div role="radiogroup" aria-label="نوع تغییر" className="grid grid-cols-2 gap-2">
          {(["in", "out"] as const).map((m) => (
            <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={cn("h-10 rounded-xl border text-sm", mode === m ? "border-indigo-600 bg-indigo-50 font-bold text-indigo-700" : "border-slate-200 text-slate-600")}>
              {m === "in" ? "ورود به انبار (+)" : "خروج از انبار (−)"}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="تعداد" required>
            <NumberInput value={amount} onChange={(v) => setAmount(v == null ? null : Math.abs(Math.trunc(v)))} />
          </Field>
          <Field label="انبار">
            <Select value={warehouseId} onChange={(e) => setWarehouseId(e.target.value)}>
              <option value="">انبار پیش‌فرض</option>
              {warehouses.data?.data.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label="توضیح (اختیاری)">
          <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="مثلاً رسید خرید شماره ۱۲" />
        </Field>
        <FormError message={adjust.error?.message} />
      </div>
    </Modal>
  );
}

export default function InventoryPage() {
  const { request, tenant, basePath, can } = useAdmin();
  const params = useSearchParams();
  const [tab, setTab] = useState<"stock" | "movements">("stock");
  const [filters, setFilters] = useState({ q: "", state: params.get("state") ?? "", page: 1 });
  const [movementsPage, setMovementsPage] = useState(1);
  const [adjusting, setAdjusting] = useState<StockRow | null>(null);

  const stock = useQuery({
    queryKey: ["inventory", tenant, "stock", filters],
    queryFn: () => request<ListResponse<StockRow>>("/admin/inventory", { query: filters }),
    placeholderData: keepPreviousData,
    enabled: tab === "stock",
  });
  const movements = useQuery({
    queryKey: ["inventory", tenant, "movements", movementsPage],
    queryFn: () => request<ListResponse<Movement>>("/admin/inventory/movements", { query: { page: movementsPage } }),
    placeholderData: keepPreviousData,
    enabled: tab === "movements",
  });
  const rows = stock.data?.data ?? [];

  return (
    <>
      <PageHeader title="وضعیت موجودی" description="موجودی هر تنوع کالا در انبارها و دفتر ورود و خروج" />
      <Card className="[&>div]:p-0">
        <div role="tablist" className="flex gap-1 border-b border-slate-100 px-3 pt-3">
          {([["stock", "موجودی کالاها"], ["movements", "گردش انبار"]] as const).map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)} className={cn("rounded-t-lg border-b-2 px-3 py-2.5 text-sm", tab === key ? "border-indigo-600 font-bold text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800")}>
              {label}
            </button>
          ))}
        </div>

        {tab === "stock" ? (
          <>
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 p-3">
              <div className="relative min-w-52 flex-1">
                <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400" />
                <Input type="search" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value, page: 1 })} placeholder="نام یا کد کالا…" aria-label="جستجو" className="ps-9" />
              </div>
              <div role="group" aria-label="وضعیت موجودی" className="flex rounded-xl border border-slate-200 p-0.5">
                {states.map((s) => (
                  <button key={s.key} type="button" aria-pressed={filters.state === s.key} onClick={() => setFilters({ ...filters, state: s.key, page: 1 })} className={cn("h-9 rounded-lg px-3 text-sm", filters.state === s.key ? "bg-indigo-600 text-white" : "text-slate-600")}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <ListState loading={stock.isPending} error={stock.error} empty={!rows.length} emptyText="کالایی در این وضعیت نیست" onRetry={() => stock.refetch()} />
            {rows.length ? (
              <div className={tableStyles.wrap}>
                <table className={tableStyles.table}>
                  <thead>
                    <tr>
                      <th className={tableStyles.th}>کالا</th>
                      <th className={tableStyles.th}>موجودی کل</th>
                      <th className={tableStyles.th}>به تفکیک انبار</th>
                      <th className={tableStyles.th}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.variant_id} className={tableStyles.row}>
                        <td className={tableStyles.td}>
                          <Link href={`${basePath}/products/${r.product_id}`} className="flex items-center gap-3 hover:text-indigo-700">
                            {r.image ? <img src={r.image} alt="" loading="lazy" className="size-11 shrink-0 rounded-lg object-cover ring-1 ring-slate-200" /> : <span className="size-11 shrink-0 rounded-lg bg-slate-100" />}
                            <span className="flex min-w-0 flex-col">
                              <span className="line-clamp-1 font-medium">{r.product_title}</span>
                              <span className="text-xs text-slate-500">{[r.variant_label, r.sku].filter(Boolean).join(" · ") || "—"}</span>
                            </span>
                          </Link>
                        </td>
                        <td className={tableStyles.td}>{r.total === 0 ? <Badge tone="red">ناموجود</Badge> : <strong>{fa(r.total)} عدد</strong>}</td>
                        <td className={`${tableStyles.td} text-xs text-slate-600`}>{r.levels.filter((l) => l.quantity > 0).map((l) => `${l.warehouse}: ${fa(l.quantity)}`).join(" · ") || "—"}</td>
                        <td className={`${tableStyles.td} w-40 whitespace-nowrap`}>
                          {can("inventory.manage") ? (
                            <Button variant="outline" size="sm" onClick={() => setAdjusting(r)}>
                              <SlidersHorizontal className="size-3.5" />
                              تغییر موجودی
                            </Button>
                          ) : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {stock.data ? <Pagination page={stock.data.meta.page} perPage={stock.data.meta.per_page} total={stock.data.meta.total} onPage={(page) => setFilters({ ...filters, page })} /> : null}
          </>
        ) : (
          <>
            <ListState loading={movements.isPending} error={movements.error} empty={!movements.data?.data.length} emptyText="هنوز گردشی ثبت نشده است" onRetry={() => movements.refetch()} />
            {movements.data?.data.length ? (
              <div className={tableStyles.wrap}>
                <table className={tableStyles.table}>
                  <thead>
                    <tr>
                      <th className={tableStyles.th}>کالا</th>
                      <th className={tableStyles.th}>تغییر</th>
                      <th className={tableStyles.th}>دلیل</th>
                      <th className={tableStyles.th}>انبار</th>
                      <th className={tableStyles.th}>ثبت‌کننده</th>
                      <th className={tableStyles.th}>زمان</th>
                    </tr>
                  </thead>
                  <tbody>
                    {movements.data.data.map((m) => (
                      <tr key={m.id} className={tableStyles.row}>
                        <td className={tableStyles.td}>
                          <span className="line-clamp-1">{m.product_title}</span>
                          {m.variant_label ? <span className="text-xs text-slate-500">{m.variant_label}</span> : null}
                        </td>
                        <td className={tableStyles.td}>
                          <strong dir="ltr" className={m.delta > 0 ? "text-emerald-600" : "text-rose-600"}>
                            {m.delta > 0 ? "+" : "−"}
                            {fa(Math.abs(m.delta))}
                          </strong>
                        </td>
                        <td className={tableStyles.td}>
                          {reasons[m.reason] ?? m.reason}
                          {m.note ? <span className="block text-xs text-slate-500">{m.note}</span> : null}
                        </td>
                        <td className={tableStyles.td}>{m.warehouse || "—"}</td>
                        <td className={tableStyles.td}>{m.user_name || "سیستم"}</td>
                        <td className={`${tableStyles.td} text-xs whitespace-nowrap text-slate-500`}>{faDateTime(m.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {movements.data ? <Pagination page={movements.data.meta.page} perPage={movements.data.meta.per_page} total={movements.data.meta.total} onPage={setMovementsPage} /> : null}
          </>
        )}
      </Card>
      {adjusting ? <AdjustDialog row={adjusting} onClose={() => setAdjusting(null)} /> : null}
    </>
  );
}
