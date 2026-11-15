"use client";

import { createContext, useContext, useMemo } from "react";
import { createCatalog, getCatalog, type Catalog, type Category, type Product } from "@/lib/catalog";
import type { SnappPayBranding } from "@/lib/shops";
import type { ThemeId } from "@/lib/themes";

type StoreContextValue = {
  shopSlug: string;
  shopTitle: string;
  snappPay?: SnappPayBranding;
  themeId: ThemeId;
  /** کاتالوگ همین فروشگاه */
  catalog: Catalog;
  /** کاتالوگ از بک‌اند آمده و خرید واقعی (ورود، تسویه، سفارش) فعال است */
  live: boolean;
  /** پیشوند مسیرهای ویتترین؛ لینک‌های داخل بلاک‌ها از این ساخته می‌شوند */
  basePath: string;
};

const StoreContext = createContext<StoreContextValue>({
  shopSlug: "demo",
  shopTitle: "فروشگاه",
  themeId: "market",
  catalog: getCatalog("demo"),
  live: false,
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
  catalogData,
  children,
}: {
  /** داده کاتالوگ بک‌اند که سرور خوانده است؛ بدون آن کاتالوگ نمونه فرانت‌اند استفاده می‌شود */
  catalogData?: { categories: Category[]; products: Product[]; source: "api" | "sample" };
  shopSlug: string;
  shopTitle: string;
  snappPay?: SnappPayBranding;
  themeId?: ThemeId;
  children: React.ReactNode;
}) {
  const value = useMemo<StoreContextValue>(
    () => ({
      shopSlug,
      shopTitle,
      snappPay,
      themeId,
      catalog: catalogData ? createCatalog(catalogData.categories, catalogData.products) : getCatalog(shopSlug),
      live: catalogData?.source === "api",
      basePath: `/store/${shopSlug}`,
    }),
    [shopSlug, shopTitle, snappPay, themeId, catalogData]
  );
  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  return useContext(StoreContext);
}
