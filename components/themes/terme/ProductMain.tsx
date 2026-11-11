/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductExtras } from "@/components/puck/blocks/product/ProductExtras";
import type { ProductMainProps } from "@/components/puck/blocks/product/ProductMain";
import { NeedsContext } from "@/components/puck/blocks/product/shared";
import { useCartLine } from "@/components/storefront/add-to-cart";
import { useProductPage } from "@/components/storefront/page-data";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";

/** صفحه محصول ترمه: گالری دوستونه عمودی، پنل چسبان با انتخاب رنگ و سایز و آکاردئون جزئیات */
export function TermeProductMain({
  showThumbnails = true,
  showHighlights = true,
  showPriceChart = true,
  showConsult = true,
  showPriceRequest = true,
}: ProductMainProps) {
  // TODO(backend): مقادیر واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شود
  const INSTALLMENTS = 4;
  const DELIVERY_TEXT = "ارسال رایگان بالای ۳ میلیون تومان";

  const page = useProductPage();
  const { shopSlug, basePath, catalog } = useStore();
  const favorites = useProductList(shopSlug, "favorites");
  const [color, setColor] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const product = page?.product;
  const line = useCartLine(product ?? { id: -1, title: "", image: "", price: 0, stock: 0, categories: [] });
  if (!page || !product) return <NeedsContext label="معرفی و خرید محصول" />;

  const { details } = page;
  const images = details?.images.length ? details.images : [product.image];
  const category = catalog.categories.find((c) => product.categories.includes(c.slug));
  const sizes = product.sizes ?? [];
  const soldOut = product.soldOutSizes ?? [];
  const needsSize = sizes.length > 1;
  const fav = favorites.has(product.id);

  const addToBag = () => {
    if (needsSize && !size) return;
    line.inc();
    setAdded(true);
  };

  return (
    <section className="my-6 flex flex-col gap-10 text-[#111] md:flex-row md:items-start">
      <div
        className={cn(
          "grid gap-2 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto md:w-[58%]",
          showThumbnails ? "grid-cols-2" : "grid-cols-1"
        )}
      >
        {(showThumbnails ? images : images.slice(0, 1)).map((src, i) => (
          <img key={src + i} src={src} alt={i === 0 ? product.title : ""} className="aspect-[3/4] w-full object-cover max-md:w-[85%] max-md:shrink-0 max-md:snap-start" />
        ))}
      </div>

      <div className="flex flex-col gap-6 md:sticky md:top-28 md:flex-1">
        <nav aria-label="مسیر" className="flex gap-1.5 text-xs text-stone-500">
          <Link href={basePath} className="hover:text-[#111]">خانه</Link>/
          {category ? <Link href={`${basePath}/category/${category.slug}`} className="hover:text-[#111]">{category.title}</Link> : null}
        </nav>
        <div className="flex flex-col gap-2">
          {product.isNew ? <span className="text-xs font-bold tracking-wide text-brand-ink">مجموعه تازه</span> : null}
          <h1 className="font-display text-4xl leading-tight font-bold">{product.title}</h1>
          <div className="flex items-baseline gap-3">
            <strong className="text-2xl">{formatNumber(product.price)} تومان</strong>
            {product.compareAt ? <s className="text-sm text-stone-400">{formatNumber(product.compareAt)}</s> : null}
          </div>
          {INSTALLMENTS > 1 ? (
            <span className="text-xs text-stone-600">
              یا {formatNumber(INSTALLMENTS)} قسط {formatNumber(Math.ceil(product.price / INSTALLMENTS))} تومانی با اسنپ‌پی
            </span>
          ) : null}
        </div>

        {product.colors?.length ? (
          <fieldset>
            <legend className="mb-3 text-sm">
              رنگ: <strong>{product.colors[color]?.name}</strong>
            </legend>
            <div className="flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  aria-pressed={i === color}
                  onClick={() => setColor(i)}
                  className={cn("size-11 rounded-full ring-1 ring-black/10", i === color && "ring-2 ring-[#111] ring-offset-2")}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </fieldset>
        ) : null}

        {needsSize ? (
          <fieldset>
            <legend className="mb-3 flex w-full justify-between text-sm">
              <span>
                سایز: <strong>{size ?? "انتخاب کنید"}</strong>
              </span>
            </legend>
            <div className="grid grid-cols-5 gap-2">
              {sizes.map((s) => {
                const out = soldOut.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={out}
                    aria-pressed={size === s}
                    onClick={() => setSize(s)}
                    className={cn(
                      "h-12 border text-sm",
                      size === s ? "border-[#111] bg-[#111] text-white" : "border-stone-300",
                      out && "bg-stone-100 text-stone-400 line-through"
                    )}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            {soldOut.length ? <p className="mt-2 text-xs text-brand-ink">سایز {soldOut.join("، ")} تمام شده است.</p> : null}
          </fieldset>
        ) : null}

        <div className="flex gap-2">
          {product.stock > 0 ? (
            <button type="button" onClick={addToBag} className={cn("h-14 flex-1 bg-[#111] text-[15px] font-bold text-white", needsSize && !size && "opacity-60")}>
              {needsSize && !size ? "اول سایز را انتخاب کنید" : `افزودن به سبد${size ? ` · ${size}` : ""}`}
            </button>
          ) : (
            <span className="grid h-14 flex-1 place-items-center bg-stone-100 text-stone-500">ناموجود</span>
          )}
          <button
            type="button"
            onClick={() => favorites.toggle(product.id)}
            aria-label={fav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
            aria-pressed={fav}
            className="grid size-14 place-items-center border border-[#111]"
          >
            <Heart className={cn("size-5", fav && "fill-current")} strokeWidth={1.5} />
          </button>
        </div>
        <ProductExtras
          product={product}
          priceHistory={page.priceHistory}
          showConsult={showConsult}
          showPriceRequest={showPriceRequest}
          showPriceChart={showPriceChart}
        />
        {added && line.quantity > 0 ? (
          <p role="status" className="flex justify-between bg-stone-100 px-4 py-3 text-sm">
            {formatNumber(line.quantity)} عدد در سبد شماست
            <Link href={`${basePath}/cart`} className="font-bold underline">مشاهده سبد</Link>
          </p>
        ) : null}
        {showHighlights && details?.highlights.length ? (
          <ul className="flex flex-col gap-1.5 border-t border-stone-200 pt-4 text-sm text-stone-700">
            {details.highlights.map((h, i) => (
              <li key={i} className="flex gap-2 before:mt-2.5 before:size-1 before:shrink-0 before:rounded-full before:bg-[#111]">
                {h}
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="flex flex-col gap-2 border-y border-stone-200 py-4 text-sm text-stone-700">
          <li>{DELIVERY_TEXT}</li>
          <li>۱۴ روز مهلت تعویض سایز پس از تحویل</li>
        </ul>
        <div className="flex flex-col">
          {details?.summary ? (
            <details open className="border-b border-stone-200 py-4">
              <summary className="cursor-pointer text-sm font-bold">توضیحات</summary>
              <p className="mt-3 text-sm leading-8 text-stone-700">{details.summary}</p>
            </details>
          ) : null}
          {details?.specs.length ? (
            <details className="border-b border-stone-200 py-4">
              <summary className="cursor-pointer text-sm font-bold">جنس و نگهداری</summary>
              <dl className="mt-3 flex flex-col gap-2 text-sm">
                {details.specs.map(([k, v], i) => (
                  <div key={i} className="flex gap-3">
                    <dt className="w-24 shrink-0 text-stone-500">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ) : null}
          {needsSize ? (
            <details className="border-b border-stone-200 py-4">
              <summary className="cursor-pointer text-sm font-bold">راهنمای سایز</summary>
              <p className="mt-3 text-sm leading-7 text-stone-700">
                سایزهای موجود: {sizes.join("، ")}. اگر بین دو سایز هستید، سایز بزرگ‌تر را انتخاب کنید یا از گفتگوی آنلاین بپرسید.
              </p>
            </details>
          ) : null}
        </div>
      </div>
    </section>
  );
}
