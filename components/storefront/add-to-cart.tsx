"use client";

import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { formatNumber, type Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import { useStore } from "./store-context";

/** تعداد این کالا در سبد فروشگاه جاری و تابع تغییرش؛ کارت‌ها و دکمه‌های هر تم از این استفاده می‌کنند */
export function useCartLine(product: Product) {
  const { shopSlug } = useStore();
  const { lines, setQuantity } = useCart(shopSlug);
  const quantity = lines[product.id] ?? 0;
  return {
    quantity,
    set: (n: number) => setQuantity(product.id, Math.max(0, Math.min(n, product.stock))),
    inc: () => setQuantity(product.id, Math.min(quantity + 1, product.stock)),
    dec: () => setQuantity(product.id, quantity - 1),
  };
}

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
