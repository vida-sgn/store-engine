/* eslint-disable @next/next/no-img-element -- تصاویر از بک‌اند می‌آیند و اندازه ثابتی ندارند */
"use client";

import { useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { ApiError, type ListResponse } from "@/lib/admin/api";
import { fa, faDate, toman } from "@/lib/admin/format";
import type { ColumnDef, ResourceDef, Row } from "@/lib/admin/resources";
import { FieldInput } from "./form-fields";
import { useAdmin } from "./session";
import { Button, Card, ConfirmDialog, FormError, Input, ListState, Modal, PageHeader, Pagination, tableStyles } from "./ui";

function Cell({ column, row }: { column: ColumnDef; row: Row }) {
  if (column.text) return <>{column.text(row)}</>;
  const value = row[column.key];
  switch (column.format) {
    case "money":
      return <>{toman(Number(value))}</>;
    case "number":
      return <>{fa(Number(value))}</>;
    case "date":
      return <>{faDate(value as string)}</>;
    case "boolean":
      return value ? <Check className="size-4 text-emerald-600" aria-label="بله" /> : <span className="text-slate-300">—</span>;
    case "image":
      return value ? <img src={String(value)} alt="" className="size-10 rounded-lg object-cover ring-1 ring-slate-200" /> : <span className="block size-10 rounded-lg bg-slate-100" />;
    case "list":
      return <>{(value as string[])?.join("، ") || "—"}</>;
    case "code":
      return (
        <code dir="ltr" className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
          {String(value ?? "")}
        </code>
      );
    default:
      return <>{value == null || value === "" ? "—" : String(value)}</>;
  }
}

function blankRow(resource: ResourceDef): Row {
  const row: Row = {};
  for (const field of resource.fields) {
    row[field.name] = field.default ?? (field.type === "tags" || field.type === "permissions" ? [] : field.type === "boolean" ? false : field.type === "text" || field.type === "textarea" || field.type === "image" ? "" : null);
  }
  return row;
}

/** فرم ساخت/ویرایش که از روی fields منبع ساخته می‌شود */
function ResourceForm({ resource, initial, onClose }: { resource: ResourceDef; initial: Row | null; onClose: () => void }) {
  const { request, tenant } = useAdmin();
  const queryClient = useQueryClient();
  const [values, setValues] = useState<Row>(() => ({ ...blankRow(resource), ...(initial ?? {}) }));
  const editing = initial != null;

  const save = useMutation({
    mutationFn: () => {
      // فقط فیلدهای تعریف‌شده فرستاده می‌شوند (نه id و تاریخ‌ها)
      const body: Row = {};
      for (const field of resource.fields) body[field.name] = values[field.name];
      return request(editing ? `${resource.path}/${initial.id}` : resource.path, { method: editing ? "PUT" : "POST", body });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [resource.key, tenant] });
      queryClient.invalidateQueries({ queryKey: ["options", tenant, resource.path] });
      onClose();
    },
  });
  const fieldErrors = save.error instanceof ApiError ? save.error.fields : {};
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  return (
    <Modal
      open
      onClose={onClose}
      wide={resource.fields.length > 4}
      title={editing ? `ویرایش ${resource.singular}` : `${resource.singular} تازه`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            انصراف
          </Button>
          <Button loading={save.isPending} onClick={() => save.mutate()}>
            {editing ? "ذخیره تغییرات" : `افزودن ${resource.singular}`}
          </Button>
        </>
      }
    >
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          save.mutate();
        }}
      >
        {!hasFieldErrors ? (
          <div className="sm:col-span-2 empty:hidden">
            <FormError message={save.error?.message} />
          </div>
        ) : null}
        {resource.fields.map((field) => (
          <FieldInput
            key={field.name}
            def={field}
            value={values[field.name]}
            error={fieldErrors[field.name]}
            excludeId={initial?.id}
            onChange={(value) => setValues((current) => ({ ...current, [field.name]: value }))}
          />
        ))}
        {/* دکمه پنهان تا Enter داخل فیلدها فرم را ثبت کند */}
        <button type="submit" hidden />
      </form>
    </Modal>
  );
}

/** صفحه کامل مدیریت یک منبع ساده: فهرست، جستجو، صفحه‌بندی، ساخت، ویرایش و حذف */
export function ResourcePage({ resource }: { resource: ResourceDef }) {
  const { request, tenant, can } = useAdmin();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [deleting, setDeleting] = useState<Row | null>(null);
  const canManage = can(resource.manage);

  const list = useQuery({
    queryKey: [resource.key, tenant, { search, page }],
    queryFn: () => request<ListResponse<Row>>(resource.path, { query: { q: search, page } }),
    placeholderData: keepPreviousData,
  });
  const remove = useMutation({
    mutationFn: (id: unknown) => request(`${resource.path}/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [resource.key, tenant] });
      queryClient.invalidateQueries({ queryKey: ["options", tenant, resource.path] });
      setDeleting(null);
    },
  });
  const rows = list.data?.data ?? [];

  return (
    <>
      <PageHeader
        title={resource.title}
        description={resource.description}
        actions={
          canManage ? (
            <Button onClick={() => setEditing("new")}>
              <Plus className="size-4" />
              افزودن {resource.singular}
            </Button>
          ) : null
        }
      />
      <Card className="[&>div]:p-0">
        <div className="relative border-b border-slate-100 p-3">
          <Search className="pointer-events-none absolute top-1/2 right-6 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={`جستجو در ${resource.title}…`}
            aria-label="جستجو"
            className="max-w-sm ps-9"
          />
        </div>
        <ListState loading={list.isPending} error={list.error} empty={!rows.length} emptyText={search ? "نتیجه‌ای برای این جستجو پیدا نشد" : `هنوز ${resource.singular}ی ثبت نشده است`} onRetry={() => list.refetch()} />
        {rows.length ? (
          <div className={tableStyles.wrap}>
            <table className={tableStyles.table}>
              <thead>
                <tr>
                  {resource.columns.map((c) => (
                    <th key={c.key} className={tableStyles.th}>
                      {c.label}
                    </th>
                  ))}
                  {canManage ? <th className={tableStyles.th}></th> : null}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={String(row.id)} className={tableStyles.row}>
                    {resource.columns.map((c) => (
                      <td key={c.key} className={tableStyles.td}>
                        <Cell column={c} row={row} />
                      </td>
                    ))}
                    {canManage ? (
                      <td className={`${tableStyles.td} w-24`}>
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm" onClick={() => setEditing(row)} aria-label="ویرایش">
                            <Pencil className="size-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => setDeleting(row)} aria-label="حذف" className="text-rose-600 hover:bg-rose-50">
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {list.data ? <Pagination page={list.data.meta.page} perPage={list.data.meta.per_page} total={list.data.meta.total} onPage={setPage} /> : null}
      </Card>

      {editing ? <ResourceForm resource={resource} initial={editing === "new" ? null : editing} onClose={() => setEditing(null)} /> : null}
      <ConfirmDialog
        open={deleting != null}
        title={`حذف ${resource.singular}`}
        message={remove.error?.message ?? `«${String(deleting?.name ?? deleting?.title ?? "")}» حذف شود؟ این کار برگشت‌پذیر نیست.`}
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
