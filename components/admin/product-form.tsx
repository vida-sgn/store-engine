/* eslint-disable @next/next/no-img-element -- تصاویر محصول از بک‌اند می‌آیند */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ImagePlus, Plus, Star, Trash2, X } from "lucide-react";
import { ApiError, type DataResponse, type ListResponse } from "@/lib/admin/api";
import { fa } from "@/lib/admin/format";
import { productStatus, type Named, type Product, type Variant } from "@/lib/admin/types";
import { cn } from "@/lib/utils";
import { MediaPicker, NumberInput } from "./form-fields";
import { useAdmin } from "./session";
import { Button, Card, Field, FormError, Input, PageHeader, Select, Switch, Textarea } from "./ui";

type Draft = Omit<Product, "id" | "total_stock"> & { id?: number };

const blankVariant = (isDefault: boolean): Variant => ({ color_name: "", color_hex: "", size: "", guarantee_id: null, sku: "", price: null, compare_at_price: null, is_default: isDefault, stock: 0 });

const blank: Draft = {
  title: "", slug: "", sku: "", brand_id: null, summary: "", description: "", images: [], highlights: [], specs: [], status: "draft",
  is_inquiry: false, weight: 0, seo_title: "", seo_description: "", category_ids: [], tag_ids: [], variants: [blankVariant(true)],
};

/** چک‌باکس‌های انتخاب چندتایی (دسته‌ها، برچسب‌ها) */
function MultiCheck({ options, value, onChange, emptyText }: { options: Named[] | undefined; value: number[]; onChange: (v: number[]) => void; emptyText: string }) {
  if (!options?.length) return <p className="text-xs text-slate-500">{emptyText}</p>;
  return (
    <div className="flex max-h-48 flex-col gap-0.5 overflow-y-auto rounded-xl border border-slate-200 p-2">
      {options.map((o) => (
        <label key={o.id} className="flex min-h-8 cursor-pointer items-center gap-2.5 rounded-lg px-2 text-sm hover:bg-slate-50">
          <input type="checkbox" checked={value.includes(o.id)} onChange={() => onChange(value.includes(o.id) ? value.filter((id) => id !== o.id) : [...value, o.id])} className="size-4 accent-indigo-600" />
          {o.name}
        </label>
      ))}
    </div>
  );
}

/** فهرست متنی قابل افزودن و حذف (ویژگی‌های کلیدی) */
function LineList({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder: string }) {
  return (
    <div className="flex flex-col gap-2">
      {value.map((line, i) => (
        <div key={i} className="flex gap-2">
          <Input value={line} onChange={(e) => onChange(value.map((l, j) => (j === i ? e.target.value : l)))} placeholder={placeholder} />
          <Button variant="ghost" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="حذف">
            <X className="size-4" />
          </Button>
        </div>
      ))}
      <Button variant="outline" size="sm" className="self-start" onClick={() => onChange([...value, ""])}>
        <Plus className="size-4" />
        افزودن
      </Button>
    </div>
  );
}

