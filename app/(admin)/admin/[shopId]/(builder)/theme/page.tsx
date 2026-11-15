/* eslint-disable @next/next/no-img-element -- تصاویر نمونه تم‌ها از public/demo می‌آیند */
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/catalog";
import { findShop } from "@/lib/shop-lookup";
import { resolveShop, shops } from "@/lib/shops";
import { getShopThemeConfig } from "@/lib/theme-store";
import { themeList, themes } from "@/lib/themes";
import { ActivateTheme, ThemeColorCustomizer } from "./activate-theme";

function demoShopFor(themeId: string) {
  return shops.find((s) => s.demo && s.themeId === themeId && s.slug !== "demo") ?? resolveShop("mosalas");
}

export default async function AdminThemePage({ params }: PageProps<"/admin/[shopId]/theme">) {
  const { shopId } = await params;
  const shop = await findShop(shopId);
  if (!shop) notFound();
  const config = await getShopThemeConfig(shopId);
  const active = config?.themeId ?? shop.themeId;
  const activeThemeDef = themes[active];

  return (
    <div dir="rtl" className="mx-auto max-w-6xl p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">تم و هویت بصری فروشگاه</h1>
          <p className="mt-1 text-sm text-slate-500">
            هر تم ساختار اختصاصی خودش را برای هدر، کارت محصول، صفحه دسته، صفحه محصول و سبد خرید دارد و بلوک‌های مخصوص به خود را به صفحه‌ساز اضافه می‌کند.
          </p>
        </div>
        <Link
          href={`/admin/${shopId}/builder/home`}
          className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          ورود به صفحه‌ساز تم فعال ←
        </Link>
      </div>

      <ThemeColorCustomizer
        key={`${active}-${config?.customColors?.brand ?? ""}-${config?.customColors?.brandInk ?? ""}`}
        shopId={shopId}
        activeThemeId={active}
        defaultBrand={activeThemeDef.brand}
        defaultBrandInk={activeThemeDef.brandInk}
        customBrand={config?.customColors?.brand}
        customBrandInk={config?.customColors?.brandInk}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {themeList.map((theme) => {
          const demo = demoShopFor(theme.id);
          const covers = demo ? getCatalog(demo.slug).categories.slice(0, 3).map((c) => getCatalog(demo.slug).categoryCover(c)) : [];
          const isActive = theme.id === active;
          return (
            <article
              key={theme.id}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm ${isActive ? "border-indigo-500 ring-2 ring-indigo-500" : "border-slate-200"}`}
            >
              <div className="grid h-36 grid-cols-3 gap-0.5" style={{ background: theme.page }}>
                {covers.map((src, i) => (
                  <img key={i} src={src} alt="" className="size-full object-cover" />
                ))}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-bold text-slate-800">{theme.name}</h2>
                    <span className="text-xs text-slate-500">{theme.storeType}</span>
                  </div>
                  <div className="flex -space-x-1.5 space-x-reverse" aria-label="رنگ‌های تم">
                    {[theme.brand, theme.brandInk, theme.page].map((c) => (
                      <span key={c} className="size-6 rounded-full ring-2 ring-white" style={{ background: c }} title={c} />
                    ))}
                  </div>
                </div>
                <p className="flex-1 text-sm leading-6 text-slate-600">{theme.description}</p>
                <div className="flex items-center gap-2">
                  <ActivateTheme shopId={shopId} themeId={theme.id} active={isActive} />
                  {demo ? (
                    <Link href={`/store/${demo.slug}`} target="_blank" className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-600 hover:border-indigo-300">
                      دمو ↗
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}