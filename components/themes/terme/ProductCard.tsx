/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { discountPercent, formatNumber } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";
import type { CardProps } from "../cards";

/** کارت عمودی ترمه: عکس ۳:۴ بزرگ، دکمه قلب، نقطه‌های رنگ و قیمت ساده */
export function TermeProductCard({ product, className }: CardProps) {
  const { shopSlug, basePath } = useStore();
  const favorites = useProductList(shopSlug, "favorites");
  const href = `${basePath}/product/${product.id}`;
  const fav = favorites.has(product.id);
  const off = discountPercent(product);

  return (
    <article className={cn("group flex h-full flex-col gap-2 text-[#111]", className)}>
      <div className="relative">
        <Link href={href} className="block overflow-hidden bg-[#f2efe9]">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className={cn("aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-[1.03]", product.stock <= 0 && "opacity-50 grayscale")}
          />
        </Link>
        <button
          type="button"
          onClick={() => favorites.toggle(product.id)}
          aria-label={fav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          aria-pressed={fav}
          className="absolute top-2.5 left-2.5 grid size-11 place-items-center bg-white/90"
        >
          <Heart className={cn("size-[18px]", fav && "fill-current")} strokeWidth={1.5} />
        </button>
        {product.isNew ? <span className="absolute top-3 right-3 bg-white px-2 py-1 text-[11px] font-bold">جدید</span> : null}
        {off ? <span className="absolute right-3 bottom-3 bg-brand-ink px-2 py-1 text-[11px] font-bold text-on-brand-ink">٪{formatNumber(off)} حراج</span> : null}
      </div>
      {/* ردیف نقطه‌های رنگ همیشه ارتفاع ثابت دارد تا عنوان و قیمت کارت‌های هم‌ردیف با هم تراز بمانند */}
      <div className="flex h-3 items-center gap-1.5" aria-label={product.colors?.length ? `${formatNumber(product.colors.length)} رنگ` : undefined}>
        {product.colors?.map((c) => (
          <span key={c.name} title={c.name} className="size-3 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
        ))}
      </div>
      <Link href={href} className="line-clamp-2 min-h-[3rem] text-sm leading-6 hover:underline">
        {product.title}
      </Link>
      <div className="mt-auto flex items-baseline gap-2 text-sm">
        {product.stock <= 0 ? (
          <span className="text-stone-600">ناموجود</span>
        ) : (
          <>
            <strong>{formatNumber(product.price)} تومان</strong>
            {product.compareAt ? <s className="text-xs text-stone-600">{formatNumber(product.compareAt)}</s> : null}
          </>
        )}
      </div>
    </article>
  );
}
