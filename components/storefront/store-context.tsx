"use client";

import { createContext, useContext } from "react";
import type { SnappPayBranding } from "@/lib/shops";

type StoreContextValue = {
  shopSlug: string;
  shopTitle: string;
  snappPay?: SnappPayBranding;
  /** پیشوند مسیرهای ویتترین؛ لینک‌های داخل بلاک‌ها از این ساخته می‌شوند */
  basePath: string;
};

const StoreContext = createContext<StoreContextValue>({
  shopSlug: "demo",
  shopTitle: "فروشگاه",
  basePath: "/store/demo",
});

/**
 * بلاک‌های Puck فقط props خودشان را می‌گیرند؛ این کانتکست شناسه فروشگاه را
 * هم در ویتترین و هم داخل ادیتور (که با پورتال رندر می‌کند) به آن‌ها می‌رساند.
 */
export function StoreProvider({
  shopSlug,
  shopTitle,
  snappPay,
  children,
}: {
  shopSlug: string;
  shopTitle: string;
  snappPay?: SnappPayBranding;
  children: React.ReactNode;
}) {
  return (
    <StoreContext.Provider value={{ shopSlug, shopTitle, snappPay, basePath: `/store/${shopSlug}` }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  return useContext(StoreContext);
}
