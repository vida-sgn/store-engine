/* eslint-disable @next/next/no-img-element -- تصاویر گالری از بک‌اند می‌آیند و اندازه ثابتی ندارند */
"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ImagePlus, Upload, X } from "lucide-react";
import type { DataResponse, ListResponse } from "@/lib/admin/api";
import { latinDigits, parseNumber, toman } from "@/lib/admin/format";
import type { FieldDef, Row } from "@/lib/admin/resources";
import { cn } from "@/lib/utils";
import { useAdmin } from "./session";
import { Button, Field, FormError, Input, ListState, Modal, Select, Switch, Textarea } from "./ui";

export interface MediaItem {
  id: number;
  url: string;
  filename: string;
  size: number;
}

/** آپلود تصویر به گالری؛ در صفحه گالری و پنجره انتخاب تصویر مشترک است */
export function useUpload(onDone?: (item: MediaItem) => void) {
  const { request, tenant } = useAdmin();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      return (await request<DataResponse<MediaItem>>("/admin/media", { method: "POST", formData })).data;
    },
    onSuccess: (item) => {
      queryClient.invalidateQueries({ queryKey: ["media", tenant] });
      onDone?.(item);
    },
  });
}

/** پنجره انتخاب تصویر از گالری (با امکان آپلود همان‌جا) */
export function MediaPicker({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (url: string) => void }) {
  const { request, tenant, can } = useAdmin();
  const fileRef = useRef<HTMLInputElement>(null);
  const media = useQuery({
    queryKey: ["media", tenant, "picker"],
    queryFn: () => request<ListResponse<MediaItem>>("/admin/media", { query: { per_page: 60 } }),
    enabled: open && can("media.manage"),
  });
  const upload = useUpload((item) => {
    onPick(item.url);
    onClose();
  });

  return (
    <Modal open={open} onClose={onClose} title="انتخاب تصویر از گالری" wide>
      {!can("media.manage") ? (
        <p className="py-10 text-center text-sm text-slate-500">نقش شما به گالری دسترسی ندارد؛ آدرس تصویر را دستی وارد کنید.</p>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(e) => e.target.files?.[0] && upload.mutate(e.target.files[0])} />
            <Button variant="outline" loading={upload.isPending} onClick={() => fileRef.current?.click()}>
              <Upload className="size-4" />
              آپلود تصویر تازه
            </Button>
            <span className="text-xs text-slate-500">JPG، PNG، WebP یا GIF تا ۵ مگابایت</span>
          </div>
          <FormError message={upload.error?.message} />
          <ListState loading={media.isPending} error={media.error} empty={!media.data?.data.length} emptyText="گالری خالی است؛ اولین تصویر را آپلود کنید" onRetry={() => media.refetch()} />
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {media.data?.data.map((item) => (
              <button
                key={item.id}
                type="button"
                title={item.filename}
                onClick={() => {
                  onPick(item.url);
                  onClose();
                }}
                className="overflow-hidden rounded-xl ring-1 ring-slate-200 transition hover:ring-2 hover:ring-indigo-500"
              >
                <img src={item.url} alt={item.filename} loading="lazy" className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
}

export function ImageInput({ value, onChange, invalid }: { value: string; onChange: (v: string) => void; invalid?: boolean }) {
  const [picking, setPicking] = useState(false);
  return (
    <div className="flex items-center gap-2">
      {value ? <img src={value} alt="" className="size-10 shrink-0 rounded-lg object-cover ring-1 ring-slate-200" /> : null}
      <Input dir="ltr" value={value} onChange={(e) => onChange(e.target.value)} placeholder="https://…" aria-invalid={invalid} />
      <Button variant="outline" onClick={() => setPicking(true)} aria-label="انتخاب از گالری">
        <ImagePlus className="size-4" />
        گالری
      </Button>
      <MediaPicker open={picking} onClose={() => setPicking(false)} onPick={onChange} />
    </div>
  );
}

/** ورودی برچسب‌ها: هر مورد با Enter یا ویرگول اضافه می‌شود */
export function TagsInput({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const next = draft.trim();
    if (next && !value.includes(next)) onChange([...value, next]);
    setDraft("");
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === "," || e.key === "،") {
      e.preventDefault();
      add();
    } else if (e.key === "Backspace" && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };
  return (
    <div className="flex min-h-10 flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-1.5 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20">
      {value.map((tag) => (
        <span key={tag} className="flex items-center gap-1 rounded-lg bg-slate-100 py-1 ps-2.5 pe-1 text-xs text-slate-700">
          {tag}
          <button type="button" onClick={() => onChange(value.filter((t) => t !== tag))} aria-label={`حذف ${tag}`} className="grid size-5 place-items-center rounded hover:bg-slate-200">
            <X className="size-3" />
          </button>
        </span>
      ))}
      <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={onKeyDown} onBlur={add} placeholder={value.length ? "" : placeholder} className="min-w-24 flex-1 bg-transparent px-1 text-sm outline-none" />
    </div>
  );
}

/** ورودی عدد که ارقام فارسی را هم می‌پذیرد؛ مقدار خالی null است */
export function NumberInput({ value, onChange, invalid, placeholder }: { value: number | null; onChange: (v: number | null) => void; invalid?: boolean; placeholder?: string }) {
  return (
    <Input
      dir="ltr"
      inputMode="numeric"
      value={value ?? ""}
      placeholder={placeholder}
      aria-invalid={invalid}
      onChange={(e) => onChange(parseNumber(e.target.value))}
      onKeyDown={(e) => {
        // فقط رقم (لاتین یا فارسی) و کلیدهای کنترلی
        if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !/[\d.-]/.test(latinDigits(e.key))) e.preventDefault();
      }}
    />
  );
}

interface Permission {
  key: string;
  label: string;
  group: string;
}

function PermissionsInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const { request, tenant } = useAdmin();
  const permissions = useQuery({ queryKey: ["permissions", tenant], queryFn: () => request<DataResponse<Permission[]>>("/admin/permissions"), staleTime: Infinity });
  const all = value.includes("*");
  const groups = new Map<string, Permission[]>();
  for (const p of permissions.data?.data ?? []) groups.set(p.group, [...(groups.get(p.group) ?? []), p]);
  const toggle = (key: string) => onChange(value.includes(key) ? value.filter((k) => k !== key) : [...value, key]);

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4">
      <Switch checked={all} onChange={(on) => onChange(on ? ["*"] : [])} label="همه دسترسی‌ها (مدیر کل)" />
      {!all
        ? [...groups].map(([group, items]) => (
            <fieldset key={group}>
              <legend className="mb-2 text-xs font-bold text-slate-500">{group}</legend>
              <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
                {items.map((p) => (
                  <label key={p.key} className="flex min-h-9 cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                    <input type="checkbox" checked={value.includes(p.key)} onChange={() => toggle(p.key)} className="size-4 accent-indigo-600" />
                    {p.label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))
        : null}
    </div>
  );
}

function RemoteSelect({ def, value, onChange, excludeId }: { def: FieldDef; value: unknown; onChange: (v: unknown) => void; excludeId?: unknown }) {
  const { request, tenant } = useAdmin();
  const source = def.optionsFrom!;
  const options = useQuery({
    queryKey: ["options", tenant, source.path],
    queryFn: () => request<ListResponse<Row>>(source.path, { query: { all: 1 } }),
  });
  return (
    <Select value={value == null ? "" : String(value)} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}>
      <option value="">{source.emptyLabel ?? "انتخاب کنید"}</option>
      {options.data?.data
        .filter((row) => row.id !== excludeId)
        .map((row) => (
          <option key={String(row.id)} value={String(row.id)}>
            {String(row[source.labelKey])}
          </option>
        ))}
    </Select>
  );
}

/** تاریخ ISO سرور ↔ مقدار input از نوع datetime-local (به وقت محلی مرورگر) */
function toLocalInput(iso: unknown): string {
  if (typeof iso !== "string" || !iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

/** یک فیلد فرم از روی تعریفش؛ فرم‌ساز منابع و صفحه تنظیمات هر دو از این استفاده می‌کنند. */
export function FieldInput({ def, value, onChange, error, excludeId }: { def: FieldDef; value: unknown; onChange: (v: unknown) => void; error?: string; excludeId?: unknown }) {
  if (def.type === "boolean") {
    return (
      <div className={cn("flex flex-col justify-end gap-1", def.wide && "sm:col-span-2")}>
        <Switch checked={Boolean(value)} onChange={onChange} label={def.label} />
        {error ? <span className="text-xs text-rose-600">{error}</span> : def.help ? <span className="text-xs text-slate-500">{def.help}</span> : null}
      </div>
    );
  }
  const text = typeof value === "string" ? value : "";
  const number = typeof value === "number" ? value : null;
  let help = def.help;
  if (def.type === "money" && number) help = toman(number);

  let control;
  switch (def.type) {
    case "textarea":
      control = <Textarea value={text} onChange={(e) => onChange(e.target.value)} placeholder={def.placeholder} aria-invalid={Boolean(error)} />;
      break;
    case "number":
    case "money":
      control = <NumberInput value={number} onChange={onChange} invalid={Boolean(error)} placeholder={def.placeholder} />;
      break;
    case "select":
      control = def.optionsFrom ? (
        <RemoteSelect def={def} value={value} onChange={onChange} excludeId={excludeId} />
      ) : (
        <Select value={text} onChange={(e) => onChange(e.target.value)}>
          {def.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      );
      break;
    case "image":
      control = <ImageInput value={text} onChange={onChange} invalid={Boolean(error)} />;
      break;
    case "color":
      control = (
        <div className="flex items-center gap-2">
          <input type="color" value={text || "#000000"} onChange={(e) => onChange(e.target.value)} aria-label={def.label} className="size-10 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1" />
          <Input dir="ltr" value={text} onChange={(e) => onChange(e.target.value)} />
        </div>
      );
      break;
    case "tags":
      control = <TagsInput value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} placeholder={def.placeholder} />;
      break;
    case "datetime":
      control = <Input type="datetime-local" dir="ltr" value={toLocalInput(value)} onChange={(e) => onChange(e.target.value ? new Date(e.target.value).toISOString() : null)} />;
      break;
    case "permissions":
      control = <PermissionsInput value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} />;
      break;
    default:
      control = <Input dir={def.ltr ? "ltr" : undefined} value={text} onChange={(e) => onChange(e.target.value)} placeholder={def.placeholder} aria-invalid={Boolean(error)} />;
  }
  // فیلدهای ترکیبی (چند کنترل) داخل label قرار نمی‌گیرند تا کلیک روی برچسب کنترل اشتباهی را فعال نکند
  const composite = def.type === "image" || def.type === "tags" || def.type === "permissions" || def.type === "color";
  if (composite) {
    return (
      <div className={cn("flex flex-col gap-1.5 text-sm", def.wide && "sm:col-span-2")}>
        <span className="font-medium text-slate-700">
          {def.label}
          {def.required ? <span className="text-rose-500"> *</span> : null}
        </span>
        {control}
        {error ? <span className="text-xs text-rose-600">{error}</span> : help ? <span className="text-xs text-slate-500">{help}</span> : null}
      </div>
    );
  }
  return (
    <Field label={def.label} error={error} help={help} required={def.required} className={def.wide ? "sm:col-span-2" : undefined}>
      {control}
    </Field>
  );
}
