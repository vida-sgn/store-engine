/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { discountPercent, formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { CardProps } from "../cards";
import { Stepper } from "./Stepper";

/** کارت سوپرمارکتی سبزینه: عکس مربع، واحد فروش، قیمت و افزودن سریع بدون رفتن به صفحه کالا */
export function SabzinehProductCard({ product, className }: CardProps) {
  const { basePath } = useStore();
  const href = `${basePath}/product/${product.id}`;
  const off = discountPercent(product);

  return (
    <article className={cn("flex flex-col gap-2 rounded-3xl bg-white p-3 text-[#17301f] ring-1 ring-[#e3ebe0]", className)}>
      <Link href={href} className="relative block overflow-hidden rounded-2xl bg-[#f3f7f1]">
        <img src={product.image} alt={product.title} loading="lazy" className={cn("aspect-square w-full object-cover", product.stock <= 0 && "opacity-50 grayscale")} />
        {off ? <span className="absolute top-2 right-2 rounded-full bg-[#f5c84c] px-2 py-0.5 text-[11px] font-black">٪{formatNumber(off)}</span> : null}
        {product.tags?.[0] ? <span className="absolute bottom-2 right-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] text-brand">{product.tags[0]}</span> : null}
      </Link>
      <Link href={href} className="line-clamp-2 min-h-10 text-sm leading-5 font-medium">
        {product.title}
      </Link>
      {product.unit ? <span className="text-xs text-[#5f7a66]">{product.unit}</span> : null}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col">
          {product.compareAt ? <s className="text-[11px] text-[#8aa290]">{formatNumber(product.compareAt)}</s> : null}
          <strong className="text-sm">
            {formatNumber(product.price)} <span className="text-[11px] font-normal">تومان</span>
          </strong>
        </div>
        <Stepper product={product} />
      </div>
    </article>
  );
}
