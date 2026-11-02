"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Puck, type Data } from "@measured/puck";
import "@measured/puck/puck.css";
import { puckConfig } from "@/components/puck/puck.config";
import { PageDataProvider, type PageData } from "@/components/storefront/page-data";
import { StoreProvider } from "@/components/storefront/store-context";
import { getCatalog } from "@/lib/catalog";
import { displayFontClasses } from "@/lib/fonts";
import { resolveShop, shopTheme, shopThemeVars, type Shop } from "@/lib/shops";
import type { ThemeId } from "@/lib/themes";

const emptyData: Data = {
  content: [],
  root: { props: { title: "صفحه اصلی" } },
};

/** متغیرهای رنگ برند را داخل iframe پیش‌نمایش Puck هم می‌گذارد تا بلاک‌ها همان رنگ ویتترین را بگیرند */
function BrandedIframe({
  shop,
  document: doc,
  children,
}: {
  shop: Shop | undefined;
  document?: Document;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!doc || !shop) return;
    const root = doc.documentElement;
    for (const [name, value] of Object.entries(shopThemeVars(shop))) root.style.setProperty(name, value);
    // متغیرهای فونت تیتر تم‌ها روی html ویتترین تعریف می‌شوند؛ iframe باید همان کلاس‌ها را داشته باشد
    root.classList.add(...displayFontClasses.split(" "));
    root.setAttribute("dir", "rtl");
    root.classList.toggle("theme-dark", Boolean(shopTheme(shop).dark));
    doc.body.style.setProperty("background", "var(--page)");
    doc.body.style.setProperty("color", "var(--ink)");
  }, [doc, shop]);
  return <>{children}</>;
}

/** آدرس ویتترینِ صفحه در حال ویرایش؛ صفحه‌های قالبی به یک نمونه واقعی می‌روند */
function storefrontHref(shopSlug: string, pageId: string, pageData: PageData | null): string {
  const base = `/store/${shopSlug}`;
  if (pageId === "home") return base;
  if (pageId === "product") return `${base}/product/${pageData?.kind === "product" ? pageData.product.id : ""}`;
  if (pageId === "category") return `${base}/category/all`;
  return `${base}/${pageId}`;
}

type SaveState = "idle" | "saving" | "saved" | "error";

const saveStateLabels: Record<SaveState, string> = {
  idle: "",
  saving: "در حال انتشار…",
  saved: "منتشر شد ✓",
  error: "انتشار ناموفق بود!",
};

export default function BuilderPage() {
  const params = useParams<{ shopId: string; pageId: string }>();
  const { shopId, pageId } = params;
  const baseShop = resolveShop(shopId);
  // تمی که ادمین انتخاب کرده؛ تا رسیدن پاسخ، تم پیش‌فرض فروشگاه
  const [savedTheme, setSavedTheme] = useState<ThemeId | null>(null);
  const shop = useMemo(() => (baseShop && savedTheme ? { ...baseShop, themeId: savedTheme } : baseShop), [baseShop, savedTheme]);

  // کلیدِ داده بارگذاری‌شده را نگه می‌داریم تا وضعیت «در حال بارگذاری»
  // از روی خود state مشتق شود و نیازی به setState همگام در effect نباشد
  const [loaded, setLoaded] = useState<{ key: string; data: Data } | null>(null);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  // صفحه‌های قالبی (محصول، دسته) برای پیش‌نمایش به داده نمونه نیاز دارند
  const [previewProduct, setPreviewProduct] = useState<number | null>(null);
  const [preview, setPreview] = useState<{ key: string; data: PageData | null } | null>(null);
  const previewKey = `${pageId}/${previewProduct ?? ""}`;
  const shopKey = shop?.slug ?? shopId;

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/theme/${shopId}`)
      .then(async (res) => (res.ok ? ((await res.json()) as { themeId: ThemeId }) : null))
      .catch(() => null)
      .then((res) => {
        if (!cancelled && res) setSavedTheme(res.themeId);
      });
    return () => {
      cancelled = true;
    };
  }, [shopId]);

  useEffect(() => {
    let cancelled = false;
    const query = `?shop=${shopKey}${previewProduct ? `&product=${previewProduct}` : ""}`;
    fetch(`/api/preview/${pageId}${query}`)
      .then(async (res) => (res.ok ? ((await res.json()) as PageData | null) : null))
      .catch(() => null)
      .then((data) => {
        if (!cancelled) setPreview({ key: previewKey, data });
      });
    return () => {
      cancelled = true;
    };
  }, [pageId, previewProduct, previewKey, shopKey]);

  const pageData = preview?.key === previewKey ? preview.data : null;

  useEffect(() => {
    const key = `${shopId}/${pageId}`;
    let cancelled = false;
    fetch(`/api/pages/${shopId}/${pageId}`)
      .then(async (res) => (res.ok ? ((await res.json()) as Data) : emptyData))
      .then((data) => {
        if (!cancelled) setLoaded({ key, data });
      })
      .catch(() => {
        // سرویس صفحه در دسترس نیست؛ با صفحه خالی ادامه بده تا ادیتور بلاک نشود
        if (!cancelled) setLoaded({ key, data: emptyData });
      });
    return () => {
      cancelled = true;
    };
  }, [shopId, pageId]);

  const key = `${shopId}/${pageId}`;
  const initialData = loaded && loaded.key === key ? loaded.data : emptyData;
  const isLoading = !loaded || loaded.key !== key;

  const handlePublish = useCallback(
    async (data: Data) => {
      setSaveState("saving");
      try {
        const res = await fetch(`/api/pages/${shopId}/${pageId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(await res.text());
        setSaveState("saved");
      } catch {
        setSaveState("error");
      }
    },
    [shopId, pageId]
  );

  if (isLoading) {
    return (
      <div className="p-10 text-center" dir="rtl">
        در حال بارگذاری موتور صفحه‌ساز…
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full" dir="ltr">
      <StoreProvider shopSlug={shop?.slug ?? shopId} shopTitle={shop?.title ?? "فروشگاه"} snappPay={shop?.snappPay} themeId={shop?.themeId}>
        <PageDataProvider value={pageData}>
        <Puck
          config={puckConfig}
          data={initialData}
          onPublish={handlePublish}
          overrides={{
            iframe: ({ children, document }) => (
              <BrandedIframe shop={shop} document={document}>
                {children}
              </BrandedIframe>
            ),
          }}
        />
        </PageDataProvider>
      </StoreProvider>
      <div
        dir="rtl"
        className="fixed bottom-4 left-4 z-[99999] flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-sm shadow-lg backdrop-blur"
      >
        {saveState !== "idle" && (
          <span
            className={
              saveState === "error"
                ? "font-medium text-red-600"
                : saveState === "saved"
                  ? "font-medium text-emerald-600"
                  : "text-slate-500"
            }
          >
            {saveStateLabels[saveState]}
          </span>
        )}
        {pageId === "product" && (
          <label className="flex items-center gap-2 text-slate-600">
            پیش‌نمایش با
            <select
              value={pageData?.kind === "product" ? pageData.product.id : ""}
              onChange={(e) => setPreviewProduct(Number(e.target.value))}
              className="max-w-56 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
            >
              {getCatalog(shop?.slug ?? shopId).products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </label>
        )}
        {shop && (
          <Link
            href={storefrontHref(shop.slug, pageId, pageData)}
            target="_blank"
            className="font-medium text-indigo-600 hover:underline"
          >
            مشاهده در ویتترین ↗
          </Link>
        )}
      </div>
    </div>
  );
}
