"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Copy, Trash2 } from "lucide-react";
import { useParams } from "next/navigation";
import { Puck, usePuck, type Data } from "@measured/puck";
import "@measured/puck/puck.css";
import { getPuckConfigForTheme } from "@/components/puck/puck.config";
import { PageDataProvider, type PageData } from "@/components/storefront/page-data";
import { StoreProvider } from "@/components/storefront/store-context";
import { getCatalog } from "@/lib/catalog";
import { displayFontClasses } from "@/lib/fonts";
import { resolveShop, shopTheme, shopThemeVars, type Shop, type ShopTheme } from "@/lib/shops";
import { themes, type ThemeId } from "@/lib/themes";
import { ThemeColorFields } from "../../theme/activate-theme";

/**
 * زون‌های ساختاری سربرگ و پابرگ باید حتی وقتی خالی‌اند در پنل Outline دیده شوند،
 * ولی Puck زونِ خالیِ بیرون از یک بلاک را ایندکس نمی‌کند؛ پس کلیدشان را در داده تضمین می‌کنیم.
 * اگر صفحه از قبل این زون‌ها را داشته باشد، مقدار خودش حفظ می‌شود.
 */
const withRootZones = (data: Data): Data => ({
  ...data,
  zones: { "root:header": [], "root:footer": [], ...(data.zones ?? {}) },
});

const emptyData: Data = withRootZones({
  content: [],
  root: { props: { title: "صفحه اصلی" } },
});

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
    root.classList.add(...displayFontClasses.split(" "));
    root.setAttribute("dir", "rtl");
    root.classList.toggle("theme-dark", Boolean(shopTheme(shop).dark));
    doc.body.style.setProperty("background", "var(--page)");
    doc.body.style.setProperty("color", "var(--ink)");
  }, [doc, shop]);
  return <>{children}</>;
}

/** نوار سیاه شناور روی بوم را حذف می‌کند؛ دکمه‌های حذف/تکثیر نباید روی محتوا بیفتند. */
const noActionBar = () => <></>;

/**
 * دور بلاک انتخاب‌شده فقط یک خط نازک می‌کشد: بدون نوار ابزار و بدون پوشش محتوا.
 * بک‌گراند هاورِ پیش‌فرض Puck (که روی محتوا می‌افتاد) هم عمداً رندر نمی‌شود.
 */
function ThinComponentOverlay({ hover, isSelected }: { hover: boolean; isSelected: boolean }) {
  if (!isSelected && !hover) return <></>;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        pointerEvents: "none",
        outline: isSelected ? "1px solid #6366f1" : "1px dashed rgba(99, 102, 241, 0.45)",
        outlineOffset: "-1px",
      }}
    />
  );
}

/**
 * هدر دست‌ساز بالای پنل تنظیمات: نام بلاک انتخاب‌شده و دکمه‌های تکثیر/حذف.
 * وقتی ریشه (صفحه) انتخاب است selectedItem تهی است، پس هدری نشان داده نمی‌شود و
 * فقط فیلدهای صفحه با همان فضای خالی انتها نمایش داده می‌شوند.
 */
