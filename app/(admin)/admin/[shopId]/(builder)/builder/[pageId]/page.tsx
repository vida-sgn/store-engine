"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { Copy, Search, Trash2, X } from "lucide-react";
import { useParams } from "next/navigation";
import { Puck, usePuck, type Data } from "@measured/puck";
import "@measured/puck/puck.css";
import { cn } from "@/lib/utils";
import { getPuckConfigForTheme } from "@/components/puck/puck.config";
import { STYLE_PRESETS } from "@/components/puck/blocks/shared";
import { PageDataProvider, type PageData } from "@/components/storefront/page-data";
import { StoreProvider } from "@/components/storefront/store-context";
import { getCatalog } from "@/lib/catalog";
import type { CatalogData } from "@/lib/catalog/remote";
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
 * تب‌های پنل تنظیمات، به سبک المنتور: یک ستون بلند فیلدها به سه گروه کوتاه
 * شکسته می‌شود تا کاربر برای «وزن تیتر» مجبور نباشد از میان بیست فیلد بگذرد.
 *
 * فقط همین دو فهرست تعیین می‌کند هر فیلد در کدام تب بیفتد؛ هر کلید ناشناخته در
 * «ساختار» می‌افتد تا هیچ فیلدی هرگز از پنل ناپدید نشود.
 */
type FieldTab = "layout" | "style" | "source";

const STYLE_FIELDS = new Set([
  "background",
  "bgTone",
  "tone",
  "radius",
  "font",
  "weight",
  /** رنگ فونت (متن)؛ در گروه «تایپوگرافی» می‌نشیند و با «کپی استایل» هم منتقل می‌شود */
  "textColor",
  "size",
  "padding",
  "gap",
  "frame",
  "frameShape",
  "shape",
  "ringTone",
  "outline",
  "grayscale",
  "style",
  "objectFit",
  "interval",
  "iconSize",
  "showControls",
  "autoplay",
  "muted",
  "loop",
]);

/** فیلدهای منبع/محتوای محصول؛ فقط وقتی بلاک یکی از این‌ها را دارد تب سوم ساخته می‌شود */
/**
 * کلیدهای محتوا/متن. هر بلاکی که یکی از این‌ها را دارد تب «محتوا و منبع» می‌گیرد؛
 * بلاک‌های ساختاری (فاصله‌گذار، آیکون، نقشه) عمداً هیچ‌کدام را ندارند.
 */
const SOURCE_FIELDS = new Set([
  "productGroup",
  "source",
  "bannerGroup",
  "cardVariant",
  "manualProducts",
  "items",
  "panels",
  "tiles",
  "limit",
  "heading",
  "title",
  "subtitle",
  "text",
  "body",
  "points",
  "caption",
  "alt",
  "buttonText",
  "ctaText",
  "emptyText",
  "centerText",
  "eyebrow",
  "badge",
  "searchPlaceholder",
  "secondaryText",
  "guaranteeText",
  "deliveryText",
  "descriptionTitle",
  "specsTitle",
  "reviewsTitle",
]);

const tabOfField = (name: string): FieldTab =>
  STYLE_FIELDS.has(name) ? "style" : SOURCE_FIELDS.has(name) ? "source" : "layout";

const TAB_META: { id: FieldTab; label: string }[] = [
  { id: "layout", label: "ساختار" },
  { id: "style", label: "استایل" },
  { id: "source", label: "محتوا و منبع" },
];

/**
 * نوع کنترل داخل یک ردیف فیلد. CSS با `[data-field-control="select"]` ردیف را
 * تک‌خطی می‌کند (لیبل راست، سلکت چپ) و ردیف‌های رادیویی را دست‌نخورده می‌گذارد.
 */
const controlKind = (row: HTMLElement): string => {
  /**
   * کنترل‌های یکپارچهٔ Round L هم `<select>` دارند و هم سواچ/ورودی عدد؛ پس باید
   * پیش از `select` شناسایی شوند، وگرنه ردیف تک‌خطی می‌شد و سواچ رنگ زیر سلکت
   * بیرون از کادر ردیف می‌افتاد.
   */
  if (row.querySelector("[data-color-mode]")) return "color";
  if (row.querySelector("[data-px-mode]")) return "px";
  if (row.querySelector("select")) return "select";
  if (row.querySelector('input[type="number"]')) return "number";
  if (row.querySelector('input[type="radio"]')) return "radio";
  if (row.querySelector('input[type="checkbox"]')) return "checkbox";
  if (row.querySelector("textarea")) return "textarea";
  return "text";
};

/**
 * گروه‌بندی آکاردئونی فیلدها. هر فیلد فقط یک گروه دارد و هر گروه یک سرتیتر
 * تاشو در بالای ردیف‌های خودش می‌گیرد؛ ترتیب گروه‌ها همان ترتیب رسیدن اولین
 * فیلدشان در `fields` است، پس چیدمان هر بلاک دست‌نخورده می‌ماند.
 */
