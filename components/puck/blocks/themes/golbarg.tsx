/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import Link from "next/link";
import { useStore } from "@/components/storefront/store-context";
import { resolveHref } from "../shared";

export interface ArchHeroProps {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  ctaText: string;
  link: string;
  secondaryText: string;
  secondaryLink: string;
}

/** بنر گلبرگ: عکس در قاب طاقی کنار تیتر بزرگ و دو دکمه */
export const ArchHero = ({ image, eyebrow, title, text, ctaText, link, secondaryText, secondaryLink }: ArchHeroProps) => {
  const { basePath } = useStore();
  return (
    <section dir="rtl" className="my-6 grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-[#fbe4e0] p-6 text-[#3a1f2b] md:grid-cols-[1.1fr_1fr] md:p-12">
      <div className="flex flex-col gap-4">
        {eyebrow ? <span className="self-start rounded-full bg-white px-3 py-1 text-xs font-bold text-brand">{eyebrow}</span> : null}
        <h1 className="font-display text-5xl leading-[1.15] font-bold md:text-7xl">{title}</h1>
        {text ? <p className="max-w-md text-[15px] leading-8 text-[#6b4f57]">{text}</p> : null}
        <div className="mt-2 flex flex-wrap gap-2">
          {ctaText ? (
            <Link href={resolveHref(basePath, link)} className="rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white">
              {ctaText}
            </Link>
          ) : null}
          {secondaryText ? (
            <Link href={resolveHref(basePath, secondaryLink)} className="rounded-full bg-white px-7 py-3.5 text-sm font-bold">
              {secondaryText}
            </Link>
          ) : null}
        </div>
      </div>
      <img src={image} alt="" className="mx-auto aspect-[4/5] w-full max-w-sm rounded-t-full object-cover shadow-xl shadow-[#c2185b]/10" />
    </section>
  );
};

export interface SkinFinderProps {
  heading: string;
  text: string;
  /** هر گزینه به جستجوی همان عبارت در برچسب‌ها می‌رود */
  options: { label: string; hint: string; query: string }[];
}

/** «پوستت چه نوعی است؟»: میان‌بُر به محصولات مناسب هر نوع پوست */
export const SkinFinder = ({ heading, text, options }: SkinFinderProps) => {
  const { basePath } = useStore();
  if (!options.length) return <></>;
  return (
    <section dir="rtl" className="my-10 flex flex-col items-center gap-5 rounded-[2.5rem] bg-white px-4 py-10 text-center text-[#3a1f2b] ring-1 ring-[#f1d5cf]">
      <h2 className="font-display text-4xl font-bold">{heading}</h2>
      {text ? <p className="max-w-lg text-sm leading-7 text-[#8a6b72]">{text}</p> : null}
      <div className="grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
        {options.map((o, i) => (
          <Link
            key={i}
            href={`${basePath}/search?q=${encodeURIComponent(o.query || o.label)}`}
            className="flex flex-col gap-1 rounded-3xl bg-[#fff6f4] p-5 ring-1 ring-[#f1d5cf] transition hover:bg-[#fbe4e0] hover:ring-brand"
          >
            <span className="font-display text-2xl font-bold">{o.label}</span>
            <span className="text-xs text-[#8a6b72]">{o.hint}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};
