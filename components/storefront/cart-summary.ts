"use client";

import type { Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import { useStore } from "./store-context";

export type CartItem = { product: Product; qty: number; line: number; saved: number };

/** اقلام سبد فروشگاه جاری با جمع‌ها؛ صفحه سبد همه تم‌ها از این می‌خوانند */
export function useCartSummary() {
  const { shopSlug, catalog } = useStore();
  const { lines, count, setQuantity } = useCart(shopSlug);
  const items: CartItem[] = Object.entries(lines).flatMap(([id, qty]) => {
    const product = catalog.getProduct(Number(id));
    if (!product || qty <= 0) return [];
    return [{ product, qty, line: product.price * qty, saved: ((product.compareAt ?? product.price) - product.price) * qty }];
  });
  const total = items.reduce((sum, item) => sum + item.line, 0);
  const saved = items.reduce((sum, item) => sum + item.saved, 0);
  return { items, count, total, saved, gross: total + saved, setQuantity };
}
