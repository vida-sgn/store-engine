"use client";

import { BadgeCheck, CreditCard, Gift, Headset, RotateCcw, ShieldCheck, Truck, Wallet } from "lucide-react";

export const serviceIcons = {
  truck: Truck,
  badge: BadgeCheck,
  card: CreditCard,
  return: RotateCcw,
  support: Headset,
  shield: ShieldCheck,
  wallet: Wallet,
  gift: Gift,
} as const;

export const serviceIconOptions: { label: string; value: keyof typeof serviceIcons }[] = [
  { label: "ارسال", value: "truck" },
  { label: "اصالت", value: "badge" },
  { label: "اقساط", value: "card" },
  { label: "بازگشت کالا", value: "return" },
  { label: "پشتیبانی", value: "support" },
  { label: "گارانتی", value: "shield" },
  { label: "کیف پول", value: "wallet" },
  { label: "هدیه", value: "gift" },
];

export interface ServiceBarProps {
  items: { icon: keyof typeof serviceIcons; title: string }[];
}

/** نوار تعهدهای فروشگاه؛ هم زیر بخش خرید صفحه محصول و هم در صفحه اصلی کاربرد دارد */
export const ServiceBar = ({ items }: ServiceBarProps) => {
  if (!items.length) return <></>;
  return (
    <section dir="rtl" className="my-4 rounded-3xl bg-white px-4 py-5">
      <ul className="flex snap-x gap-2 overflow-x-auto [scrollbar-width:none] md:justify-around [&::-webkit-scrollbar]:hidden">
        {items.map((item, i) => {
          const Icon = serviceIcons[item.icon] ?? BadgeCheck;
          return (
            <li key={i} className="flex w-24 shrink-0 snap-start flex-col items-center gap-2 text-center md:w-auto md:flex-row md:text-start">
              <span className="grid size-11 place-items-center rounded-2xl bg-brand/10 text-brand">
                <Icon className="size-5" />
              </span>
              <span className="text-[11px] leading-5 font-medium text-zinc-600 md:text-xs">{item.title}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
