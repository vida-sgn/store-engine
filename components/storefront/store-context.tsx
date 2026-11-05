"use client";

import { createContext, useContext } from "react";
import { getCatalog, type Catalog } from "@/lib/catalog";
import type { SnappPayBranding } from "@/lib/shops";
import type { ThemeId } from "@/lib/themes";

type StoreContextValue = {
  shopSlug: string;
  shopTitle: string;
  snappPay?: SnappPayBranding;
  themeId: ThemeId;
  /** کاتالوگ همین فروشگاه */
  catalog: Catalog;
  /** پیشوند مسیرهای ویتترین؛ لینک‌های داخل بلاک‌ها از این ساخته می‌شوند */
  basePath: string;
};

const StoreContext = createContext<StoreContextValue>({
  shopSlug: "demo",
  shopTitle: "فروشگاه",
  themeId: "market",
  catalog: getCatalog("demo"),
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
  themeId = "market",
  children,
}: {
  shopSlug: string;
  shopTitle: string;
  snappPay?: SnappPayBranding;
  themeId?: ThemeId;
  children: React.ReactNode;
}) {
  return (
    <StoreContext.Provider value={{ shopSlug, shopTitle, snappPay, themeId, catalog: getCatalog(shopSlug), basePath: `/store/${shopSlug}` }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  return useContext(StoreContext);
}