const FIELD_GROUPS: { id: string; label: string }[] = [
  { id: "text", label: "متن و محتوا" },
  { id: "color", label: "رنگ و پس‌زمینه" },
  { id: "type", label: "تایپوگرافی" },
  { id: "shape", label: "کادر، گردی و فاصله" },
  { id: "layout", label: "چیدمان و نمایش" },
  { id: "source", label: "منبع کالا" },
  { id: "other", label: "سایر تنظیمات" },
];

const GROUP_OF_FIELD: Record<string, string> = {
  heading: "text",
  title: "text",
  subtitle: "text",
  text: "text",
  body: "text",
  points: "text",
  caption: "text",
  alt: "text",
  eyebrow: "text",
  badge: "text",
  centerText: "text",
  emptyText: "text",
  buttonText: "text",
  ctaText: "text",
  secondaryText: "text",
  guaranteeText: "text",
  deliveryText: "text",
  descriptionTitle: "text",
  specsTitle: "text",
  reviewsTitle: "text",
  searchPlaceholder: "text",
  background: "color",
  bgTone: "color",
  tone: "color",
  ringTone: "color",
  font: "type",
  weight: "type",
  textColor: "type",
  size: "type",
  radius: "shape",
  padding: "shape",
  gap: "shape",
  frame: "shape",
  frameShape: "shape",
  shape: "shape",
  outline: "shape",
  layout: "layout",
  columns: "layout",
  direction: "layout",
  contentWidth: "layout",
  minHeight: "layout",
  justify: "layout",
  align: "layout",
  objectFit: "layout",
  interval: "layout",
  iconSize: "layout",
  showControls: "layout",
  autoplay: "layout",
  muted: "layout",
  loop: "layout",
  productGroup: "source",
  source: "source",
  bannerGroup: "source",
  manualProducts: "source",
  limit: "source",
  items: "source",
  panels: "source",
  tiles: "source",
};

/**
 * استثناهای هر بلاک: `Heading` و `TextEditor` رنگ متنشان از قبل با فیلد `tone`
 * می‌آمد (نه `textColor`). همان فیلد با عنوان «رنگ فونت (متن)» در گروه
 * «تایپوگرافی» می‌نشیند تا همهٔ بلاک‌های متنی، رنگ فونت را در یک جا داشته باشند.
 */
const GROUP_BY_TYPE: Record<string, Record<string, string>> = {
  Heading: { tone: "type" },
  TextEditor: { tone: "type" },
};

const groupOfField = (name: string, type?: string): string =>
  GROUP_BY_TYPE[type ?? ""]?.[name] ?? GROUP_OF_FIELD[name] ?? "other";

/** فیلدهای ظاهری؛ «کپی استایل» فقط همین‌ها را برمی‌دارد */
const styleKeysOf = (names: string[]) => names.filter((name) => tabOfField(name) === "style");

/** دکمه‌های کوچک هدر پنل (کپی/چسباندن استایل، بازنشانی، خروجی JSON) */
const headerButtonClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-zinc-300 transition hover:border-indigo-500 hover:bg-indigo-500/15 hover:text-indigo-200 disabled:cursor-not-allowed disabled:opacity-40";

/**
 * دکمه‌های ردیف دوم هدر: چهار ستون مساوی در عرض ۳۵۰px پنل.
 * `min-w-0` + `truncate` تضمین می‌کند هیچ‌وقت از کادر بیرون نزنند.
 *
 * Round O: ارتفاع به h-8 و padding به px-2 رسید تا متن‌ها (مثل «کپی سبک») با
 * آیکن جا شوند و به لبهٔ دکمه نچسبند؛ پس‌زمینه هم یک پله روشن‌تر از پنل است
 * تا چهار دکمه مثل هم و خوانا دیده شوند.
 */
const actionButtonClass =
  "inline-flex h-8 min-w-0 items-center justify-center gap-1 overflow-hidden rounded-lg border border-zinc-700/80 bg-zinc-800/80 px-2 text-[11px] leading-4 font-medium whitespace-nowrap text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-700/80 hover:text-zinc-50 disabled:cursor-not-allowed disabled:opacity-40";

/** دکمهٔ اصلی «تکثیر» — همیشه در ردیف اول، کنار عنوان بلاک */
const duplicateButtonClass =
  "inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-indigo-500";

/** دکمهٔ «حذف» — خطرناک، ولی همیشه در دید */
const deleteButtonClass =
  "inline-flex shrink-0 items-center gap-1 rounded-lg bg-rose-500/15 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-rose-300 ring-1 ring-rose-500/40 transition hover:bg-rose-600 hover:text-white";

