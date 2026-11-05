"use client";

import { useCallback, useSyncExternalStore } from "react";

export type CartLines = Record<number, number>;

/**
 * سبد خرید سمت کلاینت، جدا به ازای هر فروشگاه و ماندگار در localStorage.
 * با useSyncExternalStore کار می‌کند تا بدون Provider داخل ادیتور Puck هم سالم بماند؛
 * با اتصال بک‌اند، فقط persist/load باید به API سبد وصل شوند.
 */
const EMPTY: CartLines = {};
const carts = new Map<string, CartLines>();
const listeners = new Set<() => void>();

const storageKey = (shop: string) => `store-engine:cart:${shop}`;

function load(shop: string): CartLines {
  const cached = carts.get(shop);
  if (cached) return cached;
  let lines: CartLines = EMPTY;
  try {
    const raw = window.localStorage.getItem(storageKey(shop));
    if (raw) lines = JSON.parse(raw) as CartLines;
  } catch {
    // حالت خصوصی مرورگر یا داده خراب؛ با سبد خالی ادامه می‌دهیم
  }
  carts.set(shop, lines);
  return lines;
}

function save(shop: string, lines: CartLines) {
  carts.set(shop, lines);
  try {
    window.localStorage.setItem(storageKey(shop), JSON.stringify(lines));
  } catch {
    // ذخیره نشد؛ سبد تا پایان همین نشست در حافظه می‌ماند
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCart(shop: string) {
  const lines = useSyncExternalStore(
    subscribe,
    () => load(shop),
    () => EMPTY
  );

  const setQuantity = useCallback(
    (productId: number, quantity: number) => {
      const next = { ...load(shop) };
      if (quantity <= 0) delete next[productId];
      else next[productId] = quantity;
      save(shop, next);
    },
    [shop]
  );

  const count = Object.values(lines).reduce((sum, qty) => sum + qty, 0);

  return { lines, count, setQuantity };
}
