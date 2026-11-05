/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useCartLine } from "@/components/storefront/add-to-cart";
import { useStore } from "@/components/storefront/store-context";
import { discountPercent, formatNumber } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";
import type { CardProps } from "../cards";

/** کارت گرد گلبرگ: زمینه پودری، برچسب «مناسب برای»، رنگ‌های رژ و دکمه افزودن سریع */
export function GolbargProductCard({ product, className }: CardProps) {
  const { shopSlug, basePath } = useStore();
  const favorites = useProductList(shopSlug, "favorites");
  const line = useCartLine(product);
  const href = `${basePath}/product/${product.id}`;
  const fav = favorites.has(product.id);
  const off = discountPercent(product);
  const fit = product.tags?.[0];
  const variantPrices = (product.variants ?? []).flatMap((v) => v.price ?? []);
  const fromPrice = variantPrices.length > 1 ? Math.min(...variantPrices) : null;

  return (
    <article className={cn("group flex flex-col gap-2.5 rounded-[1.75rem] bg-white p-2.5 text-[#3a1f2b] ring-1 ring-[#f1d5cf]", className)}>
      <div className="relative">
        <Link href={href} className="block overflow-hidden rounded-[1.4rem] bg-[#fbe4e0]">
          <img src={product.image} alt={product.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        <button
          type="button"
          onClick={() => favorites.toggle(product.id)}
          aria-label={fav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          aria-pressed={fav}
          className="absolute top-1 left-1 grid size-11 place-items-center"
        >
          <span className="grid size-9 place-items-center rounded-full bg-white/90">
            <Heart className={cn("size-4", fav && "fill-brand text-brand")} />
          </span>
        </button>
        {off ? <span className="absolute top-3 right-3 rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold text-white">٪{formatNumber(off)} تخفیف</span> : null}
      </div>
      <div className="flex flex-col gap-1.5 px-1.5 pb-1.5">
        {fit ? <span className="self-start rounded-full bg-[#fbe4e0] px-2.5 py-0.5 text-[11px] text-[#8a3a55]">{fit}</span> : null}
        <Link href={href} className="line-clamp-2 min-h-11 text-sm leading-[22px] font-medium">
          {product.title}
        </Link>
        {product.colors?.length ? (
          <div className="flex gap-1" aria-label={`${formatNumber(product.colors.length)} رنگ`}>
            {product.colors.map((c) => (
              <span key={c.name} title={c.name} className="size-4 rounded-full ring-2 ring-white" style={{ background: c.hex }} />
            ))}
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {product.compareAt ? <s className="text-[11px] text-[#b39aa0]">{formatNumber(product.compareAt)}</s> : null}
            <strong className="text-sm">
              {fromPrice ? <span className="text-[11px] font-normal text-[#8a6b72]">از </span> : null}
              {formatNumber(fromPrice ?? product.price)} <span className="text-[11px] font-normal">تومان</span>
            </strong>
          </div>
          {product.stock > 0 ? (
            <button
              type="button"
              onClick={line.inc}
              aria-label={`افزودن ${product.title} به سبد`}
              className="relative grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white"
            >
              <Plus className="size-5" />
              {line.quantity ? (
                <span className="absolute -top-1 -left-1 grid min-w-5 place-items-center rounded-full bg-[#3a1f2b] px-1 text-[10px] font-bold">{formatNumber(line.quantity)}</span>
              ) : null}
            </button>
          ) : (
            <span className="text-xs text-[#b39aa0]">ناموجود</span>
          )}
        </div>
      </div>
    </article>
  );
}
