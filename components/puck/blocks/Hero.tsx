/* eslint-disable @next/next/no-img-element -- بلاک‌ها داخل iframe ادیتور Puck رندر می‌شوند و تگ img ساده‌تر و مطمئن‌تر از next/image است */

import React from "react";
import Link from "next/link";

export interface HeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  imageUrl: string;
  align: "center" | "start";
}

export const Hero = ({
  title,
  subtitle,
  buttonText,
  buttonLink,
  imageUrl,
  align,
}: HeroProps) => {
  const isStart = align === "start";

  return (
    <section
      dir="rtl"
      className={`relative my-6 overflow-hidden rounded-3xl bg-gradient-to-bl from-slate-900 via-slate-800 to-indigo-950 text-white shadow-lg`}
    >
      {imageUrl ? (
        <>
          <img
            src={imageUrl}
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
          {title}
        </h1>
        <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
          {subtitle}
        </p>
        {buttonText ? (
          <Link
            href={buttonLink || "#"}
            className="mt-2 rounded-xl bg-indigo-500 px-8 py-3 font-semibold transition hover:bg-indigo-400"
          >
            {buttonText}
          </Link>
        ) : null}
      </div>
    </section>
  );
};
