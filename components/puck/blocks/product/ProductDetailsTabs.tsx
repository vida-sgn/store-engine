"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquareText, Star } from "lucide-react";
import { useProductPageOrSample } from "./sample";
import { useStore } from "@/components/storefront/store-context";
import type { ContentBlock } from "@/lib/product-details";
import { cn } from "@/lib/utils";
import { NeedsContext, type PuckEditProps } from "./shared";
import { customBg, fontStyle, textOr, toneBgClass, type SectionFont, type Tone } from "../shared";

export interface ProductDetailsTabsProps {
  showReviews?: boolean;
  /** توضیحات بلند ابتدا تا این ارتفاع نشان داده می‌شوند و دکمه «بیشتر» دارند */
  collapseDescription?: boolean;
  /** عنوان تب معرفی محصول */
  descriptionTitle?: string;
  /** عنوان تب مشخصات فنی */
  specsTitle?: string;
  /** عنوان تب دیدگاه‌ها */
  reviewsTitle?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const sections = ["description", "specs", "reviews"] as const;
type SectionId = (typeof sections)[number];

function Content({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-4 text-[15px] leading-8 text-zinc-700">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return <h3 key={i} className="pt-2 text-base font-black text-zinc-900">{block.text}</h3>;
          case "list":
            return (
              <ul key={i} className="grid gap-1.5 sm:grid-cols-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2 before:mt-3 before:size-1.5 before:shrink-0 before:rounded-full before:bg-brand/60">
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl ring-1 ring-zinc-100">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-zinc-100">
                    {block.rows.map((row, r) => (
                      <tr key={r} className={r === 0 ? "bg-zinc-50 font-bold" : ""}>
                        {row.map((cell, c) => <td key={c} className="px-3 py-2">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return <p key={i}>{block.text}</p>;
        }
      })}
    </div>
  );
}

export const ProductDetailsTabs = ({
  showReviews = true,
  collapseDescription = true,
  descriptionTitle,
  specsTitle,
  reviewsTitle,
  background = "none",
  font,
  weight,
  puck,
}: ProductDetailsTabsProps & PuckEditProps) => {
  const DESCRIPTION_TITLE = textOr(descriptionTitle, "معرفی محصول");
  const SPECS_TITLE = textOr(specsTitle, "مشخصات فنی");
  const REVIEWS_TITLE = textOr(reviewsTitle, "دیدگاه‌ها");

  const page = useProductPageOrSample(Boolean(puck?.isEditing));
  const { basePath } = useStore();
  const [active, setActive] = useState<SectionId>("description");
  /**
   * وضعیت باز/بستهٔ توضیحات بلند.
   * پیش‌فرض از تنظیم بلاک می‌آید ولی «بازبودن» جدا از آن حساب می‌شود تا عوض‌کردن
   * تنظیم در ادیتور هم بلافاصله اثر کند (useState فقط بار اول مقدار می‌گیرد).
   */
  const [open, setOpen] = useState(false);
  const expanded = !collapseDescription || open;

  // تب فعال با اسکرول همگام می‌شود؛ مثل دیجی‌کالا همه بخش‌ها زیر هم هستند و تب‌ها لنگرند
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-140px 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  if (!page) return <NeedsContext label="توضیحات و مشخصات" />;
  const { details } = page;

  const tabs: { id: SectionId; label: string; show: boolean }[] = [
    { id: "description", label: DESCRIPTION_TITLE, show: !!(details?.summary || details?.content.length) },
    { id: "specs", label: SPECS_TITLE, show: !!details?.specs.length },
    { id: "reviews", label: REVIEWS_TITLE, show: showReviews },
  ];
  const visibleTabs = tabs.filter((t) => t.show);
  if (!visibleTabs.length) return <></>;

  return (
    <section
      dir="rtl"
      className={cn("my-4 rounded-3xl bg-white", toneBgClass(background))}
      style={{ ...customBg(background), ...fontStyle(font, weight) }}
    >
      <nav className="sticky top-[118px] z-20 flex gap-1 overflow-x-auto rounded-t-3xl border-b border-zinc-100 bg-white/95 px-4 backdrop-blur md:top-[73px]">
        {visibleTabs.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className={cn(
              "relative shrink-0 px-3 py-4 text-sm font-bold transition",
              active === tab.id ? "text-brand-text after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand" : "text-zinc-500 hover:text-zinc-800"
            )}
          >
            {tab.label}
          </a>
        ))}
      </nav>

      <div className="divide-y divide-zinc-100 px-4 md:px-8">
        {tabs[0].show && details ? (
          <div id="description" className="scroll-mt-40 py-8">
            <h2 className="mb-4 text-lg font-black text-zinc-900">{DESCRIPTION_TITLE}</h2>
            {details.summary ? (
              <p className="mb-6 rounded-2xl bg-zinc-50 p-4 text-[15px] leading-8 text-zinc-700">{details.summary}</p>
            ) : null}
            {details.content.length ? (
              <div className={cn("relative", !expanded && "max-h-[420px] overflow-hidden")}>
                <Content blocks={details.content} />
                {!expanded ? <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white" /> : null}
              </div>
            ) : null}
            {details.content.length && collapseDescription ? (
              <button type="button" onClick={() => setOpen((v) => !v)} className="mt-3 text-sm font-bold text-brand">
                {expanded ? "بستن" : "مشاهده بیشتر"}
              </button>
            ) : null}
          </div>
        ) : null}

        {tabs[1].show && details ? (
          <div id="specs" className="scroll-mt-40 py-8">
            <h2 className="mb-4 text-lg font-black text-zinc-900">{SPECS_TITLE}</h2>
            <dl className="divide-y divide-zinc-100 md:max-w-3xl">
              {details.specs.map(([key, value], i) => (
                <div key={i} className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)] gap-4 py-3 text-sm">
                  <dt className="text-zinc-500">{key}</dt>
                  <dd className="font-medium text-zinc-800">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        {showReviews ? (
          <div id="reviews" className="scroll-mt-40 py-8">
            <h2 className="mb-4 text-lg font-black text-zinc-900">{REVIEWS_TITLE}</h2>
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-zinc-200 p-6 md:flex-row md:items-center">
              <MessageSquareText className="size-10 text-zinc-300" />
              <div className="flex-1">
                <p className="font-bold text-zinc-800">هنوز دیدگاهی برای این کالا ثبت نشده</p>
                <p className="mt-1 text-sm text-zinc-500">
                  اگر این کالا را خریده‌اید، اولین نفری باشید که تجربه‌تان را با دیگران به اشتراک می‌گذارد.
                </p>
              </div>
              <Link
                href={`${basePath}/account`}
                className="flex items-center gap-1.5 rounded-xl border border-brand px-4 py-2.5 text-sm font-bold text-brand-text transition hover:bg-brand hover:text-on-brand"
              >
                <Star className="size-4" /> ثبت دیدگاه
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};
