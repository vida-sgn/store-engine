/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { Clock, Search } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";

export interface PhotoHeroProps {
  image: string;
  title: string;
  text: string;
  searchPlaceholder: string;
  badge: string;
}

/** بنر عکس‌دار سبزینه با جستجوی بزرگ وسطش؛ در سوپرمارکت مشتری بیشتر جستجو می‌کند تا مرور */
export const PhotoHero = ({ image, title, text, searchPlaceholder, badge }: PhotoHeroProps) => {
  const { basePath } = useStore();
  return (
    <section dir="rtl" className="relative my-6 overflow-hidden rounded-[2rem] text-white">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <span className="absolute inset-0 bg-gradient-to-l from-[#17301f]/90 via-[#17301f]/60 to-transparent" />
      <div className="relative flex max-w-xl flex-col gap-4 p-6 py-12 md:p-12 md:py-20">
        {badge ? (
          <span className="flex items-center gap-1.5 self-start rounded-full bg-[#f5c84c] px-3 py-1.5 text-xs font-bold text-[#17301f]">
            <Clock className="size-4" />
            {badge}
          </span>
        ) : null}
        <h1 className="font-display text-5xl leading-tight md:text-6xl">{title}</h1>
        {text ? <p className="text-[15px] leading-8 text-white/85">{text}</p> : null}
        <form action={`${basePath}/search`} role="search" className="mt-2 flex h-14 items-center gap-2 rounded-full bg-white p-1.5 ps-5 text-[#17301f]">
          <Search className="size-5 shrink-0 text-[#5f7a66]" />
          <input name="q" type="search" placeholder={searchPlaceholder} aria-label="جستجو" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
          <button type="submit" className="h-full rounded-full bg-brand px-5 text-sm font-bold text-white">جستجو</button>
        </form>
      </div>
    </section>
  );
};

export interface BundleCardProps {
  image: string;
  title: string;
  text: string;
  /** شناسه کالاهای بسته، با ویرگول */
  productIds: string;
  ctaText: string;
}

/** بسته آماده: چند کالای مکمل با یک دکمه به سبد اضافه می‌شوند */
export const BundleCard = ({ image, title, text, productIds, ctaText }: BundleCardProps) => {
  const { shopSlug, catalog } = useStore();
  const { lines, setQuantity } = useCart(shopSlug);
  const products = productIds
    .split(/[,،\s]+/)
    .map(Number)
    .flatMap((id) => catalog.getProduct(id) ?? [])
    .filter((p) => p.stock > 0);
  if (!products.length) return <></>;
  const total = products.reduce((sum, p) => sum + p.price, 0);
  const allIn = products.every((p) => (lines[p.id] ?? 0) > 0);

  return (
    <section dir="rtl" className="my-8 grid overflow-hidden rounded-[2rem] bg-[#fff5d6] text-[#17301f] md:grid-cols-[1fr_1.3fr]">
      <img src={image} alt="" className="h-full min-h-56 w-full object-cover" />
      <div className="flex flex-col gap-4 p-6 md:p-8">
        <h2 className="font-display text-4xl">{title}</h2>
        {text ? <p className="text-sm leading-7 text-[#3d5a44]">{text}</p> : null}
        <ul className="flex flex-wrap gap-2">
          {products.map((p) => (
            <li key={p.id} className="flex items-center gap-2 rounded-full bg-white py-1 ps-1 pe-3 text-xs">
              <img src={p.image} alt="" className="size-8 rounded-full object-cover" />
              {p.title}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <strong className="text-xl">
            {formatNumber(total)} <span className="text-sm font-normal">تومان</span>
          </strong>
          <button
            type="button"
            disabled={allIn}
            onClick={() => products.forEach((p) => setQuantity(p.id, Math.max(1, lines[p.id] ?? 0)))}
            className="min-h-12 rounded-full bg-brand px-6 text-sm font-bold text-white disabled:bg-[#3d5a44]"
          >
            {allIn ? "همه در سبد شماست" : ctaText}
          </button>
        </div>
      </div>
    </section>
  );
};
