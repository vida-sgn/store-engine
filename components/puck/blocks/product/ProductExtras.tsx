"use client";

import { useState } from "react";
import { ChartLine, Headset, Tag } from "lucide-react";
import { Modal } from "@/components/storefront/modal";
import { RequestDialog } from "@/components/storefront/request-dialog";
import type { Product } from "@/lib/catalog";
import type { PricePoint } from "@/lib/price-history";
import { cn } from "@/lib/utils";
import { PriceChart } from "./PriceChart";

/**
 * سه تنظیم ظاهری صفحه محصول که فقط در چیدمان «مارکت» وجود داشت
 * (مشاوره فوری، درخواست قیمت، نمودار قیمت) برای چیدمان تم‌ها.
 *
 * هر دکمه فقط وقتی رندر می‌شود که تنظیمش روشن باشد؛ پس همان سه فیلد در
 * صفحه محصول هر تم هم اثر واقعی دارند. ظاهر دکمه‌ها خنثی است تا با هر تمی
 * کنار بیاید.
 */
export function ProductExtras({
  product,
  priceHistory,
  showConsult = true,
  showPriceRequest = true,
  showPriceChart = true,
  className,
}: {
  product: Product;
  priceHistory: PricePoint[];
  showConsult?: boolean;
  showPriceRequest?: boolean;
  showPriceChart?: boolean;
  className?: string;
}) {
  const [request, setRequest] = useState<"consult" | "price" | null>(null);
  const [chartOpen, setChartOpen] = useState(false);

  const chartAvailable = showPriceChart && priceHistory.length > 0;
  if (!showConsult && !showPriceRequest && !chartAvailable) return null;

  const buttonClass =
    "flex h-11 items-center justify-center gap-1.5 rounded-xl border border-current/20 px-3 text-xs font-bold opacity-90 transition hover:border-brand hover:text-brand";

  return (
    <>
      <div className={cn("flex flex-wrap gap-2", className)}>
        {showConsult ? (
          <button type="button" onClick={() => setRequest("consult")} className={buttonClass}>
            <Headset className="size-4" /> مشاوره فوری
          </button>
        ) : null}
        {showPriceRequest ? (
          <button type="button" onClick={() => setRequest("price")} className={buttonClass}>
            <Tag className="size-4" /> درخواست قیمت
          </button>
        ) : null}
        {chartAvailable ? (
          <button type="button" onClick={() => setChartOpen(true)} className={buttonClass}>
            <ChartLine className="size-4" /> نمودار قیمت
          </button>
        ) : null}
      </div>

      {request ? (
        <RequestDialog type={request} product={product} open onClose={() => setRequest(null)} />
      ) : null}

      {chartAvailable ? (
        <Modal open={chartOpen} title="نمودار تغییرات قیمت" onClose={() => setChartOpen(false)} className="md:max-w-2xl">
          <PriceChart history={priceHistory} />
        </Modal>
      ) : null}
    </>
  );
}
