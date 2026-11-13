/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { customBg, fontClassFor, textOr, toneSurface, type Tone } from "./shared";

export interface HeroProps {
  /** تیتر بنر؛ پیش‌فرض همان متن امروز است */
  title?: string;
  /** زیرعنوان بنر */
  subtitle?: string;
  /** متن دکمه؛ خالی یعنی دکمه رندر نشود */
  buttonText?: string;
  /** آدرس مقصد دکمه */
  buttonLink?: string;
  /** آدرس تصویر پس‌زمینهٔ بنر؛ خالی یعنی بنر بدون عکس */
  imageUrl?: string;
  align?: "center" | "start";
  /** پس‌زمینه: پریست پالت، یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** فونت متن بنر */
  font?: "sans" | "display";
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

export const Hero = ({
  title,
  subtitle,
  buttonText,
  buttonLink,
  imageUrl,
  align = "center",
  background = "none",
  font = "sans",
  weight,
}: HeroProps) => {
  const TITLE = textOr(title, "فروشگاه آنلاین نسل جدید");
  const SUBTITLE = textOr(subtitle, "طراحی شده با معماری Server-Driven UI و سرعت بارگذاری فوق‌العاده");
  const BUTTON_TEXT = textOr(buttonText, "شروع خرید");
  const BUTTON_LINK = textOr(buttonLink, "#products");
  const IMAGE_URL = textOr(imageUrl, "");

  const isStart = align === "start";
  // بنر پیش‌فرض تیره با متن روشن است؛ با پالت، هم پس‌زمینه و هم رنگ متن عوض می‌شود
  const surf = toneSurface(background);

  return (
    <section
      dir="rtl"
      className={cn(
        "relative my-6 overflow-hidden rounded-3xl",
        surf ? [surf.bg, surf.base] : "bg-brand-ink text-on-brand-ink",
        fontClassFor(font, weight)
      )}
      style={customBg(background)}
    >
      {IMAGE_URL ? (
        <>
          <img
            src={IMAGE_URL}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
        </>
      ) : null}
      <div
        className={`relative flex flex-col gap-6 p-10 sm:p-16 ${
          isStart ? "items-start text-start" : "items-center text-center"
        }`}
      >
        <h1 className="max-w-2xl text-3xl font-extrabold leading-snug sm:text-5xl">
          {TITLE}
        </h1>
        <p className={cn("max-w-xl text-base leading-8 sm:text-lg", surf ? surf.muted : "text-on-brand-ink/80")}>
          {SUBTITLE}
        </p>
        {BUTTON_TEXT ? (
          <Link
            href={BUTTON_LINK || "#"}
            className="mt-2 rounded-xl bg-brand px-8 py-3 font-semibold text-on-brand transition hover:brightness-110"
          >
            {BUTTON_TEXT}
          </Link>
        ) : null}
      </div>
    </section>
  );
};
