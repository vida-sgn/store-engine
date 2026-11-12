/* eslint-disable @next/next/no-img-element -- تصاویر از CDN فروشگاه می‌آیند و داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import Link from "next/link";
import type { Product } from "@/lib/catalog";
import type { ProductCardVariant } from "@/components/puck/blocks/shared";
import { themeCards } from "@/components/themes/cards";
import { cn } from "@/lib/utils";
import { AddToCart, StockHint } from "./add-to-cart";
import { Price } from "./price";
import { useStore } from "./store-context";

export { AddToCart, StockHint, useCartLine } from "./add-to-cart";

/** کارت محصول تم مارکت (مثلث مارکت) */
export function MarketProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const { basePath } = useStore();
  const href = `${basePath}/product/${product.id}`;
  const outOfStock = product.stock <= 0;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl bg-white p-3 transition hover:shadow-[0_8px_30px_-12px_rgb(0_0_0/0.18)]",
        className
      )}
    >
      <Link href={href} className="relative block aspect-square overflow-hidden rounded-xl bg-zinc-50">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className={cn(
            "size-full object-contain p-3 mix-blend-multiply transition duration-300 group-hover:scale-105",
            outOfStock && "opacity-40 grayscale"
          )}
        />
      </Link>
      <Link
        href={href}
        className="mt-3 line-clamp-2 min-h-11 text-[13px] leading-[22px] font-medium text-zinc-700 hover:text-brand"
      >
        {product.title}
      </Link>
      <div className="mt-1 h-4">
        <StockHint product={product} />
      </div>
      <div className="mt-auto flex items-end justify-between gap-2 pt-2">
        <AddToCart product={product} />
        <div className="ms-auto">
          <Price product={product} />
        </div>
      </div>
    </article>
  );
}

/** کارت محصول تم فروشگاه جاری؛ هر تم کارت خودش را دارد و بقیه از کارت مارکت استفاده می‌کنند */
export function ProductCard(props: {
  product: Product;
  className?: string;
  /**
   * استایل کارت. پیش‌فرض `theme` یعنی دقیقاً رفتار قبلی (کارت تم فعال)، پس
   * همهٔ فراخوانی‌های موجود بدون تغییر رندر می‌شوند.
   */
  variant?: ProductCardVariant;
}) {
  const { themeId } = useStore();
  const { variant = "theme", ...cardProps } = props;
  const Card = themeCards[themeId] ?? MarketProductCard;

  if (variant === "classic") return <MarketProductCard {...cardProps} />;
  if (variant === "minimal") {
    return <Card {...cardProps} className={cn(cardProps.className, "!bg-transparent !ring-0 !shadow-none !p-1.5")} />;
  }
  if (variant === "bordered") {
    return <Card {...cardProps} className={cn(cardProps.className, "ring-2 ring-zinc-300/80 shadow-md")} />;
  }
  return <Card {...cardProps} />;
}
