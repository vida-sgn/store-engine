/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import Link from "next/link";
import { GitCompareArrows } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { discountPercent, formatNumber } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";
import type { CardProps } from "../cards";

/** کارت تیره پیکسل: عکس مربع، برچسب‌های مشخصه، دکمه مقایسه و قیمت پررنگ */
export function PixelProductCard({ product, className }: CardProps) {
  const { shopSlug, basePath } = useStore();
  const compare = useProductList(shopSlug, "compare");
  const href = `${basePath}/product/${product.id}`;
  const inCompare = compare.has(product.id);
  const off = discountPercent(product);

  return (
    <article className={cn("group flex flex-col gap-3 rounded-2xl bg-surface p-3 text-slate-100 ring-1 ring-white/10 transition hover:ring-brand/60", className)}>
      <div className="relative">
        <Link href={href} className="block overflow-hidden rounded-xl bg-black/30">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className={cn("aspect-square w-full object-cover transition duration-500 group-hover:scale-105", product.stock <= 0 && "opacity-40 grayscale")}
          />
        </Link>
        {off ? <span className="absolute top-2 right-2 rounded-lg bg-brand-ink px-2 py-1 text-[11px] font-black text-on-brand-ink">٪{formatNumber(off)}−</span> : null}
        {!off && product.isNew ? <span className="absolute top-2 right-2 rounded-lg bg-brand px-2 py-1 text-[11px] font-bold text-on-brand">جدید</span> : null}
        <button
          type="button"
          onClick={() => compare.toggle(product.id)}
          aria-label={inCompare ? "حذف از مقایسه" : "افزودن به مقایسه"}
          aria-pressed={inCompare}
          title="مقایسه"
          className={cn(
            "absolute top-1 left-1 grid size-11 place-items-center rounded-xl backdrop-blur",
            inCompare ? "text-brand-ink" : "text-slate-300"
          )}
        >
          <span className={cn("grid size-8 place-items-center rounded-lg", inCompare ? "bg-brand-ink/20 ring-1 ring-brand-ink" : "bg-black/50")}>
            <GitCompareArrows className="size-4" />
          </span>
        </button>
      </div>
      {product.tags?.length ? (
        <div className="flex flex-wrap gap-1.5">
          {product.tags.slice(0, 2).map((t) => (
            <span key={t} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] text-slate-300">
              {t}
            </span>
          ))}
        </div>
      ) : null}
      <Link href={href} className="line-clamp-2 min-h-12 text-sm leading-6 font-medium hover:text-white">
        {product.title}
      </Link>
      <div className="mt-auto flex items-end justify-between gap-2">
        {product.stock <= 0 ? (
          <span className="text-sm text-slate-400">ناموجود</span>
        ) : (
          <div className="flex flex-col">
            {product.compareAt ? <s className="text-xs text-slate-400">{formatNumber(product.compareAt)}</s> : null}
            <strong className="text-[15px]">
              {formatNumber(product.price)} <span className="text-xs font-normal text-slate-400">تومان</span>
            </strong>
          </div>
        )}
        {product.stock > 0 && product.stock <= 3 ? <span className="text-[11px] text-amber-400">فقط {formatNumber(product.stock)} عدد</span> : null}
      </div>
    </article>
  );
}
