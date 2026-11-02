/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { SectionHeader } from "./shared";

export interface RankedProductsProps {
  heading: string;
  limit: number;
}

const ROWS = 3;

export const RankedProducts = ({ heading, limit }: RankedProductsProps) => {
  const { basePath, catalog } = useStore();
  const { getProducts } = catalog;
  const products = getProducts("bestsellers", limit);
  if (!products.length) return <></>;

  // ستون‌های سه‌تایی؛ روی موبایل افقی اسکرول می‌شوند و روی دسکتاپ کنار هم می‌نشینند
  const columns = Array.from({ length: Math.ceil(products.length / ROWS) }, (_, i) =>
    products.slice(i * ROWS, i * ROWS + ROWS)
  );

  return (
    <section dir="rtl" className="my-6 rounded-3xl bg-white p-4 md:p-6">
      <SectionHeader title={heading} href={`${basePath}/category/all?sort=bestsellers`} />
      <div className="flex snap-x gap-4 overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
        {columns.map((column, c) => (
          <ol key={c} className="flex w-[78%] shrink-0 snap-start flex-col divide-y divide-zinc-100 sm:w-[46%] lg:w-auto">
            {column.map((product, r) => (
              <li key={product.id}>
                <Link
                  href={`${basePath}/product/${product.id}`}
                  className="group flex items-center gap-3 py-3"
                >
                  <img
                    src={product.image}
                    alt=""
                    loading="lazy"
                    className="size-16 shrink-0 rounded-xl bg-zinc-50 object-contain p-1 mix-blend-multiply"
                  />
                  <span className="w-6 shrink-0 text-center text-2xl font-black text-brand/80">
                    {formatNumber(c * ROWS + r + 1)}
                  </span>
                  <span className="line-clamp-2 text-[13px] leading-6 text-zinc-700 group-hover:text-brand">
                    {product.title}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        ))}
      </div>
    </section>
  );
};
