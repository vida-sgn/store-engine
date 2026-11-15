"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Search } from "lucide-react";
import { useAdmin } from "@/components/admin/session";
import { Badge, Button, Card, Field, FormError, Input, ListState, Modal, PageHeader, Pagination, Select, Switch, tableStyles } from "@/components/admin/ui";
import { ApiError, type ListResponse } from "@/lib/admin/api";
import { fa, faDate, toman } from "@/lib/admin/format";
import type { Named } from "@/lib/admin/types";

interface User {
  id: number;
  name: string;
  mobile: string;
  email: string;
  is_staff: boolean;
  suspended: boolean;
  has_password: boolean;
  roles: string[];
  role_ids: number[];
  orders_count: number;
  total_spent: number;
  created_at: string;
}

function UserDialog({ user, onClose }: { user: User | null; onClose: () => void }) {
  const { request, tenant, can, user: me } = useAdmin();
  const queryClient = useQueryClient();
  const canRoles = can("role.manage");
  const [form, setForm] = useState({ name: user?.name ?? "", mobile: user?.mobile ?? "", email: user?.email ?? "", is_staff: user?.is_staff ?? false, suspended: user?.suspended ?? false, role_ids: user?.role_ids ?? [], password: "" });
  const roles = useQuery({ queryKey: ["options", tenant, "/admin/roles"], queryFn: () => request<ListResponse<Named>>("/admin/roles", { query: { all: 1 } }), enabled: canRoles });

  const save = useMutation({
    mutationFn: () => {
      const body: Record<string, unknown> = { name: form.name, mobile: form.mobile, email: form.email, suspended: form.suspended };
      // نقش و دسترسی فقط وقتی فرستاده می‌شود که کاربر اجازه تغییرش را دارد
      if (canRoles) Object.assign(body, { is_staff: form.is_staff, role_ids: form.is_staff ? form.role_ids : [] });
      if (form.password) body.password = form.password;
      return request(user ? `/admin/customers/${user.id}` : "/admin/customers", { method: user ? "PUT" : "POST", body });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers", tenant] });
      onClose();
    },
  });
  const errors = save.error instanceof ApiError ? save.error.fields : {};
  const isSelf = user?.id === me.id;

  return (
    <Modal
      open
      onClose={onClose}
      wide
      title={user ? "ویرایش کاربر" : "کاربر تازه"}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            انصراف
          </Button>
          <Button loading={save.isPending} onClick={() => save.mutate()}>
            {user ? "ذخیره تغییرات" : "افزودن کاربر"}
          </Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {save.error && !Object.keys(errors).length ? (
          <div className="sm:col-span-2">
            <FormError message={save.error.message} />
          </div>
        ) : null}
        <Field label="نام و نام خانوادگی">
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field label="شماره موبایل" required error={errors.mobile}>
          <Input dir="ltr" inputMode="tel" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="09xxxxxxxxx" aria-invalid={Boolean(errors.mobile)} />
        </Field>
        <Field label="ایمیل" error={errors.email}>
          <Input dir="ltr" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
        <Field label={user?.has_password ? "رمز عبور تازه" : "رمز عبور"} error={errors.password} help="خالی بماند تغییری نمی‌کند؛ کاربر همیشه می‌تواند با کد پیامکی وارد شود">
          <Input dir="ltr" type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </Field>
        <div className="flex flex-col gap-1 sm:col-span-2">
          <Switch checked={form.suspended} onChange={(v) => setForm({ ...form, suspended: v })} label="حساب مسدود است (امکان ورود و خرید ندارد)" disabled={isSelf} />
          {errors.suspended ? <span className="text-xs text-rose-600">{errors.suspended}</span> : null}
        </div>
        {canRoles ? (
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:col-span-2">
            <Switch checked={form.is_staff} onChange={(v) => setForm({ ...form, is_staff: v })} label="کارمند فروشگاه (دسترسی به پنل مدیریت)" disabled={isSelf} />
            {errors.is_staff ? <span className="text-xs text-rose-600">{errors.is_staff}</span> : null}
            {form.is_staff ? (
              <fieldset>
                <legend className="mb-2 text-xs font-bold text-slate-500">نقش‌ها</legend>
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  {roles.data?.data.map((r) => (
                    <label key={r.id} className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
                      <input type="checkbox" checked={form.role_ids.includes(r.id)} onChange={() => setForm({ ...form, role_ids: form.role_ids.includes(r.id) ? form.role_ids.filter((id) => id !== r.id) : [...form.role_ids, r.id] })} className="size-4 accent-indigo-600" />
                      {r.name}
                    </label>
                  ))}
                </div>
                {errors.role_ids ? <span className="text-xs text-rose-600">{errors.role_ids}</span> : null}
              </fieldset>
            ) : null}
          </div>
        ) : null}
      </div>
    </Modal>
  );
}

