import React from "react";
import { mockProducts } from "@/lib/mock-data";

export interface ProductGridProps {
  heading: string;
  columns: 2 | 3 | 4;
  showPrices: boolean;
}

const gradients = [
  "from-indigo-100 to-indigo-50",
  "from-emerald-100 to-emerald-50",
  "from-amber-100 to-amber-50",
  "from-rose-100 to-rose-50",
  "from-sky-100 to-sky-50",
  "from-violet-100 to-violet-50",
];

export const ProductGrid = ({ heading, columns, showPrices }: ProductGridProps) => {
  const gridCols: Record<ProductGridProps["columns"], string> = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className="my-4 px-2 py-10" dir="rtl">
      {heading ? (
        <h2 className="mb-6 text-2xl font-bold text-slate-800">{heading}</h2>
      ) : null}
      <div className={`grid gap-6 ${gridCols[columns]}`}>
        {mockProducts.map((product, index) => (
          <article
            key={product.id}
            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div
              className={`mb-4 flex h-40 items-center justify-center rounded-xl bg-gradient-to-bl text-5xl ${
                gradients[index % gradients.length]
              }`}
            >
              {product.emoji}
            </div>
            <h3 className="font-semibold text-slate-800">{product.name}</h3>
            {showPrices ? (
              <p className="mt-2 font-bold text-indigo-600">{product.price}</p>
            ) : null}
            <button
              type="button"
              className="mt-4 rounded-lg bg-slate-900 py-2 text-sm font-medium text-white transition group-hover:bg-indigo-600"
            >
              افزودن به سبد
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
