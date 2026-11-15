"use client";

import type { ReactNode } from "react";
import { rememberShop, type Shop } from "@/lib/shops";

/**
 * فروشگاهی را که سرور از بک‌اند پیدا کرده در رجیستری مرورگر ثبت می‌کند تا کامپوننت‌های
 * کلاینتی (مثل صفحه‌ساز) که resolveShop را همگام صدا می‌زنند آن را بشناسند.
 */
export function RegisterShop({ shop, children }: { shop: Shop; children: ReactNode }) {
  rememberShop(shop);
  return <>{children}</>;
}