/**
 * هدر دست‌ساز بالای پنل تنظیمات + نوار تب + ابزارهای سبک المنتور.
 *
 * همهٔ کارهای سنگین (جستجو، آکاردئون، بازنشانی هر فیلد) روی DOM انجام می‌شود و
 * فقط ویژگی (attribute) عوض می‌کند؛ هیچ ردیفی unmount نمی‌شود، پس binding فرم
 * Puck و مقدارهای نیمه‌کاره دست‌نخورده می‌مانند.
 */
function FieldsWithActions({ children }: { children: ReactNode }) {
  const { selectedItem, getSelectorForId, config, dispatch, appState } = usePuck();
  const selector = selectedItem ? getSelectorForId(selectedItem.props.id) : undefined;
  const panelRef = useRef<HTMLDivElement | null>(null);
  /**
   * میزبان فیلدهای Puck. همهٔ برچسب‌گذاری ردیف‌ها و تزریق سرتیتر گروه‌ها فقط
   * داخل همین المان انجام می‌شود.
   *
   * Round O: قبلاً اسکوپ، کل پنل بود؛ در حالت «تنظیمات کلی صفحه» نوار جستجو هم
   * داخل همان پنل رندر می‌شد و وقتی React درخت را جابه‌جا می‌کرد، یک سرتیتر
   * تزریق‌شده به داخل کادر جستجو منتقل می‌شد و برای همیشه همان‌جا می‌ماند
   * (چون پاک‌سازی فقط داخل پنل بود). حالا یک لایهٔ اختصاصی `data-fields-host`
   * داریم: نه هدر، نه نوار اکشن، نه جستجو و نه تب‌ها هرگز ردیف فیلد حساب
   * نمی‌شوند و هیچ سرتیتری بیرون از این میزبان ساخته نمی‌شود.
   */
  const fieldsHostRef = useRef<HTMLDivElement | null>(null);

  const selectionId = selectedItem?.props.id;
  const selectedType = selectedItem?.type;

  /** کلیدهای فیلدهای همین بلاک، به همان ترتیبی که Puck رندر می‌کند */
  const fieldNames = useMemo(() => {
    const fields = selectedItem ? config.components[selectedType ?? ""]?.fields : config.root?.fields;
    return fields ? Object.keys(fields) : [];
  }, [config, selectedItem, selectedType]);

  /** عنوان فارسی هر فیلد؛ جستجو هم روی عنوان کار می‌کند و هم روی کلید انگلیسی */
  const fieldLabels = useMemo(() => {
    const fields = selectedItem ? config.components[selectedType ?? ""]?.fields : config.root?.fields;
    const map: Record<string, string> = {};
    for (const [key, field] of Object.entries(fields ?? {})) {
      map[key] = typeof (field as { label?: unknown }).label === "string" ? (field as { label: string }).label : "";
    }
    return map;
  }, [config, selectedItem, selectedType]);

  const tabs = useMemo(
    () => TAB_META.filter((tab) => fieldNames.some((name) => tabOfField(name) === tab.id)),
    [fieldNames]
  );

  /**
   * تبِ انتخابی همراه شناسهٔ بلاک نگه داشته می‌شود تا با انتخاب بلاک تازه، بدون
   * افکت و بدون یک فریم پرش، خودبه‌خود به «ساختار» برگردد.
   */
  const [picked, setPicked] = useState<{ id?: string; tab: FieldTab }>({ tab: "layout" });
  const preferredTab = picked.id === selectionId ? picked.tab : "layout";
  const activeTab = tabs.some((tab) => tab.id === preferredTab) ? preferredTab : (tabs[0]?.id ?? "layout");
  const showTabs = tabs.length > 1;

  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [copiedStyle, setCopiedStyle] = useState<Record<string, unknown> | null>(null);
  const [jsonOpen, setJsonOpen] = useState(false);
  const [jsonScope, setJsonScope] = useState<"page" | "block">("page");
  const [collapsed, setCollapsed] = useState<string[]>([]);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const normalizedQuery = query.trim();
  const matches = useCallback(
    (name: string) => {
      if (!normalizedQuery) return true;
      const label = fieldLabels[name] ?? "";
      return label.includes(normalizedQuery) || name.toLowerCase().includes(normalizedQuery.toLowerCase());
    },
    [fieldLabels, normalizedQuery]
  );

  /** نوشتن چند prop روی بلاک انتخاب‌شده (پریست‌ها، چسباندن استایل، بازنشانی) */
  const replaceProps = useCallback(
    (patch: Record<string, unknown>) => {
      if (!selectedItem || !selector) return;
      dispatch({
        type: "replace",
        destinationIndex: selector.index,
        destinationZone: selector.zone,
        data: { ...selectedItem, props: { ...selectedItem.props, ...patch } },
      });
    },
    [dispatch, selectedItem, selector]
  );

  const resetField = useCallback(
    (name: string) => {
      if (selectedItem && selectedType) {
        const defaults = config.components[selectedType]?.defaultProps as Record<string, unknown> | undefined;
        if (!defaults || defaults[name] === undefined) {
          notify("این فیلد مقدار پیش‌فرض ندارد.");
          return;
        }
        replaceProps({ [name]: defaults[name] });
        notify(`«${fieldLabels[name] || name}» به پیش‌فرض برگشت.`);
        return;
      }
      const defaults = config.root?.defaultProps as Record<string, unknown> | undefined;
      if (!defaults || defaults[name] === undefined) {
        notify("این فیلد مقدار پیش‌فرض ندارد.");
        return;
      }
      dispatch({
        type: "replaceRoot",
        root: { ...appState.data.root, props: { ...appState.data.root.props, [name]: defaults[name] } },
      });
      notify(`«${fieldLabels[name] || name}» به پیش‌فرض برگشت.`);
    },
    [appState.data.root, config, dispatch, fieldLabels, notify, replaceProps, selectedItem, selectedType]
  );

  const copyStyle = useCallback(() => {
    if (!selectedItem) return;
    const keys = styleKeysOf(fieldNames);
    const snapshot: Record<string, unknown> = {};
    for (const key of keys) snapshot[key] = selectedItem.props[key];
    setCopiedStyle(snapshot);
    notify(`استایل این بلاک کپی شد (${keys.length} مورد).`);
  }, [fieldNames, notify, selectedItem]);

  const pasteStyle = useCallback(() => {
    if (!copiedStyle) {
      notify("اول استایل یک بلاک را کپی کنید.");
      return;
    }
    const patch: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(copiedStyle)) {
      if (fieldNames.includes(key)) patch[key] = value;
    }
    if (Object.keys(patch).length === 0) {
      notify("این بلاک هیچ فیلد ظاهری مشترکی با استایل کپی‌شده ندارد.");
      return;
    }
    replaceProps(patch);
    notify(`استایل روی این بلاک اعمال شد (${Object.keys(patch).length} مورد).`);
  }, [copiedStyle, fieldNames, notify, replaceProps]);

  const resetBlock = useCallback(() => {
    if (!selectedItem || !selectedType) return;
    const defaults = (config.components[selectedType]?.defaultProps ?? {}) as Record<string, unknown>;
    replaceProps(defaults);
    notify("بلاک به پیش‌فرض قالب برگشت.");
  }, [config, notify, replaceProps, selectedItem, selectedType]);

  /**
   * Puck هر فیلد را در یک ردیف با کلاس `_PuckFields-field` می‌گذارد و ترتیبشان
   * دقیقاً همان ترتیب کلیدهای `fields` است. این‌جا هر ردیف را با نام فیلد، تب،
   * گروه آکاردئونی و نتیجهٔ جستجو علامت می‌زنیم تا CSS تب‌ها/گروه‌ها/جستجو را
   * فقط با `display:none` مدیریت کند — بدون unmount کردن `children`.
   */
  useEffect(() => {
    const host = fieldsHostRef.current;
    if (!host || fieldNames.length === 0) return;
    const rows = Array.from(host.querySelectorAll<HTMLElement>('[class*="PuckFields-field"]')).filter(
      (el) => host.contains(el) && !el.parentElement?.closest('[class*="PuckFields-field"]')
    );
    // اگر ساختار DOM با انتظار ما یکی نبود، هیچ فیلدی پنهان نمی‌شود (امن‌ترین حالت)
    if (rows.length !== fieldNames.length) return;

    rows.forEach((row, index) => {
      const name = fieldNames[index];
      const tab = tabOfField(name);
      row.setAttribute("data-field-row", name);
      row.setAttribute("data-field-tab", tab);
      row.setAttribute("data-field-control", controlKind(row));
      row.setAttribute("data-field-group", groupOfField(name, selectedType));
      const hit = matches(name) && (normalizedQuery ? true : tab === activeTab || !showTabs);
      row.toggleAttribute("data-field-hidden", !hit);
      row.toggleAttribute("data-field-collapsed", collapsed.includes(groupOfField(name)));
    });

    /*
      دکمهٔ «بازنشانی» هر ردیف: چون Puck ردیف‌ها را خودش می‌سازد، دکمه را یک‌بار
      به انتهای ردیف اضافه می‌کنیم (کاملاً absolute، پس چیدمان را جابه‌جا نمی‌کند)
      و کلیک‌ها را با delegation روی همین پنل می‌گیریم. اگر React ردیف را از نو
      بسازد، در رندر بعدی دوباره اضافه می‌شود.
    */
    rows.forEach((row, index) => {
      if (row.querySelector("[data-se-reset]")) return;
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.seReset = fieldNames[index];
      button.setAttribute("aria-label", "بازنشانی این گزینه به پیش‌فرض");
      button.setAttribute("title", "بازنشانی این گزینه");
      button.className = "se-field-reset";
      button.textContent = "↺";
      row.appendChild(button);
    });
  });

  /**
   * آکاردئون: سرتیتر هر گروه یک‌بار بالای اولین ردیفِ **همان تب** تزریق می‌شود.
   * ردیف‌های تب‌های دیگر پنهان‌اند، پس سرتیترشان هم نباید بماند؛ وگرنه یک
   * سرتیتر بی‌محتوا بالای فهرست دیده می‌شد.
   */
  useEffect(() => {
    const host = fieldsHostRef.current;
    /*
      پاک‌سازی سراسری سرتیترها — نه فقط داخل میزبان.
      اگر React گره‌ای را جابه‌جا کند، یک سرتیتر تزریق‌شده می‌تواند به بیرون از
      میزبان (مثلاً داخل کادر جستجو یا هدر) منتقل شود. چون این سرتیترها با DOM
      دستی ساخته شده‌اند، React آن‌ها را پاک نمی‌کند و تا ابد می‌مانند؛ پس هر
      سرتیتری که خارج از میزبان باشد هم برداشته می‌شود.
    */
    document.querySelectorAll<HTMLElement>("[data-se-group]").forEach((head) => {
      if (!host || !host.contains(head)) head.remove();
    });
    if (!host || fieldNames.length === 0 || normalizedQuery) return;
    const rows = Array.from(host.querySelectorAll<HTMLElement>("[data-field-row]")).filter((row) => host.contains(row));
    if (rows.length !== fieldNames.length) return;
    const activeRows = rows.filter((row) => !showTabs || row.getAttribute("data-field-tab") === activeTab);

    const wanted: string[] = [];
    activeRows.forEach((row) => {
      const group = row.getAttribute("data-field-group");
      if (group && !wanted.includes(group)) wanted.push(group);
    });

    /*
      همهٔ سرتیترهای قبلی داخل میزبان پاک و از نو در جای درست ساخته می‌شوند.
      قبلاً فقط سرتیترِ گروه‌های حذف‌شده پاک می‌شد؛ اگر Puck ردیف‌ها را دوباره
      بساخت، سرتیتر قدیمی در والد قبلی می‌ماند و یک سرتیتر تکراری (مثلاً دو
      «سایر تنظیمات») روی پنل دیده می‌شد. ساخت مجدد، هم تکراری‌ها را حذف می‌کند
      و هم مطمئن می‌کند سرتیتر هر گروه بالای اولین ردیف همان گروه است.
    */
    host.querySelectorAll<HTMLElement>("[data-se-group]").forEach((head) => head.remove());

    activeRows.forEach((row) => {
      const group = row.getAttribute("data-field-group");
      // ردیفِ بدون گروه هرگز سرتیتر نمی‌گیرد (قبلاً به «سایر تنظیمات» نسبت داده می‌شد)
      if (!group || !wanted.includes(group)) return;
      if (!host.contains(row)) return;
      if (host.querySelector(`[data-se-group="${group}"]`)) return;
      const parent = row.parentElement;
      // سرتیتر فقط وقتی ساخته می‌شود که والدِ ردیف داخل میزبان باشد
      if (!parent || !host.contains(parent)) return;
      const meta = FIELD_GROUPS.find((item) => item.id === group);
      const head = document.createElement("button");
      head.type = "button";
      head.dataset.seGroup = group;
      head.className = "se-group-head";
      head.innerHTML = `<span class="se-group-dot"></span><span class="se-group-label">${
        meta?.label ?? "سایر تنظیمات"
      }</span><span class="se-group-chev">⌄</span>`;
      parent.insertBefore(head, row);
    });
  });

  /**
   * وضعیت تاشو بودن گروه‌ها روی خود ردیف‌ها نوشته می‌شود (attribute، نه حذف
   * المان) تا باز و بسته کردن گروه هیچ فیلدی را از فرم Puck خارج نکند.
   */
  useEffect(() => {
    const host = fieldsHostRef.current;
    if (!host) return;
    host.querySelectorAll<HTMLElement>("[data-field-row]").forEach((row) => {
      row.toggleAttribute("data-field-collapsed", collapsed.includes(row.getAttribute("data-field-group") ?? "other"));
    });
    host.querySelectorAll<HTMLElement>("[data-se-group]").forEach((head) => {
      const isCollapsed = collapsed.includes(head.dataset.seGroup ?? "");
      head.toggleAttribute("data-se-collapsed", isCollapsed);
      head.setAttribute("aria-expanded", isCollapsed ? "false" : "true");
    });
  }, [collapsed]);

  const onPanelClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const reset = target.closest<HTMLElement>("[data-se-reset]");
    if (reset?.dataset.seReset) {
      event.preventDefault();
      event.stopPropagation();
      resetField(reset.dataset.seReset);
      return;
    }
    const head = target.closest<HTMLElement>("[data-se-group]");
    if (head?.dataset.seGroup) {
      event.preventDefault();
      const id = head.dataset.seGroup;
      setCollapsed((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    }
  };

  /**
   * نوار شناور پایین صفحه (fixed، ۴۲px ارتفاع + ۱۶px فاصله از لبه) روی انتهای پنل تنظیمات
   * می‌افتد و آخرین فیلدها را غیرقابل‌کلیک می‌کند؛ پنل هم ۵۶px پایین‌تر از ویوپورت تمام می‌شود.
   * این فضای خالی انتهای فیلدها تضمین می‌کند آخرین فیلد همیشه بالای نوار بماند.
   */
  const body = (
    <div
      ref={panelRef}
      data-settings-panel
      data-active-tab={selectedItem ? (normalizedQuery ? "all" : activeTab) : "all"}
      data-search={normalizedQuery ? "on" : "off"}
      onClick={onPanelClick}
      className="overflow-x-hidden pb-36"
    >
      {/*
        Round O: میزبان اختصاصی فیلدها. هر چیز دیگری (هدر اکشن‌ها، نوار جستجو،
        تب‌ها، پریست‌ها) بیرون از این المان است، پس هیچ‌وقت ردیف فیلد یا سرتیتر
        گروه نمی‌گیرد.
      */}
      <div ref={fieldsHostRef} data-fields-host className="flex flex-col">
        {children}
      </div>
    </div>
  );

  const jsonValue = useMemo(() => {
    if (jsonScope === "block" && selectedItem) return selectedItem;
    return appState.data;
  }, [appState.data, jsonScope, selectedItem]);
  const jsonText = useMemo(() => JSON.stringify(jsonValue, null, 2), [jsonValue]);

  /**
   * نوار جستجوی پنل (Round O).
   * قبلاً آیکن با `absolute` + `top-1/2` چیده می‌شد و چون CSS خودِ Puck روی
   * ورودی‌ها `!important` می‌گذارد، آیکن بیرون از کادر و بالای آن می‌افتاد.
   * حالا یک ردیف flex است: آیکن و ورودی کنار هم، هر دو داخل یک کادر واحد.
   */
  const searchBar = (
    <div
      dir="rtl"
      data-settings-searchbar
      className="mb-2 flex h-9 items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3 transition focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500/30"
    >
      <Search className="size-3.5 shrink-0 text-zinc-400" aria-hidden />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="جستجو در تنظیمات…"
        aria-label="جستجو در تنظیمات"
        data-settings-search
        className="h-full w-full min-w-0 flex-1 border-0 bg-transparent text-xs text-zinc-100 outline-none placeholder:text-zinc-500"
      />
      {normalizedQuery ? (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="پاک کردن جستجو"
          className="grid size-5 shrink-0 place-items-center rounded-md text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      ) : null}
    </div>
  );

  const toastBox = toast ? (
    <div
      role="status"
      data-builder-toast
      className="pointer-events-none fixed bottom-24 left-1/2 z-[100000] -translate-x-1/2 rounded-full border border-zinc-700 bg-zinc-900/95 px-4 py-2 text-xs font-medium text-zinc-100 shadow-xl backdrop-blur"
    >
      {toast}
    </div>
  ) : null;

  const jsonDrawer = jsonOpen ? (
    <div className="fixed inset-0 z-[100001] flex" dir="rtl">
      <button
        type="button"
        aria-label="بستن خروجی JSON"
        onClick={() => setJsonOpen(false)}
        className="flex-1 bg-black/60 backdrop-blur-sm"
      />
      <aside data-json-drawer className="flex w-[min(92vw,34rem)] flex-col gap-3 border-s border-zinc-700 bg-zinc-950 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-zinc-100">خروجی JSON</span>
          <button type="button" onClick={() => setJsonOpen(false)} className={headerButtonClass}>
            بستن
          </button>
        </div>
        <div className="flex gap-1 rounded-lg bg-zinc-900 p-1" role="tablist" aria-label="دامنه خروجی">
          {(
            [
              { id: "page", label: "کل صفحه" },
              { id: "block", label: "بلاک انتخاب‌شده" },
            ] as const
          ).map((scope) => (
            <button
              key={scope.id}
              type="button"
              role="tab"
              aria-selected={jsonScope === scope.id}
              disabled={scope.id === "block" && !selectedItem}
              onClick={() => setJsonScope(scope.id)}
              className={cn(
                "flex-1 rounded-md px-2 py-1 text-xs font-medium transition disabled:opacity-40",
                jsonScope === scope.id ? "bg-indigo-600 text-white" : "text-zinc-400 hover:text-zinc-100"
              )}
            >
              {scope.label}
            </button>
          ))}
        </div>
        <pre
          data-json-body
          dir="ltr"
          className="max-h-[55vh] flex-1 overflow-auto rounded-lg border border-zinc-800 bg-zinc-900/70 p-3 font-mono text-[11px] leading-5 text-zinc-200"
        >
          {jsonText}
        </pre>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(jsonText);
                notify("JSON در کلیپ‌بورد کپی شد.");
              } catch {
                notify("کپی به کلیپ‌بورد ممکن نشد.");
              }
            }}
            className={headerButtonClass}
          >
            <Copy className="size-3.5" aria-hidden />
            کپی JSON
          </button>
          <button
            type="button"
            onClick={() => {
              const blob = new Blob([jsonText], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = `${jsonScope === "page" ? "page" : (selectedType ?? "block")}.json`;
              document.body.appendChild(link);
              link.click();
              link.remove();
              setTimeout(() => URL.revokeObjectURL(url), 1500);
              notify("فایل JSON دانلود شد.");
            }}
            className={headerButtonClass}
          >
            دانلود فایل
          </button>
        </div>
      </aside>
    </div>
  ) : null;

  // ریشه (صفحه) انتخاب است: تنظیمات کلی صفحه، بدون دکمهٔ تکثیر/حذف و بدون تب
  if (!selectedItem || !selector) {
    return (
      <div data-settings-panel className="overflow-x-hidden pb-36">
        <div dir="rtl" className="mb-3 border-b border-zinc-800 pt-3 pb-2">
          <span className="block text-sm font-bold text-zinc-100">تنظیمات کلی صفحه</span>
          <span className="mt-1 block text-xs leading-5 text-zinc-400">
            این تنظیمات روی همهٔ بخش‌های همین صفحه اعمال می‌شود.
          </span>
        </div>
        {searchBar}
        {body}
        {toastBox}
        {jsonDrawer}
      </div>
    );
  }

  const label = config.components[selectedItem.type]?.label ?? selectedItem.type;
  const styleKeys = styleKeysOf(fieldNames);
  const visibleGroupIds = FIELD_GROUPS.map((group) => group.id).filter((id) =>
    fieldNames.some((name) => groupOfField(name, selectedType) === id && (tabOfField(name) === activeTab || !showTabs))
  );

  return (
    <>
      {/*
        هدر دو‌ردیفی (Round N): قبلاً هر شش دکمه در یک ردیف بودند و در عرض ۳۵۰px
        پنل سرریز می‌کردند؛ «تکثیر» و «حذف» بیرون از کادر می‌افتادند و اسکرول
        افقی می‌ساختند. حالا ردیف اول عنوان + «تکثیر»/«حذف» است (همیشه در دید)
        و ردیف دوم یک گرید چهارستونهٔ مساوی. هدر sticky است تا در اسکرول پنل
        بالای صفحه بماند.
      */}
      <div
        dir="rtl"
        data-settings-header
        className="sticky top-0 z-20 -mt-3 mb-2 flex flex-col gap-2 border-b border-zinc-800 bg-[#18181b] pt-3 pb-2"
      >
        <div className="flex items-center justify-between gap-2">
          <span data-block-title className="min-w-0 truncate text-sm font-bold text-zinc-100">
            {label}
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              data-action="duplicate"
              onClick={() => dispatch({ type: "duplicate", sourceIndex: selector.index, sourceZone: selector.zone })}
              title="تکثیر بلاک"
              className={duplicateButtonClass}
            >
              <Copy className="size-3.5" aria-hidden />
              تکثیر
            </button>
            <button
              type="button"
              data-action="delete"
              onClick={() => dispatch({ type: "remove", index: selector.index, zone: selector.zone })}
              title="حذف بلاک"
              className={deleteButtonClass}
            >
              <Trash2 className="size-3.5" aria-hidden />
              حذف
            </button>
          </div>
        </div>

        <div data-action-grid>
          <button
            type="button"
            data-action="copy-style"
            onClick={copyStyle}
            title="کپی استایل این بلاک"
            className={actionButtonClass}
          >
            کپی سبک
          </button>
          <button
            type="button"
            data-action="paste-style"
            onClick={pasteStyle}
            disabled={!copiedStyle}
            title="چسباندن استایل کپی‌شده"
            className={actionButtonClass}
          >
            چسباندن
          </button>
          <button
            type="button"
            data-action="reset"
            onClick={resetBlock}
            title="بازنشانی بلاک به پیش‌فرض"
            className={actionButtonClass}
          >
            بازنشانی
          </button>
          <button
            type="button"
            data-action="json"
            onClick={() => setJsonOpen(true)}
            title="خروجی JSON"
            className={actionButtonClass}
          >
            JSON
          </button>
        </div>

        {searchBar}
      </div>

      {showTabs ? (
        <div
          dir="rtl"
          role="tablist"
          aria-label="گروه تنظیمات بلاک"
          className="mb-2 flex items-stretch gap-1 rounded-xl bg-zinc-950/60 p-1 ring-1 ring-zinc-800"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-builder-tab={tab.id}
                onClick={() => setPicked({ id: selectionId, tab: tab.id })}
                className={cn(
                  "flex-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors",
                  active ? "bg-indigo-600 text-white shadow-sm" : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {activeTab === "style" && styleKeys.length > 0 && !normalizedQuery ? (
        <div data-style-preset-bar className="mb-2 rounded-xl border border-zinc-800 bg-zinc-950/40 p-2" dir="rtl">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[11px] font-medium text-zinc-400">پریست‌های آماده سبک</span>
            <span className="text-[10px] text-zinc-600">فقط ظاهر</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {STYLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                data-style-preset={preset.id}
                onClick={() => {
                  const patch: Record<string, unknown> = {};
                  for (const [key, value] of Object.entries(preset.props)) {
                    if (fieldNames.includes(key)) patch[key] = value;
                  }
                  if (Object.keys(patch).length === 0) {
                    notify("این بلاک فیلد ظاهری قابل اعمال ندارد.");
                    return;
                  }
                  replaceProps(patch);
                  notify(`پریست «${preset.label}» اعمال شد.`);
                }}
                className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800/60 px-2 py-1.5 text-[11px] text-zinc-300 transition hover:border-indigo-400 hover:text-indigo-100"
              >
                <span className="size-2.5 shrink-0 rounded-full" style={{ background: preset.dot }} />
                <span className="truncate">{preset.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {normalizedQuery && visibleGroupIds.length === 0 ? (
        <p className="mb-2 rounded-lg border border-dashed border-zinc-700 px-3 py-2 text-center text-[11px] text-zinc-400">
          چیزی با «{normalizedQuery}» پیدا نشد. مثلاً: رنگ، گردی، وزن، متن.
        </p>
      ) : null}

      {body}
      {toastBox}
      {jsonDrawer}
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

type SaveState = "idle" | "saving" | "saved" | "error" | "dirty";

const saveStateLabels: Record<SaveState, string> = {
  idle: "",
  dirty: "تغییرات ذخیره‌نشده",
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
  /** آیا از آخرین انتشار تغییری مانده است؟ (نشانگر وضعیت نوار پایین) */
  const [dirty, setDirty] = useState(false);
  const [previewProduct, setPreviewProduct] = useState<number | null>(null);
  const [preview, setPreview] = useState<{ key: string; data: PageData | null } | null>(null);
  const previewKey = `${pageId}/${previewProduct ?? ""}`;
  const shopKey = shop?.slug ?? shopId;
  // کاتالوگ واقعی فروشگاه (از بک‌اند)؛ تا رسیدنش بلاک‌ها با کاتالوگ نمونه رندر می‌شوند
  const [catalogData, setCatalogData] = useState<CatalogData | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/catalog/${shopKey}`)
      .then(async (res) => (res.ok ? ((await res.json()) as CatalogData) : null))
      .catch(() => null)
      .then((data) => {
        if (!cancelled && data) setCatalogData(data);
      });
    return () => {
      cancelled = true;
    };
  }, [shopKey]);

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
        setDirty(false);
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
    <div className="relative h-screen w-full" dir="rtl" data-builder-dark="true">
      <StoreProvider shopSlug={shop?.slug ?? shopId} shopTitle={shop?.title ?? "فروشگاه"} snappPay={shop?.snappPay} themeId={shop?.themeId} catalogData={catalogData ?? undefined}>
        <PageDataProvider value={pageData}>
          <Puck
            config={activeConfig}
            data={initialData}
            onPublish={handlePublish}
            /**
             * هر تغییری که به داده دست بزند «ذخیره‌نشده» را روشن می‌کند؛
             * تغییرهای صرفاً رابط کاربری (`setUi`) حساب نمی‌شوند.
             */
            onAction={(action) => {
              if (action.type !== "setUi") setDirty(true);
            }}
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

        {(() => {
          const state: SaveState = saveState === "saving" || saveState === "error" ? saveState : dirty ? "dirty" : saveState;
          if (state === "idle") return null;
          return (
            <span
              data-save-state={state}
              className={
                state === "error"
                  ? "font-medium text-red-600"
                  : state === "saved"
                    ? "font-medium text-emerald-600"
                    : state === "dirty"
                      ? "font-medium text-amber-600"
                      : "text-slate-500"
              }
            >
              {saveStateLabels[state]}
            </span>
          );
        })()}
        {pageId === "product" && (
          <label className="flex items-center gap-2 text-slate-600">
            پیش‌نمایش با
            <select
              value={pageData?.kind === "product" ? pageData.product.id : ""}
              onChange={(e) => setPreviewProduct(Number(e.target.value))}
              className="max-w-56 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
            >
              {(catalogData?.products ?? getCatalog(shop?.slug ?? shopId).products).map((p) => (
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