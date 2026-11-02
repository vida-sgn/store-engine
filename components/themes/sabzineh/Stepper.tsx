"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartLine } from "@/components/storefront/add-to-cart";
import { formatNumber, type Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/** افزودن با یک لمس: اول دکمه «+»، بعد از افزودن شمارنده کم و زیاد کردن همان‌جا */
export function Stepper({ product, size = "sm" }: { product: Product; size?: "sm" | "lg" }) {
  const line = useCartLine(product);
  const big = size === "lg";

  if (product.stock <= 0) {
    return <span className={cn("grid place-items-center rounded-full bg-stone-100 text-xs text-stone-400", big ? "h-12 px-6" : "h-10 px-3")}>ناموجود</span>;
  }
  if (!line.quantity) {
    return (
      <button
        type="button"
        onClick={line.inc}
        aria-label={`افزودن ${product.title} به سبد`}
        className={cn("flex items-center justify-center gap-1.5 rounded-full bg-brand font-bold text-white", big ? "h-12 flex-1 px-6" : "size-10")}
      >
        <Plus className="size-5" />
        {big ? "افزودن به سبد" : null}
      </button>
    );
  }
  return (
    <div className={cn("flex items-center justify-between rounded-full bg-brand text-white", big ? "h-12 flex-1 px-1.5" : "h-10 w-28 px-1")}>
      <button type="button" onClick={line.inc} disabled={line.quantity >= product.stock} aria-label="یکی بیشتر" className="grid size-9 place-items-center disabled:opacity-40">
        <Plus className="size-4" />
      </button>
      <span className="text-sm font-bold" aria-live="polite">{formatNumber(line.quantity)}</span>
      <button type="button" onClick={line.dec} aria-label={line.quantity > 1 ? "یکی کمتر" : "حذف از سبد"} className="grid size-9 place-items-center">
        {line.quantity > 1 ? <Minus className="size-4" /> : <Trash2 className="size-4" />}
      </button>
    </div>
  );
}
