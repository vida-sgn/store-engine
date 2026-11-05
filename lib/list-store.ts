"use client";

import { useCallback, useSyncExternalStore } from "react";

export type ListKind = "favorites" | "compare";

/** سقف کالاهای قابل مقایسه هم‌زمان؛ بیشتر از این جدول در موبایل خوانا نمی‌ماند */
export const COMPARE_LIMIT = 4;

/**
 * فهرست‌های ساده شناسه کالا (علاقه‌مندی‌ها و مقایسه) به ازای هر فروشگاه،
 * ماندگار در localStorage؛ مثل سبد خرید بدون Provider کار می‌کند.
 */
const EMPTY: number[] = [];
const lists = new Map<string, number[]>();
const listeners = new Set<() => void>();

const storageKey = (shop: string, kind: ListKind) => `store-engine:${kind}:${shop}`;

function load(key: string): number[] {
  const cached = lists.get(key);
  if (cached) return cached;
  let ids: number[] = EMPTY;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) ids = (JSON.parse(raw) as unknown[]).filter((id): id is number => typeof id === "number");
  } catch {
    // حالت خصوصی مرورگر یا داده خراب؛ با فهرست خالی ادامه می‌دهیم
  }
  lists.set(key, ids);
  return ids;
}

function save(key: string, ids: number[]) {
  lists.set(key, ids);
  try {
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // ذخیره نشد؛ فهرست تا پایان همین نشست در حافظه می‌ماند
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useProductList(shop: string, kind: ListKind) {
  const key = storageKey(shop, kind);
  const ids = useSyncExternalStore(subscribe, () => load(key), () => EMPTY);

  /** برمی‌گرداند که کالا بعد از این کار در فهرست هست یا نه؛ اگر فهرست مقایسه پر باشد null */
  const toggle = useCallback(
    (id: number): boolean | null => {
      const current = load(key);
      if (current.includes(id)) {
        save(key, current.filter((x) => x !== id));
        return false;
      }
      if (kind === "compare" && current.length >= COMPARE_LIMIT) return null;
      save(key, [...current, id]);
      return true;
    },
    [key, kind]
  );

  const remove = useCallback((id: number) => save(key, load(key).filter((x) => x !== id)), [key]);
  const clear = useCallback(() => save(key, EMPTY), [key]);

  return { ids, has: (id: number) => ids.includes(id), toggle, remove, clear };
}
