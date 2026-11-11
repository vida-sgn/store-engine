/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { BadgeCheck, GitCompareArrows, Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { ProductExtras } from "@/components/puck/blocks/product/ProductExtras";
import type { ProductMainProps } from "@/components/puck/blocks/product/ProductMain";
import { NeedsContext } from "@/components/puck/blocks/product/shared";
import { useCartLine } from "@/components/storefront/add-to-cart";
import { useProductPage } from "@/components/storefront/page-data";
import { useStore } from "@/components/storefront/store-context";
import { discountPercent, formatNumber } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";

/** صفحه محصول پیکسل: گالری با بندانگشتی، انتخاب پیکربندی و رنگ، کاشی‌های مشخصات و جدول کامل فنی */
export function PixelProductMain({
  showThumbnails = true,
  showHighlights = true,
  showPriceChart = true,
  showConsult = true,
  showPriceRequest = true,
}: ProductMainProps) {
  // TODO(backend): مقادیر واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شود
  const INSTALLMENTS = 4;
  const GUARANTEE_TEXT = "۷ روز ضمانت بازگشت در صورت ایراد فنی";
  const DELIVERY_TEXT = "ارسال اکسپرس همان روز در تهران";

  const page = useProductPage();
  const { shopSlug, basePath, catalog } = useStore();
  const favorites = useProductList(shopSlug, "favorites");
  const compare = useProductList(shopSlug, "compare");
  const [image, setImage] = useState(0);
  const [variant, setVariant] = useState(0);
  const [color, setColor] = useState(0);
  const product = page?.product;
  const line = useCartLine(product ?? { id: -1, title: "", image: "", price: 0, stock: 0, categories: [] });
  if (!page || !product) return <NeedsContext label="معرفی و خرید محصول" />;

  const { details } = page;
  const images = details?.images.length ? details.images : [product.image];
  const category = catalog.categories.find((c) => product.categories.includes(c.slug));
  const variants = product.variants ?? [];
  const price = variants[variant]?.price ?? product.price;
  const off = discountPercent(product);
  const specs = details?.specs ?? [];
  const keySpecs = specs.filter(([k]) => k !== "گارانتی").slice(0, 4);
  const warranty = specs.find(([k]) => k === "گارانتی")?.[1];

  return (
    <section className="my-6 flex flex-col gap-6 text-slate-100">
      <nav aria-label="مسیر" className="flex gap-1.5 text-xs text-slate-400">
        <Link href={basePath} className="hover:text-slate-200">خانه</Link>›
        {category ? <Link href={`${basePath}/category/${category.slug}`} className="hover:text-slate-200">{category.title}</Link> : null}
      </nav>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr_340px]">
        <div className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-3xl bg-surface ring-1 ring-white/10">
            <img src={images[image]} alt={product.title} className="aspect-square w-full object-cover" />
          </div>
          {showThumbnails && images.length > 1 ? (
            <div className="flex gap-2">
              {images.map((src, i) => (
                <button key={src + i} type="button" aria-label={`تصویر ${formatNumber(i + 1)}`} aria-pressed={i === image} onClick={() => setImage(i)} className={cn("overflow-hidden rounded-xl ring-2", i === image ? "ring-brand" : "ring-white/10")}>
                  <img src={src} alt="" className="size-16 object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            {product.brand ? <span className="text-xs font-bold text-brand-ink">{product.brand}</span> : null}
            <h1 className="font-display text-2xl leading-relaxed font-bold md:text-3xl">{product.title}</h1>
            {product.tags?.length ? (
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((t) => (
                  <span key={t} className="rounded-md bg-white/[0.06] px-2 py-1 text-xs text-slate-300">{t}</span>
                ))}
              </div>
            ) : null}
          </div>

          {variants.length ? (
            <fieldset>
              <legend className="mb-2 text-sm text-slate-400">{product.variantLabel ?? "نسخه"}</legend>
              <div className="grid grid-cols-2 gap-2">
                {variants.map((v, i) => (
                  <button
                    key={v.name}
                    type="button"
                    aria-pressed={i === variant}
                    onClick={() => setVariant(i)}
                    className={cn("flex min-h-14 flex-col items-start justify-center rounded-xl px-3 py-2 text-start ring-1", i === variant ? "bg-brand/15 ring-brand" : "bg-surface ring-white/10")}
                  >
                    <span className="text-sm font-bold">{v.name}</span>
                    {v.note ? <span className="text-[11px] text-slate-400">{v.note}</span> : null}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          {product.colors?.length ? (
            <fieldset>
              <legend className="mb-2 text-sm text-slate-400">
                رنگ: <span className="text-slate-100">{product.colors[color]?.name}</span>
              </legend>
              <div className="flex gap-2">
                {product.colors.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    aria-pressed={i === color}
                    onClick={() => setColor(i)}
                    className={cn("size-10 rounded-full ring-2 ring-offset-2 ring-offset-[var(--page)]", i === color ? "ring-brand" : "ring-white/15")}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
            </fieldset>
          ) : null}

          {showHighlights && keySpecs.length ? (
            <div className="grid grid-cols-2 gap-2">
              {keySpecs.map(([k, v], i) => (
                <div key={i} className="flex flex-col gap-0.5 rounded-xl bg-surface p-3 ring-1 ring-white/10">
                  <span className="text-[11px] text-slate-400">{k}</span>
                  <span className="text-sm font-bold">{v}</span>
                </div>
              ))}
            </div>
          ) : null}

          {showHighlights && details?.highlights.length ? (
            <ul className="flex flex-col gap-1.5 text-sm text-slate-300">
              {details.highlights.slice(0, 5).map((h, i) => (
                <li key={i} className="flex gap-2 before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-brand-ink">{h}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <aside className="flex flex-col gap-4 self-start rounded-3xl bg-surface p-5 ring-1 ring-white/10 lg:sticky lg:top-32">
          <ul className="flex flex-col gap-3 border-b border-white/10 pb-4 text-sm">
            <li className="flex items-center gap-2.5">
              <BadgeCheck className="size-5 shrink-0 text-brand-ink" />
              {warranty ? `گارانتی ${warranty}` : "ضمانت اصالت کالا"}
            </li>
            <li className="flex items-center gap-2.5">
              <Truck className="size-5 shrink-0 text-brand-ink" />
              {DELIVERY_TEXT}
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="size-5 shrink-0 text-brand-ink" />
              {GUARANTEE_TEXT}
            </li>
          </ul>
          {product.stock > 0 ? (
            <>
              <div className="flex flex-col items-end gap-1">
                {product.compareAt && !variants[variant]?.price ? (
                  <span className="flex items-center gap-2 text-sm">
                    <s className="text-slate-400">{formatNumber(product.compareAt)}</s>
                    <span className="rounded-md bg-brand-ink px-1.5 text-xs font-black text-[#0b0f17]">٪{formatNumber(off)}</span>
                  </span>
                ) : null}
                <strong className="text-2xl">
                  {formatNumber(price)} <span className="text-sm font-normal text-slate-400">تومان</span>
                </strong>
                {INSTALLMENTS > 1 ? (
                  <span className="text-xs text-slate-400">
                    {formatNumber(INSTALLMENTS)} قسط {formatNumber(Math.ceil(price / INSTALLMENTS))} تومانی
                  </span>
                ) : null}
              </div>
              {line.quantity > 0 ? (
                <div className="flex items-center gap-2">
                  <div className="flex h-12 flex-1 items-center justify-between rounded-xl px-1 ring-1 ring-brand">
                    <button type="button" onClick={line.inc} disabled={line.quantity >= product.stock} aria-label="افزایش" className="grid size-10 place-items-center text-brand disabled:opacity-30">
                      <Plus className="size-5" />
                    </button>
                    <span className="font-bold">{formatNumber(line.quantity)}</span>
                    <button type="button" onClick={line.dec} aria-label="کاهش" className="grid size-10 place-items-center text-brand">
                      <Minus className="size-5" />
                    </button>
                  </div>
                  <Link href={`${basePath}/cart`} className="grid h-12 place-items-center rounded-xl bg-white/[0.08] px-4 text-sm font-bold">سبد خرید</Link>
                </div>
              ) : (
                <button type="button" onClick={line.inc} className="h-12 rounded-xl bg-brand font-bold text-white shadow-lg shadow-brand/30">
                  افزودن به سبد خرید
                </button>
              )}
              {product.stock <= 3 ? <span className="text-center text-xs text-amber-400">فقط {formatNumber(product.stock)} عدد در انبار باقی مانده</span> : null}
            </>
          ) : (
            <span className="grid h-12 place-items-center rounded-xl bg-white/[0.06] text-slate-400">ناموجود</span>
          )}
          <ProductExtras
            product={product}
            priceHistory={page.priceHistory}
            showConsult={showConsult}
            showPriceRequest={showPriceRequest}
            showPriceChart={showPriceChart}
          />
          <div className="flex gap-2">
            <button type="button" onClick={() => compare.toggle(product.id)} aria-pressed={compare.has(product.id)} className={cn("flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-sm ring-1", compare.has(product.id) ? "text-brand-ink ring-brand-ink" : "text-slate-300 ring-white/10")}>
              <GitCompareArrows className="size-4" />
              {compare.has(product.id) ? "در فهرست مقایسه" : "مقایسه"}
            </button>
            <button type="button" onClick={() => favorites.toggle(product.id)} aria-label={favorites.has(product.id) ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"} aria-pressed={favorites.has(product.id)} className="grid size-11 place-items-center rounded-xl text-slate-300 ring-1 ring-white/10">
              <Heart className={cn("size-[18px]", favorites.has(product.id) && "fill-brand text-brand")} />
            </button>
          </div>
        </aside>
      </div>

      {specs.length || details?.summary ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          {details?.summary ? (
            <div className="flex flex-col gap-3 rounded-3xl bg-surface p-6 ring-1 ring-white/10">
              <h2 className="font-display text-xl font-bold">معرفی</h2>
              <p className="text-sm leading-8 text-slate-300">{details.summary}</p>
            </div>
          ) : null}
          {specs.length ? (
            <div className="flex flex-col gap-3 rounded-3xl bg-surface p-6 ring-1 ring-white/10">
              <h2 className="font-display text-xl font-bold">مشخصات فنی</h2>
              <dl className="flex flex-col text-sm">
                {specs.map(([k, v], i) => (
                  <div key={i} className="flex gap-4 border-b border-white/5 py-3 last:border-0">
                    <dt className="w-32 shrink-0 text-slate-400">{k}</dt>
                    <dd className="text-slate-200">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
