/* eslint-disable @next/next/no-img-element -- لوگوی اسنپ‌پی از CDN فروشگاه می‌آید و داخل iframe ادیتور Puck هم رندر می‌شود */
"use client";

import { useState } from "react";
import Link from "next/link";
import { BadgeCheck, ChevronLeft, CreditCard, Headset, PackageCheck, ShieldCheck, Store, Tag, Truck } from "lucide-react";
import { AddToCart, StockHint } from "@/components/storefront/product-card";
import { DiscountBadge, Price } from "@/components/storefront/price";
import { PageDataProvider, useProductPage } from "@/components/storefront/page-data";
import { RequestDialog } from "@/components/storefront/request-dialog";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { ProductActions } from "./ProductActions";
import { buildGallery, ProductGallery } from "./ProductGallery";
import { useProductPageOrSample } from "./sample";
import { NeedsContext, type PuckEditProps } from "./shared";
import { customBg, fontStyle, textOr, toneBgClass, type SectionFont, type Tone } from "../shared";
import { themeProductMains } from "@/components/themes/product-mains";

export interface ProductMainProps {
  showThumbnails?: boolean;
  showHighlights?: boolean;
  showVideos?: boolean;
  showPriceChart?: boolean;
  showConsult?: boolean;
  showPriceRequest?: boolean;
  /** متن ضمانت زیر باکس خرید */
  guaranteeText?: string;
  /** متن زمان ارسال */
  deliveryText?: string;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

const MAX_HIGHLIGHTS = 6;

/** باکس خرید اقساطی اسنپ‌پی؛ همان طرح و رنگ صفحه محصول سایت فعلی */
function SnappPayOffer({ price, installments, logo }: { price: number; installments: number; logo: string }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg bg-[#0798ed] px-3.5 py-3 text-white shadow-[0_7px_18px_rgb(0_142_249/0.18)]">
      <div className="grid gap-1">
        <strong className="text-[15px] font-extrabold">خرید اقساطی با اسنپ‌پی!</strong>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-white/80">پرداخت ماهانه ({formatNumber(installments)} قسط)</span>
          <strong className="text-[13px] font-bold">{formatNumber(Math.ceil(price / installments))} تومان</strong>
        </div>
      </div>
      <img src={logo} alt="Snapp Pay" className="h-[42px] w-[72px] object-contain" />
    </section>
  );
}

/** برای کالای ناموجود جای «افزودن به سبد» را می‌گیرد */
function PriceRequestButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand font-bold text-on-brand shadow-sm shadow-brand/30 transition hover:brightness-110"
    >
      <Tag className="size-5" /> درخواست قیمت و موجودی
    </button>
  );
}