export default function CustomersPage() {
  const { request, tenant, basePath, can } = useAdmin();
  const params = useSearchParams();
  const [filters, setFilters] = useState({ q: params.get("q") ?? "", kind: "", page: 1 });
  const [editing, setEditing] = useState<User | "new" | null>(null);
  const list = useQuery({
    queryKey: ["customers", tenant, filters],
    queryFn: () => request<ListResponse<User>>("/admin/customers", { query: filters }),
    placeholderData: keepPreviousData,
  });
  const rows = list.data?.data ?? [];
  const canManage = can("customer.manage");

  return (
    <>
      <PageHeader
        title="کاربران"
        description="مشتری‌ها و کارمندان فروشگاه"
        actions={
          canManage ? (
            <Button onClick={() => setEditing("new")}>
              <Plus className="size-4" />
              افزودن کاربر
            </Button>
          ) : null
        }
      />
      <Card className="[&>div]:p-0">
        <div className="flex flex-wrap gap-2 border-b border-slate-100 p-3">
          <div className="relative min-w-52 flex-1">
            <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400" />
            <Input type="search" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value, page: 1 })} placeholder="نام، موبایل یا ایمیل…" aria-label="جستجو" className="ps-9" />
          </div>
          <Select value={filters.kind} onChange={(e) => setFilters({ ...filters, kind: e.target.value, page: 1 })} aria-label="نوع کاربر" className="w-40">
            <option value="">همه کاربران</option>
            <option value="customer">مشتری‌ها</option>
            <option value="staff">کارمندان</option>
          </Select>
        </div>
        <ListState loading={list.isPending} error={list.error} empty={!rows.length} emptyText="کاربری پیدا نشد" onRetry={() => list.refetch()} />
        {rows.length ? (
          <div className={tableStyles.wrap}>
            <table className={tableStyles.table}>
              <thead>
                <tr>
                  <th className={tableStyles.th}>کاربر</th>
                  <th className={tableStyles.th}>نقش</th>
                  <th className={tableStyles.th}>سفارش‌ها</th>
                  <th className={tableStyles.th}>مجموع خرید</th>
                  <th className={tableStyles.th}>عضویت</th>
                  <th className={tableStyles.th}></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((u) => (
                  <tr key={u.id} className={tableStyles.row}>
                    <td className={tableStyles.td}>
                      <span className="font-medium">{u.name || "بدون نام"}</span>
                      <span className="block text-xs text-slate-500" dir="ltr">
                        {u.mobile}
                      </span>
                    </td>
                    <td className={tableStyles.td}>
                      <div className="flex flex-wrap gap-1">
                        {u.suspended ? <Badge tone="red">مسدود</Badge> : null}
                        {u.is_staff ? (u.roles.length ? u.roles.map((r) => <Badge key={r} tone="violet">{r}</Badge>) : <Badge tone="amber">کارمند بدون نقش</Badge>) : <Badge>مشتری</Badge>}
                      </div>
                    </td>
                    <td className={tableStyles.td}>
                      {u.orders_count ? (
                        <Link href={`${basePath}/orders?q=${u.mobile}`} className="text-indigo-700 hover:underline">
                          {fa(u.orders_count)} سفارش
                        </Link>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className={`${tableStyles.td} whitespace-nowrap`}>{u.total_spent ? toman(u.total_spent) : "—"}</td>
                    <td className={`${tableStyles.td} text-xs whitespace-nowrap text-slate-500`}>{faDate(u.created_at)}</td>
                    <td className={`${tableStyles.td} w-14`}>
                      {canManage ? (
                        <Button variant="ghost" size="sm" onClick={() => setEditing(u)} aria-label="ویرایش">
                          <Pencil className="size-4" />
                        </Button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {list.data ? <Pagination page={list.data.meta.page} perPage={list.data.meta.per_page} total={list.data.meta.total} onPage={(page) => setFilters({ ...filters, page })} /> : null}
      </Card>
      {editing ? <UserDialog user={editing === "new" ? null : editing} onClose={() => setEditing(null)} /> : null}
    </>
  );
}
