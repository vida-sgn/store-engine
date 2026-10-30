import React from "react";

export interface FeaturesProps {
  heading: string;
  items: {
    emoji: string;
    title: string;
    text: string;
  }[];
}

export const Features = ({ heading, items }: FeaturesProps) => {
  if (!items.length) return <></>;

  return (
    <section className="my-6 px-2 py-10" dir="rtl">
      {heading ? (
        <h2 className="mb-8 text-center text-2xl font-bold text-slate-800">
          {heading}
        </h2>
      ) : null}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:shadow-md"
          >
            <div className="mb-3 text-4xl">{item.emoji}</div>
            <h3 className="mb-2 font-bold text-slate-800">{item.title}</h3>
            <p className="text-sm leading-6 text-slate-500">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
