"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, ChartLine, GitCompareArrows, Heart, Share2 } from "lucide-react";
import { Modal } from "@/components/storefront/modal";
import { useStore } from "@/components/storefront/store-context";
import type { Product } from "@/lib/catalog";
import { COMPARE_LIMIT, useProductList } from "@/lib/list-store";
import type { PricePoint } from "@/lib/price-history";
import { cn } from "@/lib/utils";
import { PriceChart } from "./PriceChart";

type Toast = { text: string; href?: string; linkLabel?: string };

function ActionButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className={cn(
        "group relative grid size-10 place-items-center rounded-xl transition hover:bg-zinc-100",
        active ? "text-brand" : "text-zinc-600"
      )}
    >
      {children}
      <span className="pointer-events-none absolute left-full z-10 ms-2 hidden rounded-lg bg-zinc-900 px-2 py-1 text-[11px] whitespace-nowrap text-white group-hover:md:block">
        {label}
      </span>
    </button>
  );
}

/** نوار اکشن‌های صفحه محصول به سبک دیجی‌کالا */
export function ProductActions({
  product,
  priceHistory,
  showPriceChart,
}: {
  product: Product;
  priceHistory: PricePoint[];
  showPriceChart: boolean;
}) {
  const { shopSlug, basePath } = useStore();
  const favorites = useProductList(shopSlug, "favorites");
  const compare = useProductList(shopSlug, "compare");
  const [toast, setToast] = useState<Toast | null>(null);
  const [chartOpen, setChartOpen] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(id);
  }, [toast]);

  const toggleFavorite = () => {
    const added = favorites.toggle(product.id);
    setToast(
      added
        ? { text: "به علاقه‌مندی‌ها اضافه شد", href: `${basePath}/favorites`, linkLabel: "مشاهده" }
        : { text: "از علاقه‌مندی‌ها حذف شد" }
    );
  };

  const toggleCompare = () => {
    const result = compare.toggle(product.id);
    if (result === null) {
      setToast({ text: `حداکثر ${COMPARE_LIMIT} کالا را می‌توانید مقایسه کنید`, href: `${basePath}/compare?ids=${compare.ids.join(",")}`, linkLabel: "مقایسه" });
      return;
    }
    const ids = result ? [...compare.ids, product.id] : compare.ids.filter((id) => id !== product.id);
    setToast(
      result
        ? { text: "به فهرست مقایسه اضافه شد", href: `${basePath}/compare?ids=${ids.join(",")}`, linkLabel: "مقایسه کنید" }
        : { text: "از فهرست مقایسه حذف شد" }
    );
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setToast({ text: "لینک کالا کپی شد" });
      }
    } catch {
      // کاربر اشتراک‌گذاری را لغو کرد
    }
  };

  return (
    <>
      <ActionButton label={favorites.has(product.id) ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"} active={favorites.has(product.id)} onClick={toggleFavorite}>
        <Heart className={cn("size-5", favorites.has(product.id) && "fill-current")} />
      </ActionButton>
      <ActionButton label="اشتراک‌گذاری" onClick={share}>
        <Share2 className="size-5" />
      </ActionButton>
      <ActionButton label={compare.has(product.id) ? "حذف از مقایسه" : "افزودن به مقایسه"} active={compare.has(product.id)} onClick={toggleCompare}>
        {compare.has(product.id) ? <Check className="size-5" /> : <GitCompareArrows className="size-5" />}
      </ActionButton>
      {showPriceChart && priceHistory.length ? (
        <ActionButton label="نمودار قیمت" onClick={() => setChartOpen(true)}>
          <ChartLine className="size-5" />
        </ActionButton>
      ) : null}

      {showPriceChart && priceHistory.length ? (
        <Modal open={chartOpen} title="نمودار تغییرات قیمت" onClose={() => setChartOpen(false)} className="md:max-w-2xl">
          <PriceChart history={priceHistory} />
        </Modal>
      ) : null}

      {toast ? (
        <div
          role="status"
          className="fixed bottom-40 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-4 rounded-2xl bg-zinc-900 px-4 py-3 text-sm whitespace-nowrap text-white shadow-xl md:bottom-24"
        >
          {toast.text}
          {toast.href ? (
            <Link href={toast.href} className="font-bold text-amber-300">
              {toast.linkLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
