/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { resolveHref, tones, type Tone } from "./shared";

export interface PromoBannersProps {
  items: {
    title: string;
    subtitle: string;
    link: string;
    image: string;
    tone: Tone;
  }[];
}

export const PromoBanners = ({ items }: PromoBannersProps) => {
  const { basePath } = useStore();
  if (!items.length) return <></>;

  return (
    <section
      dir="rtl"
      className={cn("my-6 grid gap-3", items.length >= 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2")}
    >
      {items.map((item, i) => (
        <Link
          key={i}
          href={resolveHref(basePath, item.link)}
          className={cn(
            "group relative flex h-36 items-center overflow-hidden rounded-3xl p-5 sm:h-44",
            tones[item.tone]
          )}
        >
          <div className="relative z-10 flex max-w-[58%] flex-col items-start gap-1.5">
            <span className="text-base leading-snug font-black sm:text-xl">{item.title}</span>
            <span className="text-xs opacity-70 sm:text-sm">{item.subtitle}</span>
            <span className="mt-2 flex items-center gap-0.5 text-xs font-bold text-brand">
              خرید کنید <ChevronLeft className="size-4 transition group-hover:-translate-x-1" />
            </span>
          </div>
          <img
            src={item.image}
            alt=""
            loading="lazy"
            className="absolute bottom-2 left-2 h-[88%] w-[44%] object-contain mix-blend-multiply transition duration-300 group-hover:scale-105"
          />
        </Link>
      ))}
    </section>
  );
};