function FieldsWithActions({ children }: { children: ReactNode }) {
  const { selectedItem, getSelectorForId, config, dispatch } = usePuck();
  const selector = selectedItem ? getSelectorForId(selectedItem.props.id) : undefined;

  /**
   * نوار شناور پایین صفحه (fixed، ۴۲px ارتفاع + ۱۶px فاصله از لبه) روی انتهای پنل تنظیمات
   * می‌افتد و آخرین فیلدها را غیرقابل‌کلیک می‌کند؛ پنل هم ۵۶px پایین‌تر از ویوپورت تمام می‌شود.
   * این فضای خالی انتهای فیلدها تضمین می‌کند آخرین فیلد همیشه بالای نوار بماند.
   */
  const body = <div className="pb-36">{children}</div>;

  // ریشه (صفحه) انتخاب است: تنظیمات کلی صفحه، بدون دکمهٔ تکثیر/حذف
  if (!selectedItem || !selector) {
    return (
      <div className="pb-36">
        <div dir="rtl" className="mb-3 border-b border-slate-200 pt-3 pb-2">
          <span className="block text-sm font-bold text-slate-700">تنظیمات کلی صفحه</span>
          <span className="mt-1 block text-xs leading-5 text-slate-500">
            این تنظیمات روی همهٔ بخش‌های همین صفحه اعمال می‌شود.
          </span>
        </div>
        {children}
      </div>
    );
  }

  const label = config.components[selectedItem.type]?.label ?? selectedItem.type;

  return (
    <>
      <div
        dir="rtl"
        className="mb-3 flex flex-col items-stretch gap-1.5 border-b border-slate-200 pt-3 pb-2 sm:flex-row sm:items-center sm:justify-between sm:gap-2"
      >
        <span className="min-w-0 truncate text-sm font-bold text-slate-700">{label}</span>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() =>
              dispatch({ type: "duplicate", sourceIndex: selector.index, sourceZone: selector.zone })
            }
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium whitespace-nowrap text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Copy className="size-4" aria-hidden />
            <span>تکثیر</span>
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: "remove", index: selector.index, zone: selector.zone })}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium whitespace-nowrap text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="size-4" aria-hidden />
            <span>حذف</span>
          </button>
        </div>
      </div>
      {body}
    </>
  );
}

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

  const [savedTheme, setSavedTheme] = useState<{ themeId: ThemeId; customColors?: Partial<ShopTheme> } | null>(null);
  const shop = useMemo(
    () =>
      baseShop && savedTheme
        ? { ...baseShop, themeId: savedTheme.themeId, theme: savedTheme.customColors ?? baseShop.theme }
        : baseShop,
    [baseShop, savedTheme]
  );

  // کانفیگ Puck متناسب با تمِ فعال فیلتر می‌شود تا بلوک‌های اختصاصی همان تم در صدر باشند
  const activeConfig = useMemo(() => getPuckConfigForTheme(shop?.themeId ?? "market"), [shop?.themeId]);

  // پنل رنگ‌ها: فقط brand/brandInk را عوض می‌کند؛ تم فعال و چیدمان صفحه دست نمی‌خورند
  const [colorsOpen, setColorsOpen] = useState(false);
  const activeThemeId = shop?.themeId ?? "market";
  const activeThemeDef = themes[activeThemeId];

  /** رنگ تازه‌ی ذخیره‌شده را به state تمِ صفحه می‌دهیم تا iframe پیش‌نمایش همان‌جا به‌روز شود. */
  const handleColorsSaved = useCallback(
    (colors: { brand: string; brandInk: string } | null) => {
      setSavedTheme((prev) => ({
        themeId: prev?.themeId ?? activeThemeId,
        customColors: colors ?? undefined,
      }));
    },
    [activeThemeId]
  );

  /**
   * overrides را memo می‌کنیم تا باز و بسته کردن پنل رنگ‌ها هویت کامپوننت iframe را
   * عوض نکند و بوم بیلدر بی‌دلیل از نو ساخته (reload) نشود.
   */
  const overrides = useMemo(
    () => ({
      iframe: ({ children, document }: { children: ReactNode; document?: Document }) => (
        <BrandedIframe shop={shop} document={document}>
          {children}
        </BrandedIframe>
      ),
      actionBar: noActionBar,
      componentOverlay: ThinComponentOverlay,
      fields: FieldsWithActions,
    }),
    [shop]
  );

  const [loaded, setLoaded] = useState<{ key: string; data: Data } | null>(null);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [previewProduct, setPreviewProduct] = useState<number | null>(null);
  const [preview, setPreview] = useState<{ key: string; data: PageData | null } | null>(null);
  const previewKey = `${pageId}/${previewProduct ?? ""}`;
  const shopKey = shop?.slug ?? shopId;

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/theme/${shopId}`)
      .then(async (res) => (res.ok ? ((await res.json()) as { themeId: ThemeId; customColors?: Partial<ShopTheme> }) : null))
      .catch(() => null)
      .then((res) => {
        if (!cancelled && res) setSavedTheme(res);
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
        if (!cancelled) setLoaded({ key, data: withRootZones(data) });
      })
      .catch(() => {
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

  const currentThemeName = themes[shop?.themeId ?? "market"]?.name ?? "مارکت";

  return (
    <div className="relative h-screen w-full" dir="rtl">
      <StoreProvider shopSlug={shop?.slug ?? shopId} shopTitle={shop?.title ?? "فروشگاه"} snappPay={shop?.snappPay} themeId={shop?.themeId}>
        <PageDataProvider value={pageData}>
          <Puck
            config={activeConfig}
            data={initialData}
            onPublish={handlePublish}
            overrides={overrides}
          />
        </PageDataProvider>
      </StoreProvider>

      {colorsOpen && shop && (
        <div className="fixed bottom-20 left-4 z-[99998] w-[min(92vw,26rem)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <span className="text-sm font-bold text-slate-700">رنگ‌های فروشگاه</span>
            <button
              type="button"
              onClick={() => setColorsOpen(false)}
              className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-600 transition hover:bg-slate-100"
            >
              بستن
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <ThemeColorFields
              key={`${activeThemeId}-${savedTheme?.customColors?.brand ?? ""}-${savedTheme?.customColors?.brandInk ?? ""}`}
              shopId={shopId}
              activeThemeId={activeThemeId}
              defaultBrand={activeThemeDef.brand}
              defaultBrandInk={activeThemeDef.brandInk}
              customBrand={savedTheme?.customColors?.brand}
              customBrandInk={savedTheme?.customColors?.brandInk}
              onSaved={handleColorsSaved}
            />
          </div>
        </div>
      )}

      <div
        dir="rtl"
        className="fixed bottom-4 left-4 z-[99999] flex items-center gap-3 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-sm shadow-lg backdrop-blur"
      >
        <Link
          href={`/admin/${shopId}/theme`}
          className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
        >
          <span
            className="size-2.5 rounded-full"
            style={{ background: shop?.theme?.brand ?? themes[shop?.themeId ?? "market"].brand }}
          />
          تم: {currentThemeName}
        </Link>

        <button
          type="button"
          onClick={() => setColorsOpen((open) => !open)}
          aria-expanded={colorsOpen}
          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
        >
          رنگ‌ها
        </button>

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