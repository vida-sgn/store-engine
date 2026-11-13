"use client";

import Link from "next/link";
import { Heart, X } from "lucide-react";
import { ProductCard } from "@/components/storefront/product-card";
import { useStore } from "@/components/storefront/store-context";
import { formatNumber } from "@/lib/catalog";
import { useProductList } from "@/lib/list-store";
import { cn } from "@/lib/utils";
import type { PuckEditProps } from "./product/shared";
import { customBg, fontStyle, textOr, toneBgClass, type SectionFont, type Tone } from "./shared";

export interface FavoritesListProps {
  /** فونت متن بلاک؛ «معمولی» = فونت متن، «تیتر تم» = فونت تیتر */
  font?: SectionFont;
  /** وزن متن؛ «inherit» یعنی همان وزن فعلی (بدون تغییر) */
  weight?: string;
  /** عنوان صفحه؛ پیش‌فرض همان متن امروز است */
  heading?: string;
  /** متن حالت خالی */
  emptyText?: string;
  showHeading?: boolean;
  /** پس‌زمینه: پریست پالت یا کد هگز سفارشی */
  background?: "none" | Tone | string;
  /** رنگ فونت بلاک؛ «پیش‌فرض» یعنی همان رنگ فعلی خودِ بلاک */
  textColor?: string;
}

/**
 * کالاهایی که مشتری با دکمه قلب ذخیره کرده (در مرورگر خودش).
 *
 * فهرست علاقه‌مندی در حافظهٔ مرورگر است و داخل بوم ادیتور همیشه خالی است؛ پس در
 * ادیتور و فقط وقتی فهرست واقعی خالی است، سه کالای اول کاتالوگ نمونه نشان داده
 * می‌شود تا طراح بلاک را پر ببیند. در فروشگاه (`!puck?.isEditing`) رفتار قبلی
 * دست‌نخورده است و فهرست خالی همان حالت خالی قبلی را دارد.
 */
export const FavoritesList = ({
  showHeading = true,
  heading,
  emptyText,
  background = "none",
  puck,
  font,
  weight,
}: FavoritesListProps & PuckEditProps) => {
  const HEADING = textOr(heading, "علاقه‌مندی‌ها");
  const EMPTY_TEXT = textOr(emptyText, "هنوز کالایی را به علاقه‌مندی‌ها اضافه نکرده‌اید.");

  const { shopSlug, basePath, catalog } = useStore();
  const { getProduct } = catalog;
  const favorites = useProductList(shopSlug, "favorites");
  const saved = favorites.ids.flatMap((id) => getProduct(id) ?? []);
  const isSample = Boolean(puck?.isEditing) && !saved.length;
  const products = saved.length ? saved : isSample ? catalog.products.slice(0, 3) : [];
  /** با پس‌زمینهٔ سفارشی، رنگ متن از روشنایی همان رنگ می‌آید (متن سفید/تیرهٔ خوانا) */
  const surface = customBg(background);

  return (
    <section
      dir="rtl"
      className={cn("my-4 rounded-3xl bg-white p-4 md:p-6", toneBgClass(background))}
      style={{ ...surface, ...fontStyle(font, weight) }}
    >
      {showHeading ? (
        <h1 className={cn("mb-4 flex items-center gap-2 text-lg font-black", surface ? "" : "text-zinc-900")}>
          <Heart className="size-5 fill-brand text-brand" />
          {HEADING}
          {products.length ? <span className="text-sm font-normal text-zinc-600">{formatNumber(products.length)} کالا</span> : null}
        </h1>
      ) : null}
      {products.length ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} className="ring-1 ring-zinc-100" />
              {/* در حالت نمونهٔ ادیتور دکمهٔ حذف معنا ندارد؛ در فروشگاه مثل قبل است */}
              {isSample ? null : (
                <button
                  type="button"
                  onClick={() => favorites.remove(product.id)}
                  aria-label="حذف از علاقه‌مندی‌ها"
                  className="absolute top-2 left-2 grid size-8 place-items-center rounded-full bg-white/90 text-zinc-600 shadow hover:text-brand"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-14 text-center">
          <Heart className="size-14 text-zinc-200" />
          <p className="text-sm text-zinc-600">{EMPTY_TEXT}</p>
          <Link href={basePath} className="mt-1 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-on-brand">
            رفتن به فروشگاه
          </Link>
        </div>
      )}
    </section>
  );
};
