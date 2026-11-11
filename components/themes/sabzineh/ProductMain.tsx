/* eslint-disable @next/next/no-img-element -- تصاویر کاتالوگ داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Leaf, RefreshCw } from "lucide-react";
import { ProductExtras } from "@/components/puck/blocks/product/ProductExtras";
import type { ProductMainProps } from "@/components/puck/blocks/product/ProductMain";
import { NeedsContext } from "@/components/puck/blocks/product/shared";
import { useProductPage } from "@/components/storefront/page-data";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Stepper } from "./Stepper";

/** صفحه محصول سبزینه: عکس بزرگ، انتخاب وزن، شمارنده تعداد، تضمین تازگی و جدول ارزش غذایی */
export function SabzinehProductMain({
  showThumbnails = true,
  showHighlights = true,
  showPriceChart = true,
  showConsult = true,
  showPriceRequest = true,
}: ProductMainProps) {
  // TODO(backend): مقادیر واقعی این بخش بعداً از پنل مدیریت و API خوانده می‌شود
  const GUARANTEE_TEXT = "تضمین تازگی؛ اگر راضی نبودید پولتان را برمی‌گردانیم";
  const DELIVERY_TEXT = "زودترین ارسال: امروز ساعت ۱۸ تا ۲۰";

  const page = useProductPage();
  const { basePath, catalog } = useStore();
  const product = page?.product;
  const [variant, setVariant] = useState(() => Math.max(0, (product?.variants ?? []).findIndex((v) => v.price === product?.price)));
  if (!page || !product) return <NeedsContext label="معرفی و خرید محصول" />;

  const { details } = page;
  const images = details?.images.length ? details.images : [product.image];
  const variants = product.variants ?? [];
  const price = variants[variant]?.price ?? product.price;
  const category = catalog.categories.find((c) => product.categories.includes(c.slug));
  const specs = details?.specs ?? [];

  return (
    <section className="my-6 flex flex-col gap-6 text-[#17301f]">
      <nav aria-label="مسیر" className="flex gap-1.5 text-xs text-[#5f7a66]">
        <Link href={basePath}>خانه</Link>›
        {category ? <Link href={`${basePath}/category/${category.slug}`}>{category.title}</Link> : null}
      </nav>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <img src={images[0]} alt={product.title} className="aspect-square w-full rounded-[2rem] bg-white object-cover" />
          {showThumbnails && images.length > 1 ? (
            <div className="grid grid-cols-4 gap-2">
              {images.slice(1, 5).map((src, i) => (
                <img key={src + i} src={src} alt="" className="aspect-square w-full rounded-2xl object-cover" />
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            {product.tags?.length ? (
              <div className="flex gap-1.5">
                {product.tags.map((t) => (
                  <span key={t} className="rounded-full bg-[#e6f2e8] px-3 py-1 text-xs text-brand">{t}</span>
                ))}
              </div>
            ) : null}
            <h1 className="font-display text-5xl leading-tight">{product.title}</h1>
            {product.unit && !variants.length ? <span className="text-sm text-[#5f7a66]">{product.unit}</span> : null}
          </div>

          {variants.length > 1 ? (
            <fieldset>
              <legend className="mb-2 text-sm">{product.variantLabel ?? "وزن"}</legend>
              <div className="grid grid-cols-3 gap-2">
                {variants.map((v, i) => (
                  <button
                    key={v.name}
                    type="button"
                    aria-pressed={i === variant}
                    onClick={() => setVariant(i)}
                    className={cn("flex min-h-14 flex-col items-center justify-center rounded-2xl text-sm ring-1", i === variant ? "bg-[#e6f2e8] font-bold ring-brand" : "bg-white ring-[#e3ebe0]")}
                  >
                    {v.name}
                    {v.price ? <span className="text-[11px] font-normal text-[#5f7a66]">{formatNumber(v.price)} تومان</span> : null}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          <div className="flex flex-col gap-4 rounded-3xl bg-white p-5 ring-1 ring-[#e3ebe0]">
            <div className="flex items-baseline gap-3">
              <strong className="text-3xl">{formatNumber(price)}</strong>
              <span className="text-sm">تومان</span>
              {product.compareAt && !variants[variant]?.price ? <s className="text-sm text-[#8aa290]">{formatNumber(product.compareAt)}</s> : null}
            </div>
            <div className="flex">
              <Stepper product={product} size="lg" />
            </div>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Clock className="size-5 shrink-0 text-brand" />
                {DELIVERY_TEXT}
              </li>
              <li className="flex items-center gap-2">
                <Leaf className="size-5 shrink-0 text-brand" />
                {GUARANTEE_TEXT}
              </li>
              <li className="flex items-center gap-2">
                <RefreshCw className="size-5 shrink-0 text-brand" />
                اگر تمام شد، جایگزین مشابه یا تماس — به انتخاب شما در سبد
              </li>
            </ul>
          </div>

          <ProductExtras
            product={product}
            priceHistory={page.priceHistory}
            showConsult={showConsult}
            showPriceRequest={showPriceRequest}
            showPriceChart={showPriceChart}
          />

          {showHighlights && details?.highlights.length ? (
            <ul className="flex flex-wrap gap-2 text-sm">
              {details.highlights.map((h, i) => (
                <li key={i} className="rounded-full bg-[#e6f2e8] px-3 py-1.5">{h}</li>
              ))}
            </ul>
          ) : null}

          {details?.summary ? <p className="text-sm leading-7 text-[#3d5a44]">{details.summary}</p> : null}
          {specs.length ? (
            <div className="flex flex-col gap-2 rounded-3xl bg-white p-5 ring-1 ring-[#e3ebe0]">
              <h2 className="font-display text-2xl">ارزش غذایی و نگهداری</h2>
              <dl className="flex flex-col text-sm">
                {specs.map(([k, v], i) => (
                  <div key={i} className="flex justify-between gap-4 border-b border-[#eef3ec] py-2.5 last:border-0">
                    <dt className="text-[#5f7a66]">{k}</dt>
                    <dd className="text-start">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
