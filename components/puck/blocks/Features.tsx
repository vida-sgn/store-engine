import React from "react";
import { cn } from "@/lib/utils";
import { tones, type Tone } from "./shared";

export interface FeaturesProps {
  heading: string;
  tone?: Tone;
  columns?: 2 | 3 | 4;
  items: {
    emoji: string;
    title: string;
    text: string;
  }[];
}

const colsMap: Record<2 | 3 | 4, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export const Features = ({ heading, tone = "zinc", columns = 3, items }: FeaturesProps) => {
  if (!items?.length) return <></>;

  return (
    <section className={cn("my-6 rounded-3xl px-4 py-8 md:px-8", tones[tone ?? "zinc"])} dir="rtl">
      {heading ? (
        <h2 className="mb-8 text-center text-2xl font-bold">
          {heading}
        </h2>
      ) : null}
      <div className={cn("grid gap-6", colsMap[columns ?? 3] ?? colsMap[3])}>
        {items.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white/60 p-6 text-center transition hover:bg-white/80"
          >
            <div className="mb-3 text-4xl">{item.emoji}</div>
            <h3 className="mb-2 font-bold">{item.title}</h3>
            <p className="text-sm leading-6 opacity-70">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
