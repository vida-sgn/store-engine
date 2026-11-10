"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Palette, RotateCcw, Sparkles } from "lucide-react";
import { themeList, type ThemeId } from "@/lib/themes";

export function ActivateTheme({
  shopId,
  themeId,
  active,
}: {
  shopId: string;
  themeId: ThemeId;
  active: boolean;
}) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "saving" | "error">("idle");

  const activate = async (applyTemplates: boolean) => {
    setState("saving");
    try {
      const res = await fetch(`/api/theme/${shopId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ themeId, applyTemplates }),
      });
      if (!res.ok) throw new Error(await res.text());
      setState("idle");
      router.refresh();
    } catch {
      setState("error");
    }
  };

  if (active) {
    return (
      <div className="flex flex-1 items-center gap-1.5">
        <span className="flex-1 rounded-xl bg-indigo-50 px-3 py-2.5 text-center text-xs font-bold text-indigo-700">
          تم فعال ✓
        </span>
        <button
          type="button"
          onClick={() => {
            if (confirm("چیدمان صفحات به حالت پیش‌فرض این تم بازگردد؟")) {
              activate(true);
            }
          }}
          disabled={state === "saving"}
          title="بازنشانی صفحات به چیدمان پیش‌فرض این تم"
          className="flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 disabled:opacity-50"
        >
          <RotateCcw className="size-3.5" />
          چیدمان پیش‌فرض
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-1 gap-1.5">
      <button
        type="button"
        onClick={() => activate(false)}
        disabled={state === "saving"}
        className="flex-1 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-500 disabled:opacity-60"
      >
        {state === "saving" ? "در حال ذخیره…" : state === "error" ? "خطا" : "فعال‌سازی تم"}
      </button>
      <button
        type="button"
        onClick={() => activate(true)}
        disabled={state === "saving"}
        title="فعال‌سازی تم به همراه چیدمان پیش‌فرض صفحات آن"
        className="flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-2.5 text-xs font-medium text-white transition hover:bg-slate-800 disabled:opacity-60"
      >
        <Sparkles className="size-3.5" />
        + قالب آماده
      </button>
    </div>
  );
}

/** رنگ‌هایی که به API می‌روند؛ null یعنی بازگشت به رنگ پیش‌فرض تم. */
export type SavedColors = { brand: string; brandInk: string };

/**
 * پالت‌های رنگ نام‌دار: برخلاف «ست‌های آماده» به تمی گره نخورده‌اند و فقط دو رنگ را
 * در ورودی‌ها می‌گذارند. هر رنگ اصلی با متن سفید کنتراست ≥ ۴٫۵ دارد (سنجیده شده).
 */
export const NAMED_PALETTES = [
  { id: "calm", name: "آرام", brand: "#3b6f7d", brandInk: "#2c5560" },
  { id: "bold", name: "جسور", brand: "#b91c1c", brandInk: "#7f1d1d" },
  { id: "nature", name: "طبیعت", brand: "#3f6212", brandInk: "#365314" },
  { id: "luxury", name: "لوکس", brand: "#4c1d95", brandInk: "#5b21b6" },
  { id: "sea", name: "دریا", brand: "#0e7490", brandInk: "#155e75" },
  { id: "warm", name: "گرم", brand: "#9a3412", brandInk: "#7c2d12" },
  { id: "cheerful", name: "شاد", brand: "#be185d", brandInk: "#9d174d" },
  { id: "dark", name: "تیره", brand: "#1f2937", brandInk: "#111827" },
] as const;

export type ThemeColorFieldsProps = {
  shopId: string;
  activeThemeId: ThemeId;
  defaultBrand: string;
  defaultBrandInk: string;
  customBrand?: string;
  customBrandInk?: string;
  /**
   * اگر بدهید، بعد از ذخیره به‌جای رفرش صفحه صدا زده می‌شود؛ بیلدر با همین
   * کال‌بک پیش‌نمایش iframe را بدون رفرش به‌روز می‌کند.
   */
  onSaved?: (colors: SavedColors | null) => void;
};

/**
 * بخش مشترک انتخاب رنگ: ردیف ست‌های آماده + دو ورودی رنگ + ذخیره/بازنشانی.
 * صفحه تم و صفحه‌ساز هر دو از همین یک کامپوننت استفاده می‌کنند تا منطق تکرار نشود.
 */
export function ThemeColorFields({
  shopId,
  activeThemeId,
  defaultBrand,
  defaultBrandInk,
  customBrand,
  customBrandInk,
  onSaved,
}: ThemeColorFieldsProps) {
  const router = useRouter();
  const [brand, setBrand] = useState(customBrand ?? defaultBrand);
  const [brandInk, setBrandInk] = useState(customBrandInk ?? defaultBrandInk);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const saveColors = async (reset = false) => {
    setSaving(true);
    setFailed(false);
    try {
      const res = await fetch(`/api/theme/${shopId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          themeId: activeThemeId,
          customColors: reset ? null : { brand, brandInk },
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      if (reset) {
        setBrand(defaultBrand);
        setBrandInk(defaultBrandInk);
      }
      // در بیلدر صفحه رفرش نمی‌شود؛ کال‌بک رنگ جدید را به پیش‌نمایش می‌دهد
      if (onSaved) onSaved(reset ? null : { brand, brandInk });
      else router.refresh();
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/*
        ست‌های آماده رنگ: هر ست رنگ‌های brand/brandInk همان تم را در دو ورودی می‌گذارد.
        تم فعال، چیدمان صفحه و ذخیره‌سازی هیچ‌کدام تغییر نمی‌کنند؛ ذخیره با دکمه «ذخیره رنگ‌ها» است.
      */}
      <div className="w-full">
        <p className="mb-2 text-xs font-medium text-slate-500">ست‌های آماده رنگ</p>
        <div className="flex flex-wrap gap-2">
          {themeList.map((theme) => {
            const isMatchingSet =
              theme.brand.toLowerCase() === brand.toLowerCase() &&
              theme.brandInk.toLowerCase() === brandInk.toLowerCase();
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => {
                  setBrand(theme.brand);
                  setBrandInk(theme.brandInk);
                }}
                aria-pressed={isMatchingSet}
                title={`${theme.name} — ${theme.brand} / ${theme.brandInk}`}
                className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition ${
                  isMatchingSet
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-300"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                }`}
              >
                <span className="flex items-center gap-1">
                  <span
                    className="size-4 rounded-full border border-black/10"
                    style={{ background: theme.brand }}
                  />
                  <span
                    className="size-4 rounded-full border border-black/10"
                    style={{ background: theme.brandInk }}
                  />
                </span>
                {theme.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* ردیف دوم: پالت‌های نام‌دار؛ فقط دو رنگ را پر می‌کنند و چیزی را ذخیره نمی‌کنند */}
      <div className="w-full">
        <p className="mb-2 text-xs font-medium text-slate-500">پالت‌های رنگ نام‌دار</p>
        <div className="flex flex-wrap gap-2">
          {NAMED_PALETTES.map((palette) => {
            const isMatchingSet =
              palette.brand.toLowerCase() === brand.toLowerCase() &&
              palette.brandInk.toLowerCase() === brandInk.toLowerCase();
            return (
              <button
                key={palette.id}
                type="button"
                onClick={() => {
                  setBrand(palette.brand);
                  setBrandInk(palette.brandInk);
                }}
                aria-pressed={isMatchingSet}
                title={`${palette.name} — ${palette.brand} / ${palette.brandInk}`}
                className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition ${
                  isMatchingSet
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-300"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                }`}
              >
                <span className="flex items-center gap-1">
                  <span
                    className="size-4 rounded-full border border-black/10"
                    style={{ background: palette.brand }}
                  />
                  <span
                    className="size-4 rounded-full border border-black/10"
                    style={{ background: palette.brandInk }}
                  />
                </span>
                {palette.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
          رنگ اصلی (Brand):
          <input
            type="color"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="size-9 cursor-pointer rounded-lg border border-slate-200 bg-white p-0.5"
          />
          <span dir="ltr" className="font-mono text-[11px] text-slate-500">{brand}</span>
        </label>

        <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
          رنگ مکمل تیره (Ink):
          <input
            type="color"
            value={brandInk}
            onChange={(e) => setBrandInk(e.target.value)}
            className="size-9 cursor-pointer rounded-lg border border-slate-200 bg-white p-0.5"
          />
          <span dir="ltr" className="font-mono text-[11px] text-slate-500">{brandInk}</span>
        </label>

        <button
          type="button"
          onClick={() => saveColors(false)}
          disabled={saving}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          {saving ? "در حال اعمال…" : "ذخیره رنگ‌ها"}
        </button>

        {(customBrand || customBrandInk) && (
          <button
            type="button"
            onClick={() => saveColors(true)}
            disabled={saving}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
          >
            رنگ پیش‌فرض تم
          </button>
        )}

        {failed ? (
          <span className="text-[11px] font-medium text-red-600">ذخیره نشد؛ دوباره تلاش کنید</span>
        ) : null}
      </div>
    </>
  );
}

/** نسخه صفحه تم: همان فیلدهای مشترک، داخل کارت با عنوان. */
export function ThemeColorCustomizer(props: ThemeColorFieldsProps) {
  return (
    <section className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
          <Palette className="size-6" />
        </span>
        <div>
          <h2 className="font-bold text-slate-800">شخصی‌سازی رنگ برند فروشگاه</h2>
          <p className="text-xs text-slate-500">
            رنگ دکمه‌ها، لینک‌ها و نوار بالای تمِ فعال را متناسب با هویت بصری برند خودتان تنظیم کنید.
          </p>
        </div>
      </div>

      <ThemeColorFields {...props} />
    </section>
  );
}