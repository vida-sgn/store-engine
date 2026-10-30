import React from "react";

export interface ProductGridProps {
  heading: string;
  columns: 2 | 3 | 4;
}

const mockProducts = [
  { id: 1, name: "کفش ورزشی نایک", price: "۲,۵۰۰,۰۰۰ تومان" },
  { id: 2, name: "تیشرت نخی کلاسیک", price: "۴۵۰,۰۰۰ تومان" },
  { id: 3, name: "کوله پشتی روزمره", price: "۱,۲۰۰,۰۰۰ تومان" },
  { id: 4, name: "ساعت هوشمند ورزشی", price: "۳,۸۰۰,۰۰۰ تومان" },
];

export const ProductGrid = ({ heading, columns }: ProductGridProps) => {
  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className="py-10 px-4 my-4" dir="rtl">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">{heading}</h2>
      <div className={`grid gap-6 ${gridCols[columns]}`}>
        {mockProducts.map((product) => (
          <div key={product.id} className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white">
            <div className="h-40 bg-slate-100 rounded-lg mb-4 flex items-center justify-center text-slate-400">
              تصویر محصول
            </div>
            <h3 className="font-semibold text-slate-800">{product.name}</h3>
            <p className="text-indigo-600 font-bold mt-2">{product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};