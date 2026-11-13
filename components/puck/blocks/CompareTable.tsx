/* eslint-disable @next/next/no-img-element -- تصاویر از CDN فروشگاه می‌آیند و داخل iframe ادیتور Puck هم رندر می‌شوند */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GitCompareArrows, Plus, X } from "lucide-react";
import { useComparePage } from "@/components/storefront/page-data";
import { AddToCart } from "@/components/storefront/product-card";
import { Price } from "@/components/storefront/price";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber, type Product } from "@/lib/catalog";
import { COMPARE_LIMIT, useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";
import type { PuckEditProps } from "./product/shared";
import { customBg, fontStyle, textOr, toneBgClass, type SectionFont, type Tone } from "./shared";

/**
 * مشخصات نمونهٔ ادیتور: اگر کالا مشخصات فنی واقعی دارد همان‌ها، وگرنه چند ردیف از
 * فیلدهای واقعی خودِ کالا (دسته، قیمت، موجودی) تا جدول در بوم ادیتور پر دیده شود.
 * این دادهٔ نمونه فقط در ادیتور ساخته می‌شود و روی فروشگاه هیچ اثری ندارد.
 */
const sampleSpecsFor = (product: Product, categoryTitle: string): [string, string][] => {
  if (product.specs?.length) return product.specs;
  const rows: [string, string][] = [];
  if (product.brand) rows.push(["برند", product.brand]);
  rows.push(["دسته‌بندی", categoryTitle]);
  rows.push(["قیمت", `${formatNumber(product.price)} تومان`]);
  rows.push(["موجودی", product.stock > 0 ? `${formatNumber(product.stock)} عدد` : "ناموجود"]);
  return rows;
};

export interface CompareTableProps {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** عنوان بخش؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  showHeading?: boolean;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

/**
 * مقایسه مشخصات فنی کالاها کنار هم؛ کالاها از دکمه «افزودن به مقایسه» صفحه محصول می‌آیند.
 *
 * فهرست مقایسه هم در حافظهٔ مرورگر/آدرس است و داخل بوم ادیتور خالی می‌ماند؛ پس در
 * ادیتور و فقط وقتی فهرست واقعی خالی است، سه کالای اول کاتالوگ با مشخصات خودشان
 * به‌عنوان نمونه نشان داده می‌شوند. در فروشگاه (`!puck?.isEditing`) رفتار قبلی
 * دست‌نخورده است.
 */
export const CompareTable = ({
  showHeading = true,
  heading,
  background = "none",
  puck,
  font,
  weight,
}: CompareTableProps & PuckEditProps) => {
  const HEADING = textOr(heading, "مقایسه کالاها");

  const page = useComparePage();
  const router = useRouter();
  const { shopSlug, basePath, catalog } = useStore();
  const compare = useProductList(shopSlug, "compare");
  const [onlyDiff, setOnlyDiff] = useState(false);
  const realItems = page?.items ?? [];
  /** نمونهٔ ادیتور: سه کالای اول کاتالوگ با مشخصات فنی خودشان */
  const isSample = Boolean(puck?.isEditing) && !realItems.length;
  const sampleItems = isSample
    ? catalog.products.slice(0, 3).map((product) => {
        const category = catalog.categories.find((c) => product.categories.includes(c.slug));
        return { product, specs: sampleSpecsFor(product, category?.title ?? "—") };
      })
    : [];
  const items = realItems.length ? realItems : sampleItems;

  // اگر آدرس بدون ids باز شد ولی مشتری کالایی برای مقایسه دارد، همان‌ها را نشان بده
  const idsKey = compare.ids.join(",");
  useEffect(() => {
    if (page && !page.items.length && idsKey) router.replace(`${basePath}/compare?ids=${idsKey}`);
  }, [page, idsKey, basePath, router]);

  const remove = (id: number) => {
    if (isSample) return;
    compare.remove(id);
    const next = items.map((i) => i.product.id).filter((x) => x !== id);
    router.replace(`${basePath}/compare${next.length ? `?ids=${next.join(",")}` : ""}`);
  };

  // ردیف‌ها: اجتماع عنوان مشخصات همه کالاها به ترتیب اولین ظهور
  const keys = [...new Set(items.flatMap((i) => i.specs.map(([k]) => k)))];
  const valueOf = (index: number, key: string) => items[index].specs.find(([k]) => k === key)?.[1] ?? "—";
  const rows = keys
    .map((key) => ({ key, values: items.map((_, i) => valueOf(i, key)) }))
    .filter((row) => !onlyDiff || new Set(row.values).size > 1);

  return (
    <section
      dir="rtl"
      className={cn("my-4 rounded-3xl bg-white p-4 md:p-6", toneBgClass(background))}
      style={{ ...customBg(background), ...fontStyle(font, weight) }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        {showHeading ? (
          <h1 className="flex items-center gap-2 text-lg font-black text-zinc-900">
            <GitCompareArrows className="size-5 text-brand" /> {HEADING}
          </h1>
        ) : null}
        {items.length > 1 ? (
          <label className="flex items-center gap-2 text-sm text-zinc-600">
            <input type="checkbox" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} className="size-4 accent-[var(--brand)]" />
            فقط تفاوت‌ها
          </label>
        ) : null}
      </div>

      {items.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] table-fixed border-collapse text-sm">
            <thead>
              <tr>
                <th className="w-36 bg-white" />
                {items.map(({ product }) => (
                  <th key={product.id} className="border-s border-zinc-100 p-3 align-top font-normal">
                    <div className="relative flex flex-col items-center gap-2 text-center">
                      {isSample ? null : (
                        <button
                          type="button"
                          onClick={() => remove(product.id)}
                          aria-label="حذف از مقایسه"
                          className="absolute top-0 left-0 rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-brand"
                        >
                          <X className="size-4" />
                        </button>
                      )}
                      <img src={product.image} alt="" className="size-28 object-contain mix-blend-multiply" />
                      <Link href={`${basePath}/product/${product.id}`} className="line-clamp-2 min-h-11 text-[13px] leading-[22px] text-zinc-700 hover:text-brand">
                        {product.title}
                      </Link>
                      <Price product={product} />
                      <AddToCart product={product} />
                    </div>
                  </th>
                ))}
                {items.length < COMPARE_LIMIT && !isSample ? (
                  <th className="border-s border-zinc-100 p-3 align-middle">
                    <Link
                      href={`${basePath}/category/${items[0].product.categories[0] ?? "all"}`}
                      className="mx-auto flex size-28 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-zinc-200 text-xs font-normal text-zinc-600 hover:border-brand hover:text-brand"
                    >
                      <Plus className="size-6" /> افزودن کالا
                    </Link>
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={row.key} className={cn(r % 2 === 0 && "bg-zinc-50/70")}>
                  <th scope="row" className="p-3 text-start text-xs font-normal text-zinc-600">{row.key}</th>
                  {row.values.map((value, i) => (
                    <td key={i} className="border-s border-zinc-100 p-3 text-center text-[13px] font-medium text-zinc-800">{value}</td>
                  ))}
                  {items.length < COMPARE_LIMIT && !isSample ? <td className="border-s border-zinc-100" /> : null}
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length ? <p className="py-6 text-center text-sm text-zinc-600">مشخصات این کالاها تفاوتی ندارد.</p> : null}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-14 text-center">
          <GitCompareArrows className="size-14 text-zinc-200" />
          <p className="text-sm text-zinc-600">هنوز کالایی برای مقایسه انتخاب نکرده‌اید. در صفحه هر کالا دکمه «افزودن به مقایسه» را بزنید.</p>
          <Link href={`${basePath}/category/all`} className="mt-1 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-on-brand">
            مشاهده کالاها
          </Link>
        </div>
      )}
    </section>
  );
};
