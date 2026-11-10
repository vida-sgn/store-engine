"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { ProductSource } from "@/lib/catalog";

/** تم‌های رنگی روشن برای بنرها؛ تصویر محصول با mix-blend-multiply روی آن‌ها بی‌زمینه دیده می‌شود */
export const tones = {
  rose: "bg-rose-50 text-rose-950",
  sky: "bg-sky-50 text-sky-950",
  amber: "bg-amber-50 text-amber-950",
  emerald: "bg-emerald-50 text-emerald-950",
  violet: "bg-violet-50 text-violet-950",
  zinc: "bg-zinc-100 text-zinc-900",
} as const;

export type Tone = keyof typeof tones;

export const toneOptions: { label: string; value: Tone }[] = [
  { label: "صورتی", value: "rose" },
  { label: "آبی", value: "sky" },
  { label: "کهربایی", value: "amber" },
  { label: "سبز", value: "emerald" },
  { label: "بنفش", value: "violet" },
  { label: "خاکستری", value: "zinc" },
];

/**
 * از پالت مشترک فقط کلاس پس‌زمینه را برمی‌داریم (همان الگوی `bgClass` کانتینر).
 * «بدون رنگ» رشتهٔ خالی می‌دهد، پس بلاک دقیقاً مثل قبل رندر می‌شود.
 * کلاس‌ها همه لیترال‌اند تا Tailwind واقعاً تولیدشان کند.
 */
export const toneBgClass = (background: Tone | "none" | undefined) =>
  !background || background === "none"
    ? ""
    : tones[background]
        .split(" ")
        .filter((c) => c.startsWith("bg-"))
        .join(" ");

/** فیلد مشترک «رنگ پس‌زمینه» برای بلاک‌هایی که تنظیم پس‌زمینه نداشتند */
export const backgroundField = {
  type: "select" as const,
  label: "رنگ پس‌زمینه",
  options: [{ label: "بدون رنگ", value: "none" as const }, ...toneOptions],
};

/**
 * مقیاس مشترک گردی گوشه‌ها برای بلاک‌های تم.
 * کلاس‌ها همه لیترال‌اند (نام کلاس هرگز در زمان اجرا ساخته نمی‌شود).
 */
export const radiusClass = {
  md: "rounded-2xl",
  lg: "rounded-3xl",
  xl: "rounded-[2rem]",
} as const;

export type RadiusToken = keyof typeof radiusClass;

export const radiusField = {
  type: "radio" as const,
  label: "گردی گوشه‌ها",
  options: [
    { label: "متوسط", value: "md" as const },
    { label: "زیاد", value: "lg" as const },
    { label: "خیلی زیاد", value: "xl" as const },
  ],
};

/**
 * لینک‌های واردشده در ادیتور می‌توانند نسبی باشند (مثل `category/lighting`)
 * تا یک چیدمان برای هر فروشگاه و هر دامنه‌ای درست کار کند.
 */
export function resolveHref(basePath: string, link: string): string {
  if (!link) return basePath;
  if (/^(https?:|\/|#|mailto:|tel:)/.test(link)) return link;
  return `${basePath}/${link}`;
}

export function sourceHref(basePath: string, source: ProductSource): string {
  if (source.startsWith("category:")) return `${basePath}/category/${source.slice(9)}`;
  const sort = { bestsellers: "bestsellers", discounted: "discount", newest: "newest" }[source as string];
  return `${basePath}/category/all?sort=${sort ?? "newest"}`;
}

export function SectionHeader({
  title,
  subtitle,
  href,
  linkLabel = "مشاهده همه",
}: {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="relative ps-3 font-display text-lg font-black before:absolute before:inset-y-1 before:right-0 before:w-1 before:rounded-full before:bg-brand md:text-xl">
          {title}
        </h2>
        {subtitle ? <p className="mt-1 ps-3 text-xs text-zinc-500 md:text-sm">{subtitle}</p> : null}
      </div>
      {href ? (
        <Link href={href} className="flex shrink-0 items-center gap-0.5 text-sm font-medium text-brand hover:underline">
          {linkLabel}
          <ChevronLeft className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}
