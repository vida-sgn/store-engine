/* eslint-disable @next/next/no-img-element -- تصاویر گالری از بک‌اند می‌آیند */
"use client";

import { useRef, useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Copy, Trash2, Upload } from "lucide-react";
import { useUpload, type MediaItem } from "@/components/admin/form-fields";
import { useAdmin } from "@/components/admin/session";
import { Button, Card, ConfirmDialog, FormError, ListState, PageHeader, Pagination } from "@/components/admin/ui";
import type { ListResponse } from "@/lib/admin/api";
import { fa } from "@/lib/admin/format";

export default function GalleryPage() {
  const { request, tenant, can } = useAdmin();
  const queryClient = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [page, setPage] = useState(1);
  const [copied, setCopied] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<MediaItem | null>(null);

  const media = useQuery({
    queryKey: ["media", tenant, page],
    queryFn: () => request<ListResponse<MediaItem>>("/admin/media", { query: { page, per_page: 30 } }),
    placeholderData: keepPreviousData,
    enabled: can("media.manage"),
  });
  const upload = useUpload();
  const remove = useMutation({
    mutationFn: (id: number) => request(`/admin/media/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["media", tenant] });
      setDeleting(null);
    },
  });
  if (!can("media.manage")) return <p className="py-20 text-center text-sm text-slate-500">نقش شما به گالری دسترسی ندارد.</p>;

  const uploadAll = async (files: FileList | null) => {
    for (const file of Array.from(files ?? [])) await upload.mutateAsync(file).catch(() => undefined);
    if (fileRef.current) fileRef.current.value = "";
  };
  const copy = async (item: MediaItem) => {
    await navigator.clipboard.writeText(item.url);
    setCopied(item.id);
    setTimeout(() => setCopied(null), 1500);
  };
  const items = media.data?.data ?? [];

  return (
    <>
      <PageHeader
        title="گالری تصاویر"
        description="تصاویر آپلودشده فروشگاه؛ در فرم محصول و تنظیمات از همین‌جا انتخاب می‌شوند"
        actions={
          <>
            <input ref={fileRef} type="file" multiple accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(e) => uploadAll(e.target.files)} />
            <Button loading={upload.isPending} onClick={() => fileRef.current?.click()}>
              <Upload className="size-4" />
              آپلود تصویر
            </Button>
          </>
        }
      />
      {upload.error ? (
        <div className="mb-4">
          <FormError message={upload.error.message} />
        </div>
      ) : null}
      <Card className="[&>div]:p-0">
        <ListState loading={media.isPending} error={media.error} empty={!items.length} emptyText="گالری خالی است؛ با دکمه «آپلود تصویر» شروع کنید (JPG، PNG، WebP یا GIF تا ۵ مگابایت)" onRetry={() => media.refetch()} />
        {items.length ? (
          <ul className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4 lg:grid-cols-6">
            {items.map((item) => (
              <li key={item.id} className="group flex flex-col gap-1.5">
                <div className="relative overflow-hidden rounded-xl ring-1 ring-slate-200">
                  <img src={item.url} alt={item.filename} loading="lazy" className="aspect-square w-full object-cover" />
                  <div className="absolute inset-x-1.5 bottom-1.5 flex justify-between opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100">
                    <button type="button" onClick={() => copy(item)} aria-label="کپی آدرس تصویر" title="کپی آدرس" className="grid size-8 place-items-center rounded-lg bg-white/95 text-slate-700 shadow">
                      {copied === item.id ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />}
                    </button>
                    <button type="button" onClick={() => setDeleting(item)} aria-label="حذف تصویر" className="grid size-8 place-items-center rounded-lg bg-white/95 text-rose-600 shadow">
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
                <span className="truncate text-xs text-slate-500" title={item.filename}>
                  {item.filename} · {fa(Math.max(1, Math.round(item.size / 1024)))} کیلوبایت
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        {media.data ? <Pagination page={media.data.meta.page} perPage={media.data.meta.per_page} total={media.data.meta.total} onPage={setPage} /> : null}
      </Card>
      <ConfirmDialog
        open={deleting != null}
        title="حذف تصویر"
        message={remove.error?.message ?? "این تصویر از گالری و سرور حذف می‌شود؛ اگر در محصولی استفاده شده باشد جای آن خالی می‌ماند."}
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