export function ProductForm({ product }: { product?: Product }) {
  const { request, tenant, basePath, can } = useAdmin();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Draft>(() => (product ? { ...product } : blank));
  const [picking, setPicking] = useState(false);
  const [saved, setSaved] = useState(false);
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setSaved(false);
  };
  const setVariant = (index: number, patch: Partial<Variant>) => set("variants", draft.variants.map((v, i) => (i === index ? { ...v, ...patch } : v)));

  const options = (path: string) => ({ queryKey: ["options", tenant, path], queryFn: () => request<ListResponse<Named>>(path, { query: { all: 1 } }) });
  const categories = useQuery(options("/admin/categories"));
  const brands = useQuery(options("/admin/brands"));
  const tags = useQuery(options("/admin/tags"));
  const guarantees = useQuery(options("/admin/guarantees"));

  const save = useMutation({
    mutationFn: () => {
      const body = { ...draft, highlights: draft.highlights.filter(Boolean), specs: draft.specs.filter((s) => s.key.trim()), variants: draft.variants.map((v) => ({ ...v, price: v.price ?? 0 })) };
      return request<DataResponse<Product>>(product ? `/admin/products/${product.id}` : "/admin/products", { method: product ? "PUT" : "POST", body });
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["products", tenant] });
      queryClient.invalidateQueries({ queryKey: ["product", tenant] });
      if (product) {
        setDraft({ ...res.data });
        setSaved(true);
      } else {
        router.push(`${basePath}/products/${res.data.id}`);
      }
    },
  });
  const errors = save.error instanceof ApiError ? save.error.fields : {};
  const canManage = can("product.manage");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate();
      }}
    >
      <PageHeader
        title={product ? "ویرایش محصول" : "افزودن محصول"}
        description={product ? draft.title : undefined}
        actions={
          <>
            {saved ? <span className="text-sm text-emerald-600">تغییرات ذخیره شد</span> : null}
            <Button variant="outline" onClick={() => router.push(`${basePath}/products`)}>
              بازگشت به فهرست
            </Button>
            {canManage ? (
              <Button type="submit" loading={save.isPending}>
                {product ? "ذخیره تغییرات" : "ثبت محصول"}
              </Button>
            ) : null}
          </>
        }
      />
      {save.error ? (
        <div className="mb-4">
          <FormError message={Object.keys(errors).length ? "برخی فیلدها نیاز به اصلاح دارند؛ موارد قرمز را بررسی کنید." : save.error.message} />
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card title="اطلاعات اصلی">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="عنوان محصول" required error={errors.title} className="sm:col-span-2">
                <Input value={draft.title} onChange={(e) => set("title", e.target.value)} aria-invalid={Boolean(errors.title)} />
              </Field>
              <Field label="نامک (اسلاگ)" help="خالی بماند از روی عنوان ساخته می‌شود" error={errors.slug}>
                <Input dir="ltr" value={draft.slug} onChange={(e) => set("slug", e.target.value)} aria-invalid={Boolean(errors.slug)} />
              </Field>
              <Field label="کد کالا (SKU)">
                <Input dir="ltr" value={draft.sku} onChange={(e) => set("sku", e.target.value)} />
              </Field>
              <Field label="معرفی کوتاه" className="sm:col-span-2">
                <Textarea value={draft.summary} onChange={(e) => set("summary", e.target.value)} />
              </Field>
              <Field label="توضیحات کامل" className="sm:col-span-2">
                <Textarea value={draft.description} onChange={(e) => set("description", e.target.value)} className="min-h-40" />
              </Field>
            </div>
          </Card>

          <Card
            title="تصاویر"
            action={
              <Button variant="outline" size="sm" onClick={() => setPicking(true)}>
                <ImagePlus className="size-4" />
                افزودن از گالری
              </Button>
            }
          >
            {draft.images.length ? (
              <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                {draft.images.map((src, i) => (
                  <li key={src + i} className="group relative">
                    <img src={src} alt="" className={cn("aspect-square w-full rounded-xl object-cover ring-1 ring-slate-200", i === 0 && "ring-2 ring-indigo-500")} />
                    {i === 0 ? <span className="absolute right-1.5 bottom-1.5 rounded-md bg-indigo-600 px-1.5 py-0.5 text-[10px] text-white">تصویر اصلی</span> : null}
                    <div className="absolute top-1.5 left-1.5 flex gap-1">
                      {i > 0 ? (
                        <button type="button" onClick={() => set("images", [src, ...draft.images.filter((_, j) => j !== i)])} aria-label="تصویر اصلی شود" title="تصویر اصلی شود" className="grid size-7 place-items-center rounded-lg bg-white/90 text-slate-700 shadow">
                          <Star className="size-3.5" />
                        </button>
                      ) : null}
                      <button type="button" onClick={() => set("images", draft.images.filter((_, j) => j !== i))} aria-label="حذف تصویر" className="grid size-7 place-items-center rounded-lg bg-white/90 text-rose-600 shadow">
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-6 text-center text-sm text-slate-500">هنوز تصویری اضافه نشده است</p>
            )}
            <MediaPicker open={picking} onClose={() => setPicking(false)} onPick={(url) => set("images", draft.images.includes(url) ? draft.images : [...draft.images, url])} />
          </Card>

          <Card
            title="تنوع‌ها، قیمت و موجودی"
            action={
              <Button variant="outline" size="sm" onClick={() => set("variants", [...draft.variants, blankVariant(false)])}>
                <Plus className="size-4" />
                تنوع تازه
              </Button>
            }
          >
            <p className="mb-3 text-xs leading-6 text-slate-500">
              هر ردیف یک ترکیب قابل خرید است (مثلاً رنگ مشکی با گارانتی ۱۸ ماهه). قیمت محصول در فهرست‌ها از تنوع «پیش‌فرض» گرفته می‌شود. موجودی این فرم روی انبار پیش‌فرض ثبت می‌شود.
            </p>
            {errors.variants ? <p className="mb-3 text-xs text-rose-600">{errors.variants}</p> : null}
            <div className="flex flex-col gap-3">
              {draft.variants.map((v, i) => (
                <div key={v.id ?? `new-${i}`} className={cn("grid gap-3 rounded-xl border p-3 sm:grid-cols-3", v.is_default ? "border-indigo-300 bg-indigo-50/40" : "border-slate-200")}>
                  <Field label="رنگ">
                    <div className="flex gap-1.5">
                      <input type="color" value={v.color_hex || "#000000"} onChange={(e) => setVariant(i, { color_hex: e.target.value })} aria-label="کد رنگ" className="size-10 shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white p-1" />
                      <Input value={v.color_name} onChange={(e) => setVariant(i, { color_name: e.target.value })} placeholder="مثلاً مشکی" />
                    </div>
                  </Field>
                  <Field label="سایز">
                    <Input value={v.size} onChange={(e) => setVariant(i, { size: e.target.value })} />
                  </Field>
                  <Field label="گارانتی">
                    <Select value={v.guarantee_id ?? ""} onChange={(e) => setVariant(i, { guarantee_id: e.target.value ? Number(e.target.value) : null })}>
                      <option value="">بدون گارانتی</option>
                      {guarantees.data?.data.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="قیمت (تومان)" required={!draft.is_inquiry}>
                    <NumberInput value={v.price} onChange={(price) => setVariant(i, { price })} />
                  </Field>
                  <Field label="قیمت قبل از تخفیف">
                    <NumberInput value={v.compare_at_price} onChange={(compare_at_price) => setVariant(i, { compare_at_price })} />
                  </Field>
                  <Field label="موجودی">
                    <NumberInput value={v.stock} onChange={(stock) => setVariant(i, { stock })} />
                  </Field>
                  <div className="flex items-center justify-between gap-3 sm:col-span-3">
                    <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm text-slate-700">
                      <input type="radio" name="default-variant" checked={v.is_default} onChange={() => set("variants", draft.variants.map((x, j) => ({ ...x, is_default: j === i })))} className="size-4 accent-indigo-600" />
                      تنوع پیش‌فرض
                    </label>
                    {draft.variants.length > 1 ? (
                      <Button variant="ghost" size="sm" className="text-rose-600 hover:bg-rose-50" onClick={() => set("variants", draft.variants.filter((_, j) => j !== i).map((x, j, all) => (all.some((y) => y.is_default) ? x : { ...x, is_default: j === 0 })))}>
                        <Trash2 className="size-4" />
                        حذف تنوع {fa(i + 1)}
                      </Button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="ویژگی‌های کلیدی">
            <LineList value={draft.highlights} onChange={(v) => set("highlights", v)} placeholder="مثلاً ۸ سطح سرعت" />
          </Card>

          <Card
            title="مشخصات فنی"
            action={
              <Button variant="outline" size="sm" onClick={() => set("specs", [...draft.specs, { key: "", value: "" }])}>
                <Plus className="size-4" />
                ردیف تازه
              </Button>
            }
          >
            {draft.specs.length ? (
              <div className="flex flex-col gap-2">
                {draft.specs.map((s, i) => (
                  <div key={i} className="grid grid-cols-[1fr_2fr_auto] gap-2">
                    <Input value={s.key} onChange={(e) => set("specs", draft.specs.map((x, j) => (j === i ? { ...x, key: e.target.value } : x)))} placeholder="عنوان (مثلاً وزن)" aria-label="عنوان مشخصه" />
                    <Input value={s.value} onChange={(e) => set("specs", draft.specs.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))} placeholder="مقدار" aria-label="مقدار مشخصه" />
                    <Button variant="ghost" onClick={() => set("specs", draft.specs.filter((_, j) => j !== i))} aria-label="حذف ردیف">
                      <X className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-4 text-center text-sm text-slate-500">مشخصه‌ای ثبت نشده است</p>
            )}
          </Card>

          <Card title="سئو">
            <div className="grid gap-4">
              <Field label="عنوان سئو">
                <Input value={draft.seo_title} onChange={(e) => set("seo_title", e.target.value)} />
              </Field>
              <Field label="توضیحات متا">
                <Textarea value={draft.seo_description} onChange={(e) => set("seo_description", e.target.value)} />
              </Field>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card title="انتشار">
            <div className="flex flex-col gap-4">
              <Field label="وضعیت" error={errors.status}>
                <Select value={draft.status} onChange={(e) => set("status", e.target.value as Draft["status"])}>
                  {Object.entries(productStatus).map(([key, s]) => (
                    <option key={key} value={key}>
                      {s.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Switch checked={draft.is_inquiry} onChange={(v) => set("is_inquiry", v)} label="قیمت استعلامی (بدون خرید آنلاین)" />
              <Field label="وزن (گرم)" error={errors.weight}>
                <NumberInput value={draft.weight} onChange={(v) => set("weight", v ?? 0)} />
              </Field>
            </div>
          </Card>
          <Card title="برند">
            <Select value={draft.brand_id ?? ""} onChange={(e) => set("brand_id", e.target.value ? Number(e.target.value) : null)} aria-label="برند">
              <option value="">بدون برند</option>
              {brands.data?.data.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </Select>
          </Card>
          <Card title="دسته‌بندی‌ها">
            <MultiCheck options={categories.data?.data} value={draft.category_ids} onChange={(v) => set("category_ids", v)} emptyText="هنوز دسته‌ای ساخته نشده است" />
          </Card>
          <Card title="برچسب‌ها">
            <MultiCheck options={tags.data?.data} value={draft.tag_ids} onChange={(v) => set("tag_ids", v)} emptyText="هنوز برچسبی ساخته نشده است" />
          </Card>
        </div>
      </div>
    </form>
  );
}
