/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/components/storefront/store-context";
import { cn } from "@/lib/utils";
import { resolveHref, tones, type Tone } from "./shared";

export interface HeroSlide {
  /** banner: تصویر تمام‌قد طراحی‌شده؛ product: متن + عکس محصول روی زمینه رنگی */
  layout: "banner" | "product";
  title: string;
  subtitle: string;
  buttonText: string;
  link: string;
  image: string;
  tone: Tone;
}

export interface SideCard {
  title: string;
  subtitle: string;
  link: string;
  image: string;
  tone: Tone;
}

export interface HeroSliderProps {
  slides: HeroSlide[];
  sideCards: SideCard[];
  interval: number;
}

function Slide({ slide, href, active }: { slide: HeroSlide; href: string; active: boolean }) {
  if (slide.layout === "banner") {
    return (
      <Link href={href} tabIndex={active ? 0 : -1} className="block size-full">
        <img src={slide.image} alt={slide.title} className="size-full object-cover" />
      </Link>
    );
  }

  return (
    <div className={cn("flex size-full items-center gap-4 px-6 sm:px-12", tones[slide.tone])}>
      <div className="flex max-w-md flex-1 flex-col items-start gap-2 sm:gap-4">
        <h2 className="text-lg leading-snug font-black sm:text-3xl lg:text-4xl">{slide.title}</h2>
        <p className="line-clamp-2 text-xs leading-6 opacity-70 sm:text-base sm:leading-7">{slide.subtitle}</p>
        {slide.buttonText ? (
          <Link
            href={href}
            tabIndex={active ? 0 : -1}
            className="mt-1 rounded-xl bg-brand px-4 py-2 text-xs font-bold text-white shadow-sm shadow-brand/30 transition hover:brightness-110 sm:px-6 sm:py-3 sm:text-sm"
          >
            {slide.buttonText}
          </Link>
        ) : null}
      </div>
      {slide.image ? (
        <img
          src={slide.image}
          alt=""
          className="h-[80%] w-2/5 max-w-[340px] object-contain mix-blend-multiply"
        />
      ) : null}
    </div>
  );
}

export const HeroSlider = ({ slides, sideCards, interval }: HeroSliderProps) => {
  const { basePath } = useStore();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const current = count ? index % count : 0;

  useEffect(() => {
    if (count < 2 || paused || !interval) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), interval * 1000);
    return () => clearInterval(id);
  }, [count, paused, interval]);

  if (!count) return <></>;

  const go = (step: number) => setIndex((current + step + count) % count);

  return (
    <section dir="rtl" className="my-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div
        className="group relative h-[180px] overflow-hidden rounded-3xl bg-zinc-200 sm:h-[280px] lg:h-[340px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
      >
        <div
          className="flex size-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${current * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className="size-full shrink-0"
              aria-hidden={i !== current}
              aria-roledescription="slide"
            >
              <Slide slide={slide} href={resolveHref(basePath, slide.link)} active={i === current} />
            </div>
          ))}
        </div>

        {count > 1 ? (
          <>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`اسلاید ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === current ? "w-6 bg-brand" : "w-1.5 bg-zinc-900/20"
                  )}
                />
              ))}
            </div>
            <div className="absolute bottom-3 left-4 hidden gap-1.5 opacity-0 transition group-hover:opacity-100 sm:flex">
              <button type="button" aria-label="اسلاید قبلی" onClick={() => go(-1)} className="grid size-9 place-items-center rounded-full bg-white/90 text-zinc-700 shadow">
                <ChevronRight className="size-5" />
              </button>
              <button type="button" aria-label="اسلاید بعدی" onClick={() => go(1)} className="grid size-9 place-items-center rounded-full bg-white/90 text-zinc-700 shadow">
                <ChevronLeft className="size-5" />
              </button>
            </div>
          </>
        ) : null}
      </div>

      {sideCards.length ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:grid-rows-2">
          {sideCards.slice(0, 2).map((card, i) => (
            <Link
              key={i}
              href={resolveHref(basePath, card.link)}
              className={cn(
                "group/side relative flex h-28 items-center overflow-hidden rounded-3xl p-4 sm:h-36 lg:h-auto",
                tones[card.tone]
              )}
            >
              <div className="relative z-10 flex max-w-[60%] flex-col gap-1">
                <span className="text-sm font-black sm:text-base">{card.title}</span>
                <span className="text-[11px] opacity-70 sm:text-xs">{card.subtitle}</span>
              </div>
              <img
                src={card.image}
                alt=""
                className="absolute -left-2 bottom-0 h-[90%] w-1/2 object-contain mix-blend-multiply transition duration-300 group-hover/side:scale-105"
              />
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
};
