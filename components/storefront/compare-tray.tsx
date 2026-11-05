/* eslint-disable @next/next/no-img-element -- تصاویر از CDN فروشگاه می‌آیند */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitCompareArrows, X } from "lucide-react";
import { formatNumber } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";
import { useStore } from "./store-context";

/** نوار شناور کالاهای انتخاب‌شده برای مقایسه؛ در همه صفحه‌ها جز خود صفحه مقایسه */
export function CompareTray() {
  const { shopSlug, basePath, catalog } = useStore();
  const { getProduct } = catalog;
  const pathname = usePathname();
  const compare = useProductList(shopSlug, "compare");
  const products = compare.ids.flatMap((id) => getProduct(id) ?? []);

  if (!products.length || pathname?.endsWith("/compare")) return null;

  return (
    // روی موبایل کنار دکمه گفتگو و بالای نوارهای پایین صفحه می‌نشیند
    <div
      dir="rtl"
      className={cn(
        "fixed right-4 left-20 z-[45] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-xl md:inset-x-4 md:bottom-6",
        pathname?.includes("/product/") ? "bottom-36" : "bottom-20"
      )}
    >
      <div className="flex -space-x-3 space-x-reverse">
        {products.map((p) => (
          <img key={p.id} src={p.image} alt="" className="size-10 rounded-full border-2 border-white bg-zinc-50 object-contain mix-blend-multiply" />
        ))}
      </div>
      <span className="flex-1 text-xs whitespace-nowrap text-zinc-600">
        {formatNumber(products.length)} کالا<span className="hidden sm:inline"> برای مقایسه</span>
      </span>
      <Link
        href={`${basePath}/compare?ids=${compare.ids.join(",")}`}
        className="flex h-9 items-center gap-1.5 rounded-xl bg-brand px-3 text-xs font-bold text-white"
      >
        <GitCompareArrows className="size-4" /> مقایسه
      </Link>
      <button type="button" onClick={compare.clear} aria-label="پاک کردن فهرست مقایسه" className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100">
        <X className="size-4" />
      </button>
    </div>
  );
}
