"use client";

import { cn } from "@/lib/utils";
import { tones, type Tone } from "./shared";

export interface TextColumnsProps {
  heading: string;
  align: "start" | "center" | "end";
  tone: Tone;
  items: { title: string; text: string }[];
}

const alignMap: Record<TextColumnsProps["align"], { text: string; items: string }> = {
  start: { text: "text-start", items: "items-start" },
  center: { text: "text-center", items: "items-center" },
  end: { text: "text-end", items: "items-end" },
};

/** ردیف تعهدها یا مزیت‌ها به صورت ستون‌های متنی ساده با خط جداکننده */
export const TextColumns = ({ heading, align = "start", tone, items }: TextColumnsProps) => {
  if (!items.length) return <></>;
  const alignment = alignMap[align] ?? alignMap.start;

  return (
    <div className={cn("my-10 rounded-3xl px-6 py-8", tones[tone])}>
      {heading ? (
        <h2 className={cn("mb-6 text-xl font-bold", alignment.text)}>
          {heading}
        </h2>
      ) : null}
      <section dir="rtl" className={cn("grid grid-cols-2 gap-6 md:grid-cols-4", alignment.text)}>
        {items.map((item, i) => (
          <div key={i} className={cn("flex flex-col gap-1", alignment.items)}>
            <strong className="text-[15px]">{item.title}</strong>
            <span className="text-[13px] opacity-70">{item.text}</span>
          </div>
        ))}
      </section>
    </div>
  );
};
