/**
 * تعریف اعلانی منابع ساده پنل مدیریت.
 * هر منبع فقط ستون‌های جدول و فیلدهای فرمش را توصیف می‌کند؛ صفحه فهرست، جستجو،
 * صفحه‌بندی، فرم ساخت/ویرایش و حذف را ResourcePage از روی همین تعریف می‌سازد.
 * برای افزودن بخش تازه (مثلاً «زمان ارسال») کافی است یک تعریف به این فایل اضافه شود.
 */

import { fa, faDate, toman } from "./format";

export type FieldType = "text" | "textarea" | "number" | "money" | "boolean" | "select" | "image" | "color" | "tags" | "datetime" | "permissions";

export interface Option {
  value: string;
  label: string;
}

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  placeholder?: string;
  /** گزینه‌های ثابت فیلد select */
  options?: Option[];
  /** گزینه‌ها از یک منبع دیگر خوانده می‌شوند (مثلاً دسته والد) */
  optionsFrom?: { path: string; labelKey: string; emptyLabel?: string };
  default?: unknown;
  /** فیلد تمام عرض فرم را می‌گیرد */
  wide?: boolean;
  /** متن لاتین (کد، اسلاگ) چپ‌به‌راست نمایش داده می‌شود */
  ltr?: boolean;
}

export type Row = Record<string, unknown>;

export interface ColumnDef {
  key: string;
  label: string;
  format?: "money" | "number" | "boolean" | "date" | "image" | "list" | "code";
  /** متن دلخواه سلول وقتی قالب‌های آماده کافی نیست */
  text?: (row: Row) => string;
}

export interface ResourceDef {
  /** بخش آخر آدرس صفحه: /admin/{shop}/{key} */
  key: string;
  /** مسیر API */
  path: string;
  title: string;
  singular: string;
  description: string;
  view: string;
  manage: string;
  columns: ColumnDef[];
  fields: FieldDef[];
}

const seoFields: FieldDef[] = [
  { name: "seo_title", label: "عنوان سئو", type: "text", wide: true },
  { name: "seo_description", label: "توضیحات متا", type: "textarea", wide: true },
];

const slugField: FieldDef = { name: "slug", label: "نامک (اسلاگ)", type: "text", help: "خالی بماند از روی نام ساخته می‌شود", ltr: true };

