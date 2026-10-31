/* eslint-disable @next/next/no-img-element -- تصاویر از CDN فروشگاه می‌آیند و داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { formatNumber, type Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import { Price } from "./price";
import { useStore } from "./store-context";

export function AddToCart({
  product,
  variant = "icon",
}: {
  product: Product;
  variant?: "icon" | "full";
}) {
  const { shopSlug } = useStore();
  const { lines, setQuantity } = useCart(shopSlug);
  const quantity = lines[product.id] ?? 0;

  if (product.stock <= 0) {
    return variant === "full" ? (
      <button
        type="button"
        disabled
        className="h-12 w-full rounded-xl bg-zinc-100 font-bold text-zinc-400"
      >
        ناموجود
      </button>
    ) : null;
  }

  if (quantity > 0) {
    return (
      <div
        className={cn(
          "flex items-center justify-between rounded-xl border border-zinc-200 bg-white text-brand",
          variant === "full" ? "h-12 w-40 px-2" : "h-9 w-[104px] px-1"
        )}
      >
        <button
          type="button"
          aria-label="افزایش تعداد"
          disabled={quantity >= product.stock}
          onClick={() => setQuantity(product.id, quantity + 1)}
          className="grid size-7 place-items-center rounded-lg transition hover:bg-brand/10 disabled:opacity-30"
        >
          <Plus className="size-4" />
        </button>
        <span className="text-sm font-bold">{formatNumber(quantity)}</span>
        <button
          type="button"
          aria-label={quantity === 1 ? "حذف از سبد" : "کاهش تعداد"}
          onClick={() => setQuantity(product.id, quantity - 1)}
          className="grid size-7 place-items-center rounded-lg transition hover:bg-brand/10"
        >
          {quantity === 1 ? <Trash2 className="size-4" /> : <Minus className="size-4" />}
        </button>
      </div>
    );
  }

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => setQuantity(product.id, 1)}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand font-bold text-white shadow-sm shadow-brand/30 transition hover:brightness-110"
      >
        <ShoppingCart className="size-5" />
        افزودن به سبد خرید
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={`افزودن ${product.title} به سبد`}
      onClick={() => setQuantity(product.id, 1)}
      className="grid size-9 place-items-center rounded-xl bg-brand/10 text-brand transition hover:bg-brand hover:text-white"
    >
      <Plus className="size-5" />
    </button>
  );
}

/** پیام کمبود موجودی؛ فقط وقتی واقعاً کم است تا فوریت کاذب نسازد */
export function StockHint({ product }: { product: Product }) {
  if (product.stock <= 0 || product.stock > 5) return null;
  return (
    <span className="text-[11px] font-medium text-brand">
      تنها {formatNumber(product.stock)} عدد در انبار
    </span>
  );
}

export function ProductCard({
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
