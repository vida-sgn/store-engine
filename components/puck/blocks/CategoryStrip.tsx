/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";

import { SectionHeader } from "./shared";

export interface CategoryStripProps {
  heading: string;
  variant: "circles" | "tiles";
}

export const CategoryStrip = ({ heading, variant }: CategoryStripProps) => {
  const { basePath, catalog } = useStore();
  const { categories, categoryCover } = catalog;

  if (variant === "tiles") {
    return (
      <section dir="rtl" className="my-4 rounded-3xl bg-white p-4 md:p-6">
        {heading ? <SectionHeader title={heading} /> : null}
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`${basePath}/category/${category.slug}`}
              className="group flex flex-col items-center gap-2 rounded-2xl bg-zinc-50 p-3 text-center transition hover:bg-brand/5"
            >
              <img
                src={categoryCover(category)}
                alt=""
                loading="lazy"
                className="aspect-square w-full object-contain mix-blend-multiply transition duration-300 group-hover:scale-105"
              />
              <span className="text-xs font-medium text-zinc-700 group-hover:text-brand">{category.title}</span>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section dir="rtl" className="my-4">
      {heading ? <h2 className="sr-only">{heading}</h2> : null}
      <ul className="flex gap-4 overflow-x-auto px-1 py-2 [scrollbar-width:none] md:justify-between [&::-webkit-scrollbar]:hidden">
        {categories.map((category) => (
          <li key={category.slug} className="shrink-0">
            <Link
              href={`${basePath}/category/${category.slug}`}
              className="group flex w-[76px] flex-col items-center gap-2 text-center md:w-[96px]"
            >
              <span className="grid size-[68px] place-items-center overflow-hidden rounded-full bg-white ring-1 ring-zinc-200 transition group-hover:ring-2 group-hover:ring-brand md:size-[84px]">
                <img
                  src={categoryCover(category)}
                  alt=""
                  loading="lazy"
                  className="size-[78%] object-contain mix-blend-multiply transition duration-300 group-hover:scale-110"
                />
              </span>
              <span className="text-[11px] leading-4 font-medium text-zinc-700 group-hover:text-brand md:text-xs">
                {category.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
