/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Plus, Sparkles } from "lucide-react";
import { ProductExtras } from "@/components/puck/blocks/product/ProductExtras";
import type { ProductMainProps } from "@/components/puck/blocks/product/ProductMain";
import { NeedsContext } from "@/components/puck/blocks/product/shared";
import { useCartLine } from "@/components/storefront/add-to-cart";
import { useProductPage } from "@/components/storefront/page-data";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber, type Product } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";

/** ترتیب مراحل روتین مراقبت؛ پیشنهاد «کامل کردن روتین» از همین ترتیب می‌آید */
const ROUTINE = ["skincare", "moisturizer", "sun"];

/** صفحه محصول گلبرگ: گالری گرد، انتخاب حجم و رنگ، ترکیبات کلیدی، نحوه استفاده و روتین پیشنهادی */
export function GolbargProductMain({
  showThumbnails = true,
  showHighlights = true,
  showPriceChart = true,
  showConsult = true,
  showPriceRequest = true,
}: ProductMainProps) {
  // TODO(backend): مقادیر واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شود
  const INSTALLMENTS = 4;
  const DELIVERY_TEXT = "۲ نمونه رایگان به انتخاب شما همراه سفارش";

  const page = useProductPage();
  const { shopSlug, basePath, catalog } = useStore();
  const favorites = useProductList(shopSlug, "favorites");
  const [image, setImage] = useState(0);
  const [variant, setVariant] = useState(() => Math.max(0, (page?.product.variants ?? []).findIndex((v) => v.price === page?.product.price)));
  const [shade, setShade] = useState(0);
  const product = page?.product;
  const line = useCartLine(product ?? { id: -1, title: "", image: "", price: 0, stock: 0, categories: [] });
  if (!page || !product) return <NeedsContext label="معرفی و خرید محصول" />;

  const { details } = page;
  const images = details?.images.length ? details.images : [product.image];
  const variants = product.variants ?? [];
  const price = variants[variant]?.price ?? product.price;
  const spec = (key: string) => details?.specs.find(([k]) => k === key)?.[1];
  const howTo = spec("نحوه استفاده");
  const skinTypes = spec("نوع پوست");
  const routine = ROUTINE.filter((slug) => !product.categories.includes(slug))
    .map((slug) => catalog.products.find((p) => p.categories.includes(slug) && p.stock > 0))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 2);
  const fav = favorites.has(product.id);

  return (
    <section className="my-6 flex flex-col gap-8 text-[#3a1f2b]">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3 md:flex-row-reverse">
          <img src={images[image]} alt={product.title} className="aspect-[4/5] w-full rounded-[2rem] bg-[#fbe4e0] object-cover md:flex-1" />
          {showThumbnails && images.length > 1 ? (
            <div className="flex gap-2 md:flex-col">
              {images.map((src, i) => (
                <button key={src + i} type="button" aria-label={`تصویر ${formatNumber(i + 1)}`} aria-pressed={i === image} onClick={() => setImage(i)} className={cn("overflow-hidden rounded-2xl ring-2", i === image ? "ring-brand" : "ring-transparent")}>
                  <img src={src} alt="" className="size-16 object-cover md:size-20" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-5">
          <nav aria-label="مسیر" className="flex gap-1.5 text-xs text-[#8a6b72]">
            <Link href={basePath}>خانه</Link>/
            {catalog.categories.filter((c) => product.categories.includes(c.slug)).slice(0, 1).map((c) => (
              <Link key={c.slug} href={`${basePath}/category/${c.slug}`}>{c.title}</Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2">
            {product.brand ? <span className="text-xs font-bold tracking-wide text-brand">{product.brand}</span> : null}
            <h1 className="font-display text-5xl leading-tight font-bold">{product.title}</h1>
            {details?.summary ? <p className="text-sm leading-7 text-[#6b4f57]">{details.summary}</p> : null}
            {product.tags?.length ? (
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((t) => (
                  <span key={t} className="rounded-full bg-[#fbe4e0] px-3 py-1 text-xs text-[#8a3a55]">{t}</span>
                ))}
              </div>
            ) : null}
          </div>

          {variants.length > 1 ? (
            <fieldset>
              <legend className="mb-2 text-sm">{product.variantLabel ?? "حجم"}</legend>
              <div className="flex flex-wrap gap-2">
                {variants.map((v, i) => (
                  <button
                    key={v.name}
                    type="button"
                    aria-pressed={i === variant}
                    onClick={() => setVariant(i)}
                    className={cn("flex min-h-12 flex-col items-center justify-center rounded-2xl px-4 text-sm ring-1", i === variant ? "bg-[#3a1f2b] text-white ring-[#3a1f2b]" : "bg-white ring-[#f1d5cf]")}
                  >
                    {v.name}
                    {v.price ? <span className="text-[11px] opacity-70">{formatNumber(v.price)}</span> : null}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          {product.colors?.length ? (
            <fieldset>
              <legend className="mb-2 text-sm">
                رنگ: <strong>{product.colors[shade]?.name}</strong>
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    aria-pressed={i === shade}
                    onClick={() => setShade(i)}
                    className={cn("size-11 rounded-full ring-2 ring-offset-2 ring-offset-[#fff6f4]", i === shade ? "ring-[#3a1f2b]" : "ring-transparent")}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
            </fieldset>
          ) : null}

          <div className="flex flex-col gap-3 rounded-[1.75rem] bg-white p-5 ring-1 ring-[#f1d5cf]">
            <div className="flex items-baseline justify-between gap-3">
              <strong className="text-2xl">
                {formatNumber(price)} <span className="text-sm font-normal">تومان</span>
              </strong>
              {product.compareAt && !variants[variant]?.price ? <s className="text-sm text-[#b39aa0]">{formatNumber(product.compareAt)}</s> : null}
            </div>
            {INSTALLMENTS > 1 ? (
              <span className="text-xs text-[#8a6b72]">
                {formatNumber(INSTALLMENTS)} قسط {formatNumber(Math.ceil(price / INSTALLMENTS))} تومانی بدون کارمزد
              </span>
            ) : null}
            <div className="flex gap-2">
              {product.stock > 0 ? (
                <button type="button" onClick={line.inc} className="h-13 min-h-12 flex-1 rounded-full bg-brand font-bold text-white">
                  {line.quantity ? `افزودن دوباره · ${formatNumber(line.quantity)} در سبد` : "افزودن به سبد"}
                </button>
              ) : (
                <span className="grid min-h-12 flex-1 place-items-center rounded-full bg-[#fbe4e0] text-[#8a6b72]">ناموجود</span>
              )}
              <button type="button" onClick={() => favorites.toggle(product.id)} aria-label={fav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"} aria-pressed={fav} className="grid size-12 place-items-center rounded-full ring-1 ring-[#f1d5cf]">
                <Heart className={cn("size-5", fav && "fill-brand text-brand")} />
              </button>
            </div>
            <ProductExtras
              product={product}
              priceHistory={page.priceHistory}
              showConsult={showConsult}
              showPriceRequest={showPriceRequest}
              showPriceChart={showPriceChart}
            />
            <span className="flex items-center gap-1.5 text-xs text-[#8a6b72]">
              <Sparkles className="size-4 text-brand" />
              {DELIVERY_TEXT}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {showHighlights && details?.highlights.length ? (
          <div className="flex flex-col gap-3 rounded-[1.75rem] bg-white p-6 ring-1 ring-[#f1d5cf]">
            <h2 className="font-display text-2xl font-bold">ترکیبات کلیدی</h2>
            <ul className="flex flex-wrap gap-2">
              {details.highlights.map((h, i) => (
                <li key={i} className="rounded-full bg-[#fbe4e0] px-3 py-1.5 text-sm">{h}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {howTo || skinTypes ? (
          <div className="flex flex-col gap-3 rounded-[1.75rem] bg-white p-6 ring-1 ring-[#f1d5cf]">
            <h2 className="font-display text-2xl font-bold">نحوه استفاده</h2>
            {skinTypes ? <p className="text-sm"><strong>مناسب برای:</strong> پوست {skinTypes}</p> : null}
            {howTo ? <p className="text-sm leading-7 text-[#6b4f57]">{howTo}</p> : null}
          </div>
        ) : null}
        {routine.length ? (
          <div className="flex flex-col gap-3 rounded-[1.75rem] bg-[#3a1f2b] p-6 text-[#fbe4e0]">
            <h2 className="font-display text-2xl font-bold text-white">روتینت را کامل کن</h2>
            {routine.map((p) => (
              <RoutineItem key={p.id} product={p} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function RoutineItem({ product }: { product: Product }) {
  const { basePath } = useStore();
  const line = useCartLine(product);
  return (
    <div className="flex items-center gap-3">
      <img src={product.image} alt="" className="size-14 rounded-2xl object-cover" />
      <div className="flex min-w-0 flex-1 flex-col">
        <Link href={`${basePath}/product/${product.id}`} className="truncate text-sm text-white">{product.title}</Link>
        <span className="text-xs">{formatNumber(product.price)} تومان</span>
      </div>
      <button type="button" onClick={line.inc} aria-label={`افزودن ${product.title}`} className="relative grid size-11 shrink-0 place-items-center rounded-full bg-[#fbe4e0] text-[#3a1f2b]">
        <Plus className="size-5" />
        {line.quantity ? <span className="absolute -top-1 -left-1 grid min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">{formatNumber(line.quantity)}</span> : null}
      </button>
    </div>
  );
}
