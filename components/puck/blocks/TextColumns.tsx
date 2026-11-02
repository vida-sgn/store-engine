"use client";

export interface TextColumnsProps {
  items: { title: string; text: string }[];
}

/** ردیف تعهدها یا مزیت‌ها به صورت ستون‌های متنی ساده با خط جداکننده */
export const TextColumns = ({ items }: TextColumnsProps) => {
  if (!items.length) return <></>;
  return (
    <section dir="rtl" className="my-10 grid grid-cols-2 gap-6 border-y border-current/10 py-8 md:grid-cols-4">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col gap-1">
          <strong className="text-[15px]">{item.title}</strong>
          <span className="text-[13px] opacity-70">{item.text}</span>
        </div>
      ))}
    </section>
  );
};
