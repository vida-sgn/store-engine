/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { resolveHref } from "./shared";

export interface ImageTilesProps {
  heading: string;
  /** portrait: عکس عمودی (پوشاک)، square: کارت گرد (سوپرمارکت/گجت)، circle: دایره (آرایشی) */
  shape: "portrait" | "square" | "circle";
  columns: 4 | 6 | 8;
  /** خالی: دسته‌های همین فروشگاه با تصویرشان */
  items: { image: string; label: string; link: string }[];
}

const cols = { 4: "md:grid-cols-4", 6: "md:grid-cols-6", 8: "md:grid-cols-8" };

/** کاشی‌های تصویری دسته‌ها؛ بدون آیتم دستی، دسته‌های کاتالوگ فروشگاه را نشان می‌دهد */
export const ImageTiles = ({ heading, shape, columns, items }: ImageTilesProps) => {
  const { basePath, catalog } = useStore();
  const tiles = items.length
    ? items.map((t) => ({ ...t, href: resolveHref(basePath, t.link) }))
    : catalog.categories.map((c) => ({ image: catalog.categoryCover(c), label: c.title, href: `${basePath}/category/${c.slug}` }));

  return (
    <section dir="rtl" className="my-10 flex flex-col gap-6">
      {heading ? <h2 className="text-center font-display text-3xl font-bold md:text-4xl">{heading}</h2> : null}
      <div className={cn("grid gap-3 md:gap-4", shape === "portrait" ? "grid-cols-2" : "grid-cols-3", cols[columns] ?? cols[4])}>
        {tiles.map((t, i) => (
          <Link key={i} href={t.href} className="group flex flex-col items-center gap-3 text-center">
            <span
              className={cn(
                "block w-full overflow-hidden",
                shape === "portrait" && "aspect-[3/4]",
                shape === "square" && "aspect-square rounded-2xl",
                shape === "circle" && "aspect-square rounded-full ring-4 ring-black/5"
              )}
            >
              <img src={t.image} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
            </span>
            <span className="text-sm font-bold md:text-[15px]">{t.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};