export const resources: ResourceDef[] = [
  {
    key: "categories",
    path: "/admin/categories",
    title: "دسته‌بندی‌ها",
    singular: "دسته‌بندی",
    description: "دسته‌های کالا و زیرمجموعه‌هایشان",
    view: "product.view",
    manage: "taxonomy.manage",
    columns: [
      { key: "image", label: "", format: "image" },
      { key: "name", label: "نام" },
      { key: "slug", label: "نامک", format: "code" },
      { key: "sort", label: "ترتیب", format: "number" },
    ],
    fields: [
      { name: "name", label: "نام دسته", type: "text", required: true },
      slugField,
      { name: "parent_id", label: "دسته والد", type: "select", optionsFrom: { path: "/admin/categories", labelKey: "name", emptyLabel: "بدون والد (دسته اصلی)" } },
      { name: "sort", label: "ترتیب نمایش", type: "number", default: 0 },
      { name: "image", label: "تصویر", type: "image", wide: true },
      { name: "body", label: "توضیحات", type: "textarea", wide: true },
      ...seoFields,
    ],
  },
  {
    key: "brands",
    path: "/admin/brands",
    title: "برندها",
    singular: "برند",
    description: "برندهای کالاهای فروشگاه",
    view: "product.view",
    manage: "taxonomy.manage",
    columns: [
      { key: "image", label: "", format: "image" },
      { key: "name", label: "نام" },
      { key: "slug", label: "نامک", format: "code" },
    ],
    fields: [
      { name: "name", label: "نام برند", type: "text", required: true },
      slugField,
      { name: "image", label: "لوگو", type: "image", wide: true },
      { name: "body", label: "توضیحات", type: "textarea", wide: true },
      ...seoFields,
    ],
  },
  {
    key: "tags",
    path: "/admin/tags",
    title: "برچسب‌ها",
    singular: "برچسب",
    description: "برچسب‌های کالا برای جستجو و گروه‌بندی",
    view: "product.view",
    manage: "taxonomy.manage",
    columns: [
      { key: "name", label: "نام" },
      { key: "slug", label: "نامک", format: "code" },
    ],
    fields: [{ name: "name", label: "نام برچسب", type: "text", required: true }, slugField],
  },
  {
    key: "guarantees",
    path: "/admin/guarantees",
    title: "گارانتی‌ها",
    singular: "گارانتی",
    description: "گارانتی‌هایی که روی تنوع کالاها انتخاب می‌شوند",
    view: "product.view",
    manage: "taxonomy.manage",
    columns: [
      { key: "name", label: "نام" },
      { key: "months", label: "مدت", text: (r) => (Number(r.months) > 0 ? `${fa(Number(r.months))} ماه` : "—") },
    ],
    fields: [
      { name: "name", label: "نام گارانتی", type: "text", required: true, wide: true },
      { name: "months", label: "مدت (ماه)", type: "number", default: 0 },
    ],
  },
  {
    key: "warehouses",
    path: "/admin/warehouses",
    title: "انبارها",
    singular: "انبار",
    description: "انبارهایی که موجودی کالا در آن‌ها نگه داشته می‌شود",
    view: "inventory.view",
    manage: "inventory.manage",
    columns: [
      { key: "name", label: "نام" },
      { key: "address", label: "نشانی" },
      { key: "is_default", label: "انبار پیش‌فرض", format: "boolean" },
    ],
    fields: [
      { name: "name", label: "نام انبار", type: "text", required: true },
      { name: "address", label: "نشانی", type: "text" },
    ],
  },
  {
    key: "carriers",
    path: "/admin/carriers",
    title: "روش‌های ارسال",
    singular: "روش ارسال",
    description: "حامل‌ها، هزینه ارسال و سقف ارسال رایگان",
    view: "order.view",
    manage: "shipping.manage",
    columns: [
      { key: "name", label: "نام" },
      { key: "price", label: "هزینه", format: "money" },
      { key: "free_above", label: "ارسال رایگان از", text: (r) => (r.free_above == null ? "—" : toman(Number(r.free_above))) },
      { key: "cities", label: "شهرها", text: (r) => ((r.cities as string[])?.length ? (r.cities as string[]).join("، ") : "همه شهرها") },
      { key: "delivery_days", label: "زمان تحویل" },
      { key: "enabled", label: "فعال", format: "boolean" },
    ],
    fields: [
      { name: "name", label: "نام روش ارسال", type: "text", required: true },
      { name: "delivery_days", label: "زمان تحویل", type: "text", placeholder: "مثلاً ۳ تا ۵ روز کاری" },
      { name: "price", label: "هزینه ارسال", type: "money", required: true, default: 0 },
      { name: "free_above", label: "ارسال رایگان برای سبد بالای", type: "money", help: "خالی یعنی هیچ‌وقت رایگان نیست" },
      { name: "cities", label: "شهرهای تحت پوشش", type: "tags", help: "خالی یعنی همه شهرها؛ بعد از هر شهر Enter بزنید", wide: true },
      { name: "sort", label: "ترتیب نمایش", type: "number", default: 0 },
      { name: "enabled", label: "فعال", type: "boolean", default: true },
    ],
  },
  {
    key: "discounts",
    path: "/admin/discounts",
    title: "کدهای تخفیف",
    singular: "کد تخفیف",
    description: "کدهایی که مشتری در صفحه تسویه وارد می‌کند",
    view: "discount.manage",
    manage: "discount.manage",
    columns: [
      { key: "title", label: "عنوان" },
      { key: "code", label: "کد", format: "code" },
      { key: "value", label: "مقدار", text: (r) => (r.type === "percent" ? `${fa(Number(r.value))}٪` : toman(Number(r.value))) },
      { key: "used_count", label: "استفاده", text: (r) => `${fa(Number(r.used_count))}${r.usage_limit == null ? "" : ` از ${fa(Number(r.usage_limit))}`}` },
      { key: "expires_at", label: "انقضا", text: (r) => (r.expires_at ? faDate(String(r.expires_at)) : "بدون انقضا") },
      { key: "active", label: "فعال", format: "boolean" },
    ],
    fields: [
      { name: "title", label: "عنوان", type: "text", required: true },
      { name: "code", label: "کد", type: "text", required: true, ltr: true, placeholder: "YALDA" },
      {
        name: "type",
        label: "نوع تخفیف",
        type: "select",
        default: "percent",
        options: [
          { value: "percent", label: "درصدی" },
          { value: "fixed", label: "مبلغ ثابت (تومان)" },
        ],
      },
      { name: "value", label: "مقدار", type: "number", required: true, help: "برای درصدی بین ۱ تا ۱۰۰؛ برای مبلغ ثابت به تومان" },
      { name: "max_amount", label: "سقف مبلغ تخفیف", type: "money", help: "برای تخفیف درصدی؛ خالی یعنی بدون سقف" },
      { name: "min_order", label: "حداقل مبلغ سبد", type: "money", default: 0 },
      { name: "usage_limit", label: "تعداد مجاز استفاده", type: "number", help: "خالی یعنی نامحدود" },
      { name: "active", label: "فعال", type: "boolean", default: true },
      { name: "starts_at", label: "شروع", type: "datetime" },
      { name: "expires_at", label: "پایان", type: "datetime" },
    ],
  },
  {
    key: "roles",
    path: "/admin/roles",
    title: "نقش‌ها و دسترسی‌ها",
    singular: "نقش",
    description: "هر نقش مجموعه‌ای از دسترسی‌هاست که به کارمندان داده می‌شود",
    view: "role.manage",
    manage: "role.manage",
    columns: [
      { key: "name", label: "نام نقش" },
      {
        key: "permissions",
        label: "دسترسی‌ها",
        text: (r) => ((r.permissions as string[]).includes("*") ? "همه دسترسی‌ها" : `${fa((r.permissions as string[]).length)} دسترسی`),
      },
    ],
    fields: [
      { name: "name", label: "نام نقش", type: "text", required: true, wide: true },
      { name: "permissions", label: "دسترسی‌ها", type: "permissions", default: [], wide: true },
    ],
  },
];

export function findResource(key: string): ResourceDef | undefined {
  return resources.find((r) => r.key === key);
}
