/* eslint-disable @next/next/no-img-element -- تصاویر محصول از بک‌اند می‌آیند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useAdmin } from "@/components/admin/session";
import { Badge, Button, Card, ConfirmDialog, Input, ListState, PageHeader, Pagination, Select, tableStyles } from "@/components/admin/ui";
import type { ListResponse } from "@/lib/admin/api";
import { fa, toman } from "@/lib/admin/format";
import { productStatus, type Named, type ProductSummary } from "@/lib/admin/types";

export default function ProductsPage() {
  const { request, tenant, basePath, can } = useAdmin();
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState({ q: "", status: "", stock: "", category_id: "", page: 1 });
  const [deleting, setDeleting] = useState<ProductSummary | null>(null);
  const set = (patch: Partial<typeof filters>) => setFilters((f) => ({ ...f, page: 1, ...patch }));

  const list = useQuery({
    queryKey: ["products", tenant, filters],
    queryFn: () => request<ListResponse<ProductSummary>>("/admin/products", { query: filters }),
    placeholderData: keepPreviousData,
  });
  const categories = useQuery({ queryKey: ["options", tenant, "/admin/categories"], queryFn: () => request<ListResponse<Named>>("/admin/categories", { query: { all: 1 } }) });
  const remove = useMutation({
    mutationFn: (id: number) => request(`/admin/products/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products", tenant] });
      setDeleting(null);
    },
  });
  const rows = list.data?.data ?? [];
  const canManage = can("product.manage");

  return (
    <>
      <PageHeader
        title="همه محصولات"
        description={list.data ? `${fa(list.data.meta.total)} محصول` : undefined}
        actions={
          canManage ? (
            <Link href={`${basePath}/products/new`} className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-500">
              <Plus className="size-4" />
              افزودن محصول
            </Link>
          ) : null
        }
      />
      <Card className="[&>div]:p-0">
        <div className="flex flex-wrap gap-2 border-b border-slate-100 p-3">
          <div className="relative min-w-52 flex-1">
            <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400" />
            <Input type="search" value={filters.q} onChange={(e) => set({ q: e.target.value })} placeholder="جستجوی نام یا کد کالا…" aria-label="جستجو" className="ps-9" />
          </div>
          <Select value={filters.category_id} onChange={(e) => set({ category_id: e.target.value })} aria-label="دسته‌بندی" className="w-44">
            <option value="">همه دسته‌ها</option>
            {categories.data?.data.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
          <Select value={filters.status} onChange={(e) => set({ status: e.target.value })} aria-label="وضعیت" className="w-36">
            <option value="">همه وضعیت‌ها</option>
            {Object.entries(productStatus).map(([key, s]) => (
              <option key={key} value={key}>
                {s.label}
              </option>
            ))}
          </Select>
          <Select value={filters.stock} onChange={(e) => set({ stock: e.target.value })} aria-label="موجودی" className="w-36">
            <option value="">همه موجودی‌ها</option>
            <option value="in">موجود</option>
            <option value="out">ناموجود</option>
          </Select>
        </div>
        <ListState loading={list.isPending} error={list.error} empty={!rows.length} emptyText="محصولی با این مشخصات پیدا نشد" onRetry={() => list.refetch()} />
        {rows.length ? (
          <div className={tableStyles.wrap}>
            <table className={tableStyles.table}>
              <thead>
                <tr>
                  <th className={tableStyles.th}>محصول</th>
                  <th className={tableStyles.th}>قیمت</th>
                  <th className={tableStyles.th}>موجودی</th>
                  <th className={tableStyles.th}>وضعیت</th>
                  <th className={tableStyles.th}></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id} className={tableStyles.row}>
                    <td className={tableStyles.td}>
                      <Link href={`${basePath}/products/${p.id}`} className="flex items-center gap-3 hover:text-indigo-700">
                        {p.image ? <img src={p.image} alt="" loading="lazy" className="size-12 shrink-0 rounded-lg object-cover ring-1 ring-slate-200" /> : <span className="size-12 shrink-0 rounded-lg bg-slate-100" />}
                        <span className="flex min-w-0 flex-col">
                          <span className="line-clamp-1 font-medium">{p.title}</span>
                          <span className="text-xs text-slate-500">
                            {p.sku || "بدون کد"}
                            {p.variant_count > 1 ? ` · ${fa(p.variant_count)} تنوع` : ""}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className={`${tableStyles.td} whitespace-nowrap`}>
                      {p.is_inquiry ? (
                        <span className="text-slate-500">استعلامی</span>
                      ) : (
                        <span className="flex flex-col">
                          {toman(p.price)}
                          {p.compare_at_price ? <s className="text-xs text-slate-400">{fa(p.compare_at_price)}</s> : null}
                        </span>
                      )}
                    </td>
                    <td className={tableStyles.td}>{p.total_stock > 0 ? <span>{fa(p.total_stock)} عدد</span> : <Badge tone="red">ناموجود</Badge>}</td>
                    <td className={tableStyles.td}>
                      <Badge tone={productStatus[p.status].tone}>{productStatus[p.status].label}</Badge>
                    </td>
                    <td className={`${tableStyles.td} w-24`}>
                      <div className="flex justify-end gap-1">
                        <Link href={`${basePath}/products/${p.id}`} aria-label="ویرایش" className="grid size-8 place-items-center rounded-xl text-slate-600 hover:bg-slate-100">
                          <Pencil className="size-4" />
                        </Link>
                        {canManage ? (
                          <Button variant="ghost" size="sm" onClick={() => setDeleting(p)} aria-label="حذف" className="text-rose-600 hover:bg-rose-50">
                            <Trash2 className="size-4" />
                          </Button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {list.data ? <Pagination page={list.data.meta.page} perPage={list.data.meta.per_page} total={list.data.meta.total} onPage={(page) => setFilters((f) => ({ ...f, page }))} /> : null}
      </Card>
      <ConfirmDialog
        open={deleting != null}
        title="حذف محصول"
        message={remove.error?.message ?? `«${deleting?.title ?? ""}» با همه تنوع‌ها و موجودی‌اش حذف شود؟ سفارش‌های قبلی این کالا دست‌نخورده می‌مانند.`}
        loading={remove.isPending}
        onConfirm={() => deleting && remove.mutate(deleting.id)}
        onClose={() => {
          setDeleting(null);
          remove.reset();
        }}
      />
    </>
  );
}