/** معرفی و خرید محصول در تم مارکت (سبک دیجی‌کالا) */
const MarketProductMain = ({
  showThumbnails = true,
  showHighlights = true,
  // چیدمان‌هایی که پیش از این گزینه‌ها منتشر شده‌اند این props را ندارند؛ پیش‌فرض روشن است
  showVideos = true,
  showPriceChart = true,
  showConsult = true,
  showPriceRequest = true,
  guaranteeText,
  deliveryText,
}: ProductMainProps) => {
  const INSTALLMENTS = 4;
  const GUARANTEE_TEXT = textOr(
    guaranteeText,
    "۷ روز ضمانت بازگشت کالا در صورت انصراف یا ایراد فنی"
  );
  const DELIVERY_TEXT = textOr(deliveryText, "ارسال سریع؛ سفارش امروز، تحویل فردا");

  const page = useProductPage();
  const { basePath, shopTitle, snappPay, catalog } = useStore();
  const { categories } = catalog;
  const [request, setRequest] = useState<"consult" | "price" | null>(null);
  if (!page) return <NeedsContext label="معرفی و خرید محصول" />;

  const { product, details, priceHistory } = page;
  const category = categories.find((c) => product.categories.includes(c.slug));
  const images = details?.images.length ? details.images : [product.image];
  const inStock = product.stock > 0;

  // اگر فروشنده «ویژگی‌های برجسته» ننوشته، چند ردیف اول جدول مشخصات جایش می‌نشیند
  const highlights: { label: string; value?: string }[] = details?.highlights.length
    ? details.highlights.map((label) => ({ label }))
    : (details?.specs ?? []).map(([label, value]) => ({ label, value }));

  return (
    <section dir="rtl" className="my-4">
      <nav aria-label="مسیر" className="mb-3 flex items-center gap-1 text-xs text-zinc-500">
        <Link href={basePath} className="hover:text-brand">خانه</Link>
        {category ? (
          <>
            <ChevronLeft className="size-3.5" />
            <Link href={`${basePath}/category/${category.slug}`} className="hover:text-brand">{category.title}</Link>
          </>
        ) : null}
        <ChevronLeft className="size-3.5" />
        <span className="line-clamp-1 text-zinc-800">{product.title}</span>
      </nav>

      <div className="grid gap-5 rounded-3xl bg-white p-4 md:grid-cols-2 md:p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_minmax(0,4fr)]">
        <ProductGallery
          items={buildGallery(images, showVideos ? details?.videos ?? [] : [])}
          title={product.title}
          showThumbnails={showThumbnails}
          badge={<DiscountBadge product={product} className="h-6 px-2.5 text-xs" />}
          toolbar={<ProductActions product={product} priceHistory={priceHistory} showPriceChart={showPriceChart} />}
        />

        <div className="flex min-w-0 flex-col gap-4 py-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {category ? (
              <Link href={`${basePath}/category/${category.slug}`} className="font-medium text-brand">
                {category.title}
              </Link>
            ) : null}
            {details?.code ? <span className="text-zinc-400">کد کالا: {details.code}</span> : null}
          </div>
          <h1 className="text-lg leading-9 font-black text-zinc-900 md:text-xl">{product.title}</h1>
          {details?.titleEn && details.titleEn !== product.title ? (
            <p dir="ltr" className="-mt-3 text-end text-xs text-zinc-400">{details.titleEn}</p>
          ) : null}

          {showHighlights && highlights.length ? (
            <div className="border-t border-zinc-100 pt-4">
              <h2 className="mb-3 text-sm font-bold text-zinc-800">ویژگی‌ها</h2>
              <ul className="grid gap-2">
                {highlights.slice(0, MAX_HIGHLIGHTS).map((item, i) => (
                  <li key={i} className="flex gap-2 rounded-xl bg-zinc-50 px-3 py-2 text-[13px] leading-6">
                    {item.value ? (
                      <>
                        <span className="shrink-0 text-zinc-500">{item.label}:</span>
                        <span className="font-medium text-zinc-800">{item.value}</span>
                      </>
                    ) : (
                      <span className="text-zinc-700">{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
              {details?.specs.length ? (
                <a href="#specs" className="mt-3 inline-flex items-center gap-0.5 text-xs font-bold text-brand">
                  مشاهده همه مشخصات <ChevronLeft className="size-4" />
                </a>
              ) : null}
            </div>
          ) : null}

          <p className="mt-auto flex items-center gap-2 rounded-xl border border-zinc-100 p-3 text-xs text-zinc-500">
            <ShieldCheck className="size-5 shrink-0 text-zinc-400" />
            {GUARANTEE_TEXT}
          </p>
        </div>

        <aside className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 md:col-span-2 lg:col-span-1 lg:self-start">
          <div className="flex items-center gap-3 border-b border-zinc-200 pb-4">
            <span className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand-text">
              <Store className="size-5" />
            </span>
            <div className="flex flex-col">
              <span className="text-xs text-zinc-500">فروشنده</span>
              <span className="text-sm font-bold text-zinc-800">{shopTitle}</span>
            </div>
          </div>
          <ul className="space-y-3 text-[13px] text-zinc-600">
            <li className="flex items-center gap-2">
              <BadgeCheck className="size-5 text-emerald-600" /> ضمانت اصالت و سلامت فیزیکی کالا
            </li>
            <li className="flex items-center gap-2">
              <PackageCheck className="size-5 text-sky-600" />
              {inStock ? `موجود در انبار ${shopTitle}` : "در حال حاضر موجود نیست"}
            </li>
            <li className="flex items-center gap-2">
              <Truck className="size-5 text-amber-600" /> {DELIVERY_TEXT}
            </li>
          </ul>
          <div className="flex items-center justify-between border-t border-zinc-200 pt-4">
            <span className="text-sm text-zinc-500">قیمت</span>
            <Price product={product} size="lg" />
          </div>
          <StockHint product={product} />
          <div className="hidden md:block">
            {inStock || !showPriceRequest ? (
              <AddToCart product={product} variant="full" />
            ) : (
              <PriceRequestButton onClick={() => setRequest("price")} />
            )}
          </div>
          {showConsult || (showPriceRequest && inStock) ? (
            <div className="grid grid-cols-2 gap-2">
              {showConsult ? (
                <button
                  type="button"
                  onClick={() => setRequest("consult")}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white text-xs font-bold text-zinc-700 transition hover:border-brand hover:text-brand"
                >
                  <Headset className="size-4" /> مشاوره فوری
                </button>
              ) : null}
              {showPriceRequest && inStock ? (
                <button
                  type="button"
                  onClick={() => setRequest("price")}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white text-xs font-bold text-zinc-700 transition hover:border-brand hover:text-brand"
                >
                  <Tag className="size-4" /> درخواست قیمت
                </button>
              ) : null}
            </div>
          ) : null}
          {inStock && INSTALLMENTS > 1 && snappPay ? (
            <SnappPayOffer price={product.price} installments={INSTALLMENTS} logo={snappPay.productLogo} />
          ) : inStock && INSTALLMENTS > 1 ? (
            <div className="flex items-center gap-2 rounded-xl bg-white p-3 text-xs text-zinc-600 ring-1 ring-zinc-100">
              <CreditCard className="size-5 shrink-0 text-brand" />
              <span>
                یا {formatNumber(INSTALLMENTS)} قسط{" "}
                <b className="text-zinc-900">{formatNumber(Math.ceil(product.price / INSTALLMENTS))}</b> تومانی با
                اسنپ‌پی
              </span>
            </div>
          ) : null}
        </aside>
      </div>

      {/* نوار خرید چسبان موبایل، بالای ناوبری پایین صفحه */}
      <div className="fixed inset-x-0 bottom-16 z-30 flex items-center justify-between gap-3 border-t border-zinc-200 bg-white px-4 py-3 shadow-[0_-4px_16px_-8px_rgb(0_0_0/0.15)] md:hidden">
        <div className="w-44">
          {inStock || !showPriceRequest ? (
            <AddToCart product={product} variant="full" />
          ) : (
            <PriceRequestButton onClick={() => setRequest("price")} />
          )}
        </div>
        <Price product={product} />
      </div>

      {request ? (
        <RequestDialog type={request} product={product} open onClose={() => setRequest(null)} />
      ) : null}
    </section>
  );
};

/** بخش اصلی صفحه محصول؛ هر تم چیدمان خودش را دارد */
export const ProductMain = ({ background = "none", font, weight, puck, ...props }: ProductMainProps & PuckEditProps) => {
  const { themeId } = useStore();
  const Variant = themeProductMains[themeId] ?? MarketProductMain;
  /**
   * محصول از آدرس صفحه محصول خوانده می‌شود (رفتار قبلی، دست‌نخورده)؛ فقط داخل بوم
   * ادیتور که آدرس محصولی وجود ندارد یک محصول نمونه جای داده می‌شود تا تنظیمات
   * بلاک در همان‌جا قابل دیدن باشند. چیدمان هر تم هم از همین کانتکست می‌خواند.
   */
  const page = useProductPageOrSample(Boolean(puck?.isEditing));
  // چیدمان هر تم جداست، پس پس‌زمینه و فونت روی یک پوستهٔ مشترک اعمال می‌شوند
  return (
    <PageDataProvider value={page}>
      <div
        className={toneBgClass(background) || undefined}
        style={{ ...customBg(background), ...fontStyle(font, weight) }}
      >
        <Variant {...props} />
      </div>
    </PageDataProvider>
  );
};
