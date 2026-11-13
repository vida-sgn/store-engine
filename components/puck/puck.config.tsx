import { DropZone, type Config, type PuckComponent } from "@measured/puck";
import type { ReactNode } from "react";
import { productSourceOptions } from "@/lib/catalog";
import { Hero } from "./blocks/Hero";
import { ProductGrid } from "./blocks/ProductGrid";
import { Features } from "./blocks/Features";
import { HeroSlider } from "./blocks/HeroSlider";
import { CategoryStrip } from "./blocks/CategoryStrip";
import { FlashDeals } from "./blocks/FlashDeals";
import { ProductCarousel } from "./blocks/ProductCarousel";
import { RankedProducts } from "./blocks/RankedProducts";
import { PromoBanners, bannerGroupOptions } from "./blocks/PromoBanners";
import { ServiceBar, serviceIconOptions } from "./blocks/ServiceBar";
import { Stories } from "./blocks/Stories";
import { FavoritesList } from "./blocks/FavoritesList";
import { CompareTable } from "./blocks/CompareTable";
import { CartPage } from "./blocks/CartPage";
import { ImageTiles } from "./blocks/ImageTiles";
import { TextColumns } from "./blocks/TextColumns";
import { Lookbook, Marquee, SplitHero } from "./blocks/themes/terme";
import { ArticleCards, BentoHero, DealsRail, FeatureBanner } from "./blocks/themes/pixel";
import { ArchHero, SkinFinder } from "./blocks/themes/golbarg";
import type { ArchHeroProps, SkinFinderProps } from "./blocks/themes/golbarg";
import { BundleCard, PhotoHero } from "./blocks/themes/sabzineh";
import type { BundleCardProps, PhotoHeroProps } from "./blocks/themes/sabzineh";
import type { ArticleCardsProps, BentoHeroProps, DealsRailProps, FeatureBannerProps } from "./blocks/themes/pixel";
import type { ImageTilesProps } from "./blocks/ImageTiles";
import type { TextColumnsProps } from "./blocks/TextColumns";
import type { LookbookProps, MarqueeProps, SplitHeroProps } from "./blocks/themes/terme";
import type { CartPageProps } from "./blocks/CartPage";
import type { StoriesProps } from "./blocks/Stories";
import type { FavoritesListProps } from "./blocks/FavoritesList";
import type { CompareTableProps } from "./blocks/CompareTable";
import { ProductListing } from "./blocks/ProductListing";
import { RichText } from "./blocks/RichText";
import { Heading } from "./blocks/Heading";
import { Button } from "./blocks/Button";
import { Divider } from "./blocks/Divider";
import { Spacer } from "./blocks/Spacer";
import { Image } from "./blocks/Image";
import { TextEditor } from "./blocks/TextEditor";
import { Icon } from "./blocks/Icon";
import { Video } from "./blocks/Video";
import { GoogleMaps } from "./blocks/GoogleMaps";
import { Container } from "./blocks/Container";
import { ProductMain } from "./blocks/product/ProductMain";
import { ProductDetailsTabs } from "./blocks/product/ProductDetailsTabs";
import { RelatedProducts } from "./blocks/product/RelatedProducts";
import { booleanField } from "./blocks/product/shared";
import {
  backgroundField,
  cardVariantField,
  colorField,
  colorOr,
  fontField,
  inkField,
  inkPresets,
  inkTextField,
  layoutField,
  productPickerField,
  pxField,
  pxOr,
  sectionFontField,
  sectionWeightField,
  textAreaField,
  textColorField,
  textField,
  toneKeys,
  toneOptions,
  weightField,
  withTextColor,
} from "./blocks/shared";
import type { ServiceBarProps } from "./blocks/ServiceBar";
import type { ProductListingProps } from "./blocks/ProductListing";
import type { RichTextProps } from "./blocks/RichText";
import type { HeadingProps } from "./blocks/Heading";
import type { ButtonProps } from "./blocks/Button";
import type { DividerProps } from "./blocks/Divider";
import type { SpacerProps } from "./blocks/Spacer";
import type { ImageProps } from "./blocks/Image";
import type { TextEditorProps } from "./blocks/TextEditor";
import type { IconProps } from "./blocks/Icon";
import type { VideoProps } from "./blocks/Video";
import type { GoogleMapsProps } from "./blocks/GoogleMaps";
import type { ContainerProps } from "./blocks/Container";
import type { ProductMainProps } from "./blocks/product/ProductMain";
import type { ProductDetailsTabsProps } from "./blocks/product/ProductDetailsTabs";
import type { RelatedProductsProps } from "./blocks/product/RelatedProducts";
import type { HeroProps } from "./blocks/Hero";
import type { ProductGridProps } from "./blocks/ProductGrid";
import type { FeaturesProps } from "./blocks/Features";
import type { HeroSliderProps } from "./blocks/HeroSlider";
import type { CategoryStripProps } from "./blocks/CategoryStrip";
import type { FlashDealsProps } from "./blocks/FlashDeals";
import type { ProductCarouselProps } from "./blocks/ProductCarousel";
import type { RankedProductsProps } from "./blocks/RankedProducts";
import type { PromoBannersProps } from "./blocks/PromoBanners";
import type { ThemeId } from "@/lib/themes";

type Props = {
  Hero: HeroProps;
  ProductGrid: ProductGridProps;
  Features: FeaturesProps;
  HeroSlider: HeroSliderProps;
  CategoryStrip: CategoryStripProps;
  FlashDeals: FlashDealsProps;
  ProductCarousel: ProductCarouselProps;
  RankedProducts: RankedProductsProps;
  PromoBanners: PromoBannersProps;
  ServiceBar: ServiceBarProps;
  Stories: StoriesProps;
  FavoritesList: FavoritesListProps;
  CartPage: CartPageProps;
  ImageTiles: ImageTilesProps;
  TextColumns: TextColumnsProps;
  SplitHero: SplitHeroProps;
  Marquee: MarqueeProps;
  Lookbook: LookbookProps;
  BentoHero: BentoHeroProps;
  DealsRail: DealsRailProps;
  FeatureBanner: FeatureBannerProps;
  ArticleCards: ArticleCardsProps;
  ArchHero: ArchHeroProps;
  SkinFinder: SkinFinderProps;
  PhotoHero: PhotoHeroProps;
  BundleCard: BundleCardProps;
  CompareTable: CompareTableProps;
  ProductListing: ProductListingProps;
  RichText: RichTextProps;
  Heading: HeadingProps;
  Button: ButtonProps;
  Divider: DividerProps;
  Spacer: SpacerProps;
  Image: ImageProps;
  TextEditor: TextEditorProps;
  Icon: IconProps;
  Video: VideoProps;
  GoogleMaps: GoogleMapsProps;
  Container: ContainerProps;
  ProductMain: ProductMainProps;
  ProductDetailsTabs: ProductDetailsTabsProps;
  RelatedProducts: RelatedProductsProps;
};

/**
 * تعداد محصول. کف ۱ است نه ۳: انتخاب دستی کالاها هم با همین `limit` سقف می‌خورد،
 * و با کف ۳ کاربر نمی‌توانست مثلاً «۲ کالا از ۵ کالای انتخابی» را امتحان کند.
 */
const limitField = (label = "تعداد محصول") => ({ type: "number" as const, label, min: 1, max: 24 });

/* ==========================================================================
   Round L — کنترل‌های یکپارچهٔ «رنگ» و «اندازه»
   هر خصوصیت فقط یک فیلد است: همان فیلد هم سلکت پریست را می‌سازد و هم
   سواچ/ورودی عدد را. مقدار ذخیره‌شده یک چیز است (`"none" | "rose" | "#rrggbb"`
   برای رنگ و `"md" | 24` برای اندازه)، پس نه فیلد همراه لازم است، نه
   `resolveFields`، و نه قاعدهٔ CSS برای پنهان‌کردن ردیف.
   ========================================================================== */

/** پریست‌های مجاز هر خانوادهٔ رنگ؛ ترتیب همان ترتیب نمایش در سلکت است. */
const BG_PRESETS = ["none", ...toneKeys] as const;
const BG_WHITE = ["white", ...toneKeys] as const;
const BG_SURFACE = ["surface", "white", ...toneKeys] as const;
const BG_TRANSPARENT = ["transparent", "white", ...toneKeys] as const;
const BG_BRAND = ["brand", ...toneKeys] as const;

/** «رنگ زمینه» برای بلاک‌هایی که tone را به‌عنوان پس‌زمینه می‌گیرند (بدون «بدون رنگ»). */
const toneField = colorField("رنگ زمینه", inkPresets);

/** همان پریست‌های bgTone ولی با کنترل یکپارچه (سلکت + سواچ رنگ). */
const bgWhiteField = colorField("رنگ زمینه", [
  { label: "سفید", value: "white" },
  ...inkPresets,
]);
const bgSurfaceField = colorField("رنگ زمینه", [
  { label: "سطحی", value: "surface" },
  { label: "سفید", value: "white" },
  ...inkPresets,
]);
const bgTransparentField = colorField("رنگ زمینه", [
  { label: "شفاف", value: "transparent" },
  { label: "سفید", value: "white" },
  ...inkPresets,
]);
const bgBrandField = colorField("رنگ زمینه", [
  { label: "رنگ برند", value: "brand" },
  ...inkPresets,
]);

/** گردی گوشه‌ها: پریست + عدد سفارشی در یک فیلد */
const radiusPxField = pxField(
  "گردی گوشه‌ها",
  [
    { label: "متوسط", value: "md" },
    { label: "زیاد", value: "lg" },
    { label: "خیلی زیاد", value: "xl" },
  ],
  { fallback: 24, max: 64 }
);

/** فاصله با پریست‌های فشرده/معمولی/باز */
const gapTightField = pxField(
  "فاصله",
  [
    { label: "فشرده", value: "tight" },
    { label: "معمولی", value: "normal" },
    { label: "باز", value: "wide" },
  ],
  { fallback: 24, max: 64 }
);

/** فاصله با پریست‌های کم/معمولی/زیاد */
const gapSmField = pxField(
  "فاصله",
  [
    { label: "کم", value: "sm" },
    { label: "معمولی", value: "md" },
    { label: "زیاد", value: "lg" },
  ],
  { fallback: 24, max: 64 }
);

/** کانتینر پریست «بدون گردی/فاصله» هم دارد، پس فیلدهای خودش را لازم دارد. */
const containerGapField = pxField(
  "فاصله بین المان‌ها",
  [
    { label: "کم", value: "sm" },
    { label: "متوسط", value: "md" },
    { label: "زیاد", value: "lg" },
  ],
  { fallback: 16, max: 64 }
);
const containerRadiusField = pxField(
  "گردی گوشه‌ها",
  [
    { label: "بدون گردی", value: "none" },
    { label: "کم", value: "sm" },
    { label: "متوسط", value: "md" },
    { label: "زیاد", value: "lg" },
  ],
  { fallback: 16, max: 64 }
);
const containerPaddingField = pxField(
  "فاصله داخلی",
  [
    { label: "بدون فاصله", value: "none" },
    { label: "کم", value: "sm" },
    { label: "معمولی", value: "md" },
    { label: "زیاد", value: "lg" },
  ],
  { fallback: 24, max: 160 }
);

const RADIUS_PRESETS = ["md", "lg", "xl"] as const;
const CONTAINER_RADIUS_PRESETS = ["none", "sm", "md", "lg"] as const;
const CONTAINER_PADDING_PRESETS = ["none", "sm", "md", "lg"] as const;
const GAP_TIGHT_PRESETS = ["tight", "normal", "wide"] as const;
const GAP_SM_PRESETS = ["sm", "md", "lg"] as const;

type RadiusPreset = (typeof RADIUS_PRESETS)[number];
type GapTightPreset = (typeof GAP_TIGHT_PRESETS)[number];
type GapSmPreset = (typeof GAP_SM_PRESETS)[number];

/**
 * «بدون رنگ»/tone/هگز می‌ماند؛ بقیه به «بدون رنگ» برمی‌گردد. فیلد همراه قدیمی
 * (`bgCustom`) فقط برای خواندن صفحه‌های ذخیره‌شدهٔ دور J پذیرفته می‌شود.
 */
const backgroundOr = (value: unknown, legacy?: unknown) => colorOr(value, BG_PRESETS, "none", legacy);

/** نرمال‌سازی گردی؛ عدد یعنی مقدار سفارشی. */
const radiusOr = (value: unknown, legacy?: unknown, fallback: RadiusPreset = "lg") =>
  pxOr(value, RADIUS_PRESETS, fallback, { max: 64, legacy });

/** نرمال‌سازی فاصله (فشرده/معمولی/باز). */
const gapTightOr = (value: unknown, legacy?: unknown, fallback: GapTightPreset = "normal") =>
  pxOr(value, GAP_TIGHT_PRESETS, fallback, { max: 64, legacy });

/** نرم‌سازی فاصله (کم/معمولی/زیاد). */
const gapSmOr = (value: unknown, legacy?: unknown, fallback: GapSmPreset = "md") =>
  pxOr(value, GAP_SM_PRESETS, fallback, { max: 64, legacy });

/**
 * کنترل‌های Puck مقدار خام `data` را می‌گیرند و `defaultProps` فقط هنگام رندر
 * ادغام می‌شود — همان دلیلی که در دور H برای «تعداد کالاها» پیدا شد. قالب‌های تم
 * برای بلاک‌ها فقط `{ id }` ذخیره می‌کنند، پس این کنترل‌ها بی‌مقدار می‌مانند:
 * رادیو هیچ گزینه‌ای را انتخاب‌شده نشان نمی‌دهد و در `<select>` مرورگر بی‌سروصدا
 * اولین گزینه را نشان می‌دهد (بدون اینکه چیزی وصل باشد). این سه تابع مقدار
 * خالی/نامعتبر را به پیش‌فرض خودِ کامپوننت برمی‌گردانند و مقدار معتبر را
 * دست‌نخورده می‌گذارند، تا کنترل پنل با رندر واقعی بلاک یکی باشد.
 */
const oneOf = <T extends string>(value: unknown, allowed: readonly T[], fallback: T): T =>
  typeof value === "string" && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;

const oneOfNumber = <T extends number>(value: unknown, allowed: readonly T[], fallback: T): T =>
  typeof value === "number" && (allowed as readonly number[]).includes(value) ? (value as T) : fallback;

const boolOr = (value: unknown, fallback: boolean): boolean => (typeof value === "boolean" ? value : fallback);

/**
 * تنظیمات کلی صفحه (توکن‌های سراسری) — به سبک Theme settings شاپیفای.
 * مقادیر در `data.root.props` ذخیره می‌شوند و همهٔ صفحاتی که این کلیدها را ندارند
 * با همان پیش‌فرض‌های امروزِ سایت رندر می‌شوند: فونت ۱۰۰٪، عرض ۱۲۸۰px، فاصلهٔ ۲۴px.
 * پس هیچ صفحهٔ منتشرشده‌ای با اضافه‌شدن این پنل جابه‌جا نمی‌شود.
 */
const FONT_SCALES = [100, 110, 120, 130, 140, 150];
const PAGE_WIDTHS = [1000, 1140, 1280, 1440, 1600];
const DEFAULT_FONT_SCALE = 100;
const DEFAULT_PAGE_WIDTH = 1280;
const DEFAULT_SECTION_SPACING = 24;

/** رقم فارسی برای لیبل‌ها؛ مقدارِ ذخیره‌شده همیشه لاتین می‌ماند */
const faDigits = (value: number | string) =>
  String(value).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

type RootTokenProps = {
  children?: ReactNode;
  title?: string;
  fontScale?: number | string;
  pageWidth?: number | string;
  sectionSpacing?: number | string;
};

const toNumber = (value: unknown, fallback: number, min: number, max: number) => {
  const parsed = typeof value === "number" ? value : Number.parseFloat(String(value ?? ""));
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.round(parsed)));
};

/** «تمام‌عرض» یعنی بدون محدودیت؛ بقیه مقدارها پیکسلی‌اند */
const pageWidthToCss = (value: RootTokenProps["pageWidth"]) => {
  if (value === "full") return "none";
  return `${toNumber(value, DEFAULT_PAGE_WIDTH, 320, 2400)}px`;
};

/**
 * برچسب ساختاری زون‌ها (هدر / بدنه / فوتر) روی بوم ادیتور.
 *
 * فقط وقتی رندر می‌شود که `puck.isEditing` روشن باشد؛ `<Render>` فروشگاه همین
 * پراپ را `false` می‌دهد، پس در سایت هیچ اثری از این برچسب‌ها نمی‌ماند.
 * `pointer-events-none` است تا کلیک برای انتخاب زون از روی آن رد شود و
 * `aria-hidden` تا صفحه‌خوان آن را به‌عنوان محتوا نخواند.
 */
const ZoneLabel = ({ text }: { text: string }) => (
  <div aria-hidden className="pointer-events-none flex select-none items-center gap-2 py-1.5">
    <span className="h-0 flex-1 border-t border-dashed border-zinc-300" />
    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-zinc-500">
      {text}
    </span>
    <span className="h-0 flex-1 border-t border-dashed border-zinc-300" />
  </div>
);

/**
 * پوستهٔ ریشهٔ صفحه: سه زون به سبک Section Group در شاپیفای.
 * `children` همان زون ریشهٔ پیشین است، پس «بدنه» دقیقاً همان جایی است که همهٔ
 * محتوای صفحات موجود در آن می‌ماند و هیچ صفحه‌ای جابه‌جا نمی‌شود.
 * سربرگ و پابرگ زون‌اند نه بلاک؛ چیزی برای حذف‌کردن ندارند و همیشه وجود دارند.
 *
 * هر زون در یک div گذاشته شده چون خودِ DropZone در CSS پاک `height: 100%` دارد؛
 * بدون این پوشش، هر سه زون به ارتفاع کامل بوم کشیده می‌شدند و صفحه سه‌برابر می‌شد.
 *
 * توکن‌های سراسری با CSS اعمال می‌شوند نه با استایل درون‌خطی:
 * - «اندازهٔ فونت» باید روی html بنشیند، چون کلاس‌های Tailwind با rem نوشته شده‌اند
 *   و rem همیشه به فونتِ ریشه حساب می‌شود، نه به والد.
 * - «فاصلهٔ بخش‌ها» باید `my-*` خودِ بلاک‌ها را خنثی کند. قاعده‌های این تگ در هیچ
 *   لایه‌ای نیستند، پس از یوتیلیتی‌های Tailwind (که داخل @layer هستند) قوی‌ترند و
 *   نیازی به !important ندارند. آخرین بخش از خنثی‌سازی مستثناست تا فاصلهٔ پایانی
 *   صفحه (۱۶px امروز) دست‌نخورده بماند.
 */
const RootZones: PuckComponent<RootTokenProps> = ({
  children,
  fontScale,
  pageWidth,
  sectionSpacing,
  puck,
}) => {
  const scale = toNumber(fontScale, DEFAULT_FONT_SCALE, 80, 200);
  const gap = toNumber(sectionSpacing, DEFAULT_SECTION_SPACING, 0, 100);
  /** در ادیتور برچسب زون‌ها اضافه می‌شوند؛ در فروشگاه خروجی دقیقاً مثل قبل است */
  const editing = Boolean(puck?.isEditing);

  return (
    <>
      <style>{`
        html { font-size: ${scale}%; }
        [data-puck-sections] > div > * { margin-top: 0; }
        [data-puck-sections] > div > * + * { margin-top: ${gap}px; }
        [data-puck-sections] > div > *:not(:last-child) { margin-bottom: 0; }
        [data-puck-sections] > div > [data-puck-component] > * { margin-top: 0; }
        [data-puck-sections] > div > [data-puck-component]:not(:last-child) > * { margin-bottom: 0; }
      `}</style>
      {/*
        قلاب‌ها با data-* است نه className، تا تعداد المان‌های دارای کلاس (معیار تست
        رگرسیون ظاهری) با قبل یکی بماند.
      */}
      <div
        data-puck-page
        style={{
          width: "100%",
          maxWidth: pageWidthToCss(pageWidth),
          marginInline: "auto",
          paddingInline: "1rem",
        }}
      >
        <div>
          {editing ? <ZoneLabel text="ناحیه هدر (سربرگ)" /> : null}
          <DropZone zone="header" minEmptyHeight={64} />
        </div>
        {editing ? <ZoneLabel text="ناحیه بدنه اصلی صفحه" /> : null}
        <div data-puck-sections>{children}</div>
        <div>
          {editing ? <ZoneLabel text="ناحیه فوتر (پاورقی)" /> : null}
          <DropZone zone="footer" minEmptyHeight={64} />
        </div>
      </div>
    </>
  );
};

export const puckConfig: Config<Props> = {
  root: {
    render: RootZones,
    /**
     * `title` پیش‌فرضِ Puck است و اگر اینجا نیاید، با تعریف‌شدن `fields` از پنل حذف می‌شود
     * و عنوان صفحه دیگر قابل ویرایش نیست؛ پس با لیبل فارسی نگه داشته شده است.
     * رنگ‌ها عمداً اینجا نیستند: brand/brandInk در استور تم و پنل «رنگ‌ها» می‌مانند.
     */
    fields: {
      title: { type: "text", label: "عنوان صفحه" },
      fontScale: {
        type: "select",
        label: "اندازه فونت",
        options: FONT_SCALES.map((size) => ({ label: `${faDigits(size)}٪`, value: String(size) })),
      },
      pageWidth: {
        type: "select",
        label: "عرض صفحه",
        options: [
          { label: "تمام‌عرض", value: "full" },
          ...PAGE_WIDTHS.map((width) => ({
            label: `${faDigits(width)} پیکسل`,
            value: String(width),
          })),
        ],
      },
      sectionSpacing: {
        type: "number",
        label: "فاصله بین بخش‌ها",
        min: 0,
        max: 100,
      },
    },
    defaultProps: {
      fontScale: String(DEFAULT_FONT_SCALE),
      pageWidth: String(DEFAULT_PAGE_WIDTH),
      sectionSpacing: DEFAULT_SECTION_SPACING,
    },
  },
  categories: {
    /**
     * پنج گروه بر اساس «جای استفاده» در صفحه، نه صنف یا تم فروشگاه؛ ترتیب شماره‌دار
     * همان ترتیبی است که کاربر از بالا به پایین صفحه می‌سازد. هر ۴۲ کامپوننت ثبت‌شده
     * دقیقاً یک بار در همین پنج گروه آمده‌اند (بدون گروه «سایر»).
     */
    hero_banners: {
      title: "۱. بنرها و اسلایدرهای بالا (Hero)",
      components: ["HeroSlider", "Hero", "SplitHero", "BentoHero", "ArchHero", "PhotoHero", "PromoBanners"],
    },
    storefront: {
      title: "۲. ویترین کالاها و تخفیف‌ها",
      components: ["FlashDeals", "DealsRail", "ProductCarousel", "ProductGrid", "RankedProducts", "BundleCard", "Lookbook"],
    },
    categories_stories: {
      title: "۳. دسته‌بندی، استوری و خدمات",
      components: ["Stories", "CategoryStrip", "ImageTiles", "SkinFinder", "ServiceBar", "Features", "FeatureBanner", "ArticleCards", "Marquee"],
    },
    general: {
      title: "۴. ابزارهای پایه و چیدمان (المنتور)",
      components: ["Container", "Heading", "TextEditor", "Button", "Image", "Video", "Icon", "Divider", "Spacer", "GoogleMaps", "RichText", "TextColumns"],
    },
    internal_pages: {
      title: "۵. اختصاصی صفحات داخلی (محصول / دسته / سبد)",
      components: ["ProductMain", "ProductDetailsTabs", "RelatedProducts", "ProductListing", "CartPage", "FavoritesList", "CompareTable"],
    },
  },
  components: {
    Stories: {
      label: "استوری‌ها",
      fields: {
        size: {
          type: "radio",
          label: "اندازه",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
          ],
        },
        ringTone: { type: "select", label: "رنگ حلقه", options: toneOptions },
        shape: {
          type: "radio",
          label: "شکل",
          options: [
            { label: "دایره", value: "circle" },
            { label: "گوشه‌گرد", value: "rounded" },
          ],
        },
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        showTitle: booleanField("نمایش عنوان"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        size: "medium",
        ringTone: "rose",
        shape: "circle",
        gap: "normal",
        showTitle: true,
        background: "none",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(Stories),
    },
    FavoritesList: {
      label: "علاقه‌مندی‌های مشتری",
      fields: {
        heading: textField("عنوان صفحه"),
        emptyText: textAreaField("متن حالت خالی"),
        showHeading: booleanField("نمایش عنوان"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: { textColor: "none", showHeading: true, background: "none", font: "sans" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(FavoritesList),
    },
    ImageTiles: {
      label: "کاشی‌های تصویری (دسته‌ها)",
      fields: {
        shape: {
          type: "radio",
          label: "شکل",
          options: [
            { label: "عمودی", value: "portrait" },
            { label: "مربع گرد", value: "square" },
            { label: "دایره", value: "circle" },
          ],
        },
        columns: {
          type: "select",
          label: "ستون‌ها در دسکتاپ",
          options: [
            { label: "۴", value: 4 },
            { label: "۶", value: 6 },
            { label: "۸", value: 8 },
          ],
        },
        gap: gapTightField,
        heading: textField("عنوان بخش"),
        showHeading: booleanField("نمایش عنوان"),
        showLabel: booleanField("نمایش نام دسته"),
        background: backgroundField,
        font: sectionFontField,
        weight: sectionWeightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        shape: "portrait",
        columns: 4,
        gap: "normal",
        showHeading: true,
        showLabel: true,
        background: "none",
        font: "display",
        weight: "bold",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          gap: gapTightOr(data.props.gap, data.props.gapCustom, "normal"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "display"),
          weight: oneOf(data.props.weight, ["medium", "bold", "black"] as const, "bold"),
        },
      }),
      render: withTextColor(ImageTiles),
    },
    TextColumns: {
      label: "ستون‌های متنی (تعهدها)",
      fields: {
        heading: textField("عنوان بخش"),
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست‌چین", value: "start" },
            { label: "وسط‌چین", value: "center" },
            { label: "چپ‌چین", value: "end" },
          ],
        },
        tone: toneField,
        columns: {
          type: "select",
          label: "ستون‌ها در دسکتاپ",
          options: [
            { label: "۲", value: 2 },
            { label: "۳", value: 3 },
            { label: "۴", value: 4 },
          ],
        },
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        showHeading: booleanField("نمایش عنوان"),
        items: {
          type: "array",
          label: "ستون‌ها",
          arrayFields: {
            title: textField("عنوان"),
            text: textAreaField("توضیح"),
          },
          defaultItemProps: { title: "تعهد جدید", text: "توضیح کوتاه درباره این تعهد" },
          getItemSummary: (item: { title?: string }) => item?.title || "ستون بدون عنوان",
        },
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        align: "start",
        tone: "zinc",
        columns: 4,
        gap: "normal",
        showHeading: true,
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(TextColumns),
    },
    SplitHero: {
      label: "بنر دو پنلی تمام‌قد",
      fields: {
        panels: {
          type: "array",
          label: "پنل‌ها",
          arrayFields: {
            eyebrow: textField("بالانویس"),
            title: textField("تیتر"),
            ctaText: textField("متن دکمه"),
          },
          defaultItemProps: {
            eyebrow: "کالکشن تازه",
            title: "پنل جدید",
            ctaText: "خرید کنید",
          },
          getItemSummary: (item: { title?: string }) => item?.title || "پنل بدون تیتر",
        },
        layout: {
          type: "radio",
          label: "چیدمان پنل‌ها",
          options: [
            { label: "دو نیمهٔ مساوی", value: "split" },
            { label: "پنل اول بزرگ‌تر", value: "wideMain" },
          ],
        },
        contentAlign: {
          type: "radio",
          label: "چینش متن",
          options: [
            { label: "راست‌چین", value: "start" },
            { label: "وسط‌چین", value: "center" },
          ],
        },
        height: {
          type: "radio",
          label: "ارتفاع پنل‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "بلند", value: "lg" },
          ],
        },
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        background: "none",
        layout: "split",
        contentAlign: "start",
        height: "md",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          layout: oneOf(data.props.layout, ["split", "wideMain"] as const, "split"),
          contentAlign: oneOf(data.props.contentAlign, ["start", "center"] as const, "start"),
          height: oneOf(data.props.height, ["md", "lg"] as const, "md"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(SplitHero),
    },
    Marquee: {
      label: "نوار متن یک‌خطی",
      fields: {
        text: textAreaField("متن نوار (با «·» جدا کنید)"),
        size: {
          type: "radio",
          label: "اندازهٔ متن",
          options: [
            { label: "کوچک", value: "sm" },
            { label: "متوسط", value: "md" },
            { label: "بزرگ", value: "lg" },
          ],
        },
        padding: {
          type: "radio",
          label: "فاصلهٔ عمودی",
          options: [
            { label: "کم", value: "sm" },
            { label: "معمولی", value: "md" },
            { label: "زیاد", value: "lg" },
          ],
        },
        separator: {
          type: "radio",
          label: "جداکنندهٔ عبارت‌ها",
          options: [
            { label: "نقطه (·)", value: "dot" },
            { label: "ستاره (★)", value: "star" },
            { label: "خط تیره (—)", value: "dash" },
          ],
        },
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: { textColor: "none", background: "none", size: "md", padding: "md", separator: "dot", font: "display" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          size: oneOf(data.props.size, ["sm", "md", "lg"] as const, "md"),
          padding: oneOf(data.props.padding, ["sm", "md", "lg"] as const, "md"),
          separator: oneOf(data.props.separator, ["dot", "star", "dash"] as const, "dot"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "display"),
        },
      }),
      render: withTextColor(Marquee),
    },
    Lookbook: {
      label: "استایل با کالاهای خریدنی",
      fields: {
        eyebrow: textField("بالانویس"),
        title: textField("تیتر"),
        body: textAreaField("توضیح"),
        ctaText: textField("متن دکمه"),
        imageSide: {
          type: "radio",
          label: "جای عکس استایل",
          options: [
            { label: "سمت راست", value: "start" },
            { label: "سمت چپ", value: "end" },
          ],
        },
        columns: {
          type: "radio",
          label: "تعداد کالاها",
          options: [
            { label: "۲ کالا", value: 2 },
            { label: "۳ کالا", value: 3 },
          ],
        },
        showPrice: booleanField("نمایش قیمت"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        background: "none",
        imageSide: "start",
        columns: 2,
        showPrice: true,
        font: "sans",
      },
      /**
       * قالب تم برای این بلاک فقط `id` را ذخیره می‌کند و صفحه‌های قدیمی ممکن است
       * `columns: 1` داشته باشند. Puck مقدار خام props را به فیلد می‌دهد (نه
       * defaultProps)، پس بدون این نرمال‌سازی رادیو «تعداد کالاها» هیچ گزینه‌ای را
       * انتخاب‌شده نشان نمی‌داد در حالی که بلاک دو کارت رندر می‌کرد. حالا مقدار
       * همیشه ۲ یا ۳ است و با چیزی که رندر می‌شود یکی است.
       */
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          columns: data.props.columns === 3 ? 3 : 2,
          imageSide: data.props.imageSide === "end" ? "end" : "start",
          showPrice: typeof data.props.showPrice === "boolean" ? data.props.showPrice : true,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(Lookbook),
    },
    BentoHero: {
      label: "بنر کاشی‌ای نامتقارن",
      fields: {
        tiles: {
          type: "array",
          label: "کاشی‌ها",
          arrayFields: {
            eyebrow: textField("بالانویس"),
            title: textField("تیتر"),
            text: textAreaField("توضیح"),
            ctaText: textField("متن دکمه"),
          },
          defaultItemProps: {
            eyebrow: "تازه‌ترین‌ها",
            title: "کاشی جدید",
            text: "",
            ctaText: "دیدن و خرید",
          },
          getItemSummary: (item: { title?: string }) => item?.title || "کاشی بدون تیتر",
        },
        mainSide: {
          type: "radio",
          label: "جای کاشی اصلی",
          options: [
            { label: "شروع ردیف", value: "start" },
            { label: "پایان ردیف", value: "end" },
          ],
        },
        gap: gapSmField,
        radius: radiusPxField,
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: { textColor: "none", background: "none", mainSide: "start", gap: "md", radius: "lg", font: "sans" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          mainSide: oneOf(data.props.mainSide, ["start", "end"] as const, "start"),
          radius: radiusOr(data.props.radius, data.props.radiusCustom, "lg"),
          gap: gapSmOr(data.props.gap, data.props.gapCustom, "md"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(BentoHero),
    },
    DealsRail: {
      label: "ریل پیشنهاد با شمارنده",
      fields: {
        limit: limitField(),
        heading: textField("عنوان بخش"),
        columns: {
          type: "select",
          label: "تعداد کارت در نما",
          options: [
            { label: "۲", value: 2 },
            { label: "۳", value: 3 },
            { label: "۴", value: 4 },
          ],
        },
        showBadge: booleanField("نمایش شمارندهٔ زمان"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: { textColor: "none", limit: 8, background: "none", columns: 4, showBadge: true, font: "sans" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          /**
           * `limit` فیلد عددی است (۳ تا ۲۴) نه انتخابی؛ پس هر عدد معتبرِ ذخیره‌شده
           * باید دست‌نخورده بماند و فقط مقدار خالی/غیرعددی با پیش‌فرض پر شود.
           */
          limit: typeof data.props.limit === "number" && Number.isFinite(data.props.limit) ? data.props.limit : 8,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          columns: oneOfNumber(data.props.columns, [2, 3, 4] as const, 4),
          showBadge: boolOr(data.props.showBadge, true),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(DealsRail),
    },
    FeatureBanner: {
      label: "معرفی محصول با ویژگی‌ها",
      fields: {
        eyebrow: textField("بالانویس"),
        title: textField("تیتر"),
        points: textAreaField("فهرست ویژگی‌ها (هر خط یک مورد)"),
        ctaText: textField("متن دکمه"),
        imageSide: {
          type: "radio",
          label: "جای عکس محصول",
          options: [
            { label: "سمت راست", value: "start" },
            { label: "سمت چپ", value: "end" },
          ],
        },
        radius: radiusPxField,
        showPoints: booleanField("نمایش فهرست ویژگی‌ها"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        background: "none",
        imageSide: "end",
        radius: "lg",
        showPoints: true,
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          imageSide: oneOf(data.props.imageSide, ["start", "end"] as const, "end"),
          radius: radiusOr(data.props.radius, data.props.radiusCustom, "lg"),
          showPoints: boolOr(data.props.showPoints, true),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(FeatureBanner),
    },
    ArticleCards: {
      label: "کارت‌های مقاله و راهنما",
      fields: {
        heading: textField("عنوان بخش"),
        items: {
          type: "array",
          label: "کارت‌های مقاله",
          arrayFields: {
            tag: textField("برچسب"),
            title: textField("تیتر"),
          },
          defaultItemProps: {
            tag: "راهنما",
            title: "مقاله جدید",
          },
          getItemSummary: (item: { title?: string }) => item?.title || "کارت بدون تیتر",
        },
        columns: {
          type: "select",
          label: "تعداد ستون‌ها",
          options: [
            { label: "۲", value: 2 },
            { label: "۳", value: 3 },
          ],
        },
        showTag: booleanField("نمایش برچسب مقاله"),
        radius: radiusPxField,
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        background: "none",
        columns: 3,
        showTag: true,
        radius: "md",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          columns: oneOfNumber(data.props.columns, [2, 3] as const, 3),
          showTag: boolOr(data.props.showTag, true),
          radius: radiusOr(data.props.radius, data.props.radiusCustom, "md"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(ArticleCards),
    },
    ArchHero: {
      label: "بنر طاقی با تیتر بزرگ",
      fields: {
        eyebrow: textField("بالانویس"),
        title: textField("تیتر"),
        body: textAreaField("توضیح"),
        ctaText: textField("متن دکمهٔ اصلی"),
        secondaryText: textField("متن دکمهٔ دوم"),
        frameShape: {
          type: "radio",
          label: "شکل قاب عکس",
          options: [
            { label: "طاقی", value: "arch" },
            { label: "بیضی", value: "pill" },
            { label: "گوشه‌گرد", value: "rounded" },
          ],
        },
        imageSide: {
          type: "radio",
          label: "جای عکس",
          options: [
            { label: "سمت راست", value: "start" },
            { label: "سمت چپ", value: "end" },
          ],
        },
        showSecondaryCta: booleanField("نمایش دکمهٔ دوم"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        background: "none",
        frameShape: "arch",
        imageSide: "end",
        showSecondaryCta: true,
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          frameShape: oneOf(data.props.frameShape, ["arch", "pill", "rounded"] as const, "arch"),
          imageSide: oneOf(data.props.imageSide, ["start", "end"] as const, "end"),
          showSecondaryCta: boolOr(data.props.showSecondaryCta, true),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(ArchHero),
    },
    SkinFinder: {
      label: "میان‌بُر انتخاب نوع پوست",
      fields: {
        heading: textField("عنوان"),
        body: textAreaField("توضیح"),
        columns: {
          type: "select",
          label: "تعداد ستون گزینه‌ها",
          options: [
            { label: "۲", value: 2 },
            { label: "۴", value: 4 },
          ],
        },
        align: {
          type: "radio",
          label: "چینش محتوا",
          options: [
            { label: "راست‌چین", value: "start" },
            { label: "وسط‌چین", value: "center" },
          ],
        },
        showHint: booleanField("نمایش توضیح هر گزینه"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        background: "none",
        columns: 4,
        align: "center",
        showHint: true,
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          columns: oneOfNumber(data.props.columns, [2, 4] as const, 4),
          align: oneOf(data.props.align, ["start", "center"] as const, "center"),
          showHint: boolOr(data.props.showHint, true),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(SkinFinder),
    },
    PhotoHero: {
      label: "بنر تصویری با جستجو",
      fields: {
        badge: textField("برچسب بالای تیتر"),
        title: textField("تیتر"),
        body: textAreaField("توضیح"),
        searchPlaceholder: textField("متن راهنمای جستجو"),
        height: {
          type: "radio",
          label: "ارتفاع بنر",
          options: [
            { label: "کوتاه", value: "sm" },
            { label: "معمولی", value: "md" },
            { label: "بلند", value: "lg" },
          ],
        },
        align: {
          type: "radio",
          label: "چینش محتوا",
          options: [
            { label: "راست‌چین", value: "start" },
            { label: "وسط‌چین", value: "center" },
          ],
        },
        showSearch: booleanField("نمایش نوار جستجو"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        background: "none",
        height: "md",
        align: "start",
        showSearch: true,
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          height: oneOf(data.props.height, ["sm", "md", "lg"] as const, "md"),
          align: oneOf(data.props.align, ["start", "center"] as const, "start"),
          showSearch: boolOr(data.props.showSearch, true),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(PhotoHero),
    },
    BundleCard: {
      label: "بسته کالاهای مکمل",
      fields: {
        title: textField("تیتر"),
        body: textAreaField("توضیح"),
        ctaText: textField("متن دکمه"),
        layout: {
          type: "radio",
          label: "چیدمان",
          options: [
            { label: "کنار هم", value: "split" },
            { label: "زیر هم", value: "stacked" },
          ],
        },
        radius: radiusPxField,
        showImages: booleanField("نمایش تصویرها"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        background: "none",
        layout: "split",
        radius: "xl",
        showImages: true,
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          layout: oneOf(data.props.layout, ["split", "stacked"] as const, "split"),
          radius: radiusOr(data.props.radius, data.props.radiusCustom, "xl"),
          showImages: boolOr(data.props.showImages, true),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(BundleCard),
    },
    CartPage: {
      label: "صفحه سبد خرید",
      fields: {
        heading: textField("عنوان صفحه"),
        emptyText: textAreaField("متن سبد خالی"),
        showHeading: booleanField("عنوان صفحه"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: { textColor: "none", showHeading: true, background: "none", font: "sans" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(CartPage),
    },
    CompareTable: {
      label: "جدول مقایسه کالاها",
      fields: {
        heading: textField("عنوان صفحه"),
        showHeading: booleanField("عنوان صفحه"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: { textColor: "none", showHeading: true, background: "none", font: "sans" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(CompareTable),
    },
    ProductMain: {
      label: "معرفی و خرید محصول (گالری + سبد)",
      fields: {
        guaranteeText: textField("متن ضمانت"),
        deliveryText: textField("متن ارسال"),
        showThumbnails: booleanField("تصاویر کوچک گالری"),
        showHighlights: booleanField("فهرست ویژگی‌ها"),
        showVideos: booleanField("ویدئوی محصول در گالری"),
        showPriceChart: booleanField("نمودار قیمت"),
        showConsult: booleanField("دکمه مشاوره فوری"),
        showPriceRequest: booleanField("درخواست قیمت"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        showThumbnails: true,
        showHighlights: true,
        showVideos: true,
        showPriceChart: true,
        showConsult: true,
        showPriceRequest: true,
        background: "none",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(ProductMain),
    },
    ProductDetailsTabs: {
      label: "توضیحات، مشخصات و دیدگاه‌ها",
      fields: {
        descriptionTitle: textField("عنوان تب توضیحات"),
        specsTitle: textField("عنوان تب مشخصات"),
        reviewsTitle: textField("عنوان تب دیدگاه‌ها"),
        showReviews: booleanField("بخش دیدگاه‌ها"),
        collapseDescription: {
          type: "radio",
          label: "توضیحات بلند",
          options: [
            { label: "جمع‌شده با «مشاهده بیشتر»", value: true },
            { label: "کامل", value: false },
          ],
        },
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        showReviews: true,
        collapseDescription: true,
        background: "none",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(ProductDetailsTabs),
    },
    RelatedProducts: {
      label: "کالاهای مشابه",
      fields: {
        heading: textField("عنوان بخش"),
        limit: limitField(),
        manualProducts: productPickerField(),
        layout: layoutField,
        columns: {
          type: "select",
          label: "تعداد ستون‌ها",
          options: [
            { label: "۲ ستونه", value: 2 },
            { label: "۳ ستونه", value: 3 },
            { label: "۴ ستونه", value: 4 },
          ],
        },
        cardVariant: cardVariantField,
        radius: radiusPxField,
        bgTone: bgSurfaceField,
        showHeading: booleanField("نمایش عنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
        font: sectionFontField,
        weight: sectionWeightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        limit: 12,
        layout: "scroll",
        columns: 4,
        cardVariant: "theme",
        radius: "lg",
        bgTone: "surface",
        showHeading: true,
        showAllLink: true,
        font: "display",
        weight: "black",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          font: oneOf(data.props.font, ["sans", "display"] as const, "display"),
          weight: oneOf(data.props.weight, ["medium", "bold", "black"] as const, "black"),
          radius: radiusOr(data.props.radius, data.props.radiusCustom, "lg"),
          bgTone: colorOr(data.props.bgTone, BG_SURFACE, "surface", data.props.bgCustom),
          layout: oneOf(data.props.layout, ["scroll", "grid"] as const, "scroll"),
          columns: oneOfNumber(data.props.columns, [2, 3, 4] as const, 4),
          /*
            هر شش گونه باید این‌جا باشند؛ وگرنه `oneOf` مقدارهای `overlay` و
            `horizontal` را نامعتبر می‌داند و بی‌صدا به `theme` ریست می‌کند.
          */
          cardVariant: oneOf(
            data.props.cardVariant,
            ["theme", "classic", "minimal", "bordered", "overlay", "horizontal"] as const,
            "theme"
          ),
        },
      }),
      render: withTextColor(RelatedProducts),
    },
    ServiceBar: {
      label: "نوار خدمات فروشگاه",
      fields: {
        iconSize: {
          type: "radio",
          label: "اندازه آیکون",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
          ],
        },
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        bgTone: bgWhiteField,
        radius: radiusPxField,
        showTitle: booleanField("نمایش عنوان خدمت"),
        items: {
          type: "array",
          label: "خدمت‌ها",
          arrayFields: {
            icon: { type: "select", label: "آیکون", options: serviceIconOptions },
            title: textField("عنوان خدمت"),
          },
          defaultItemProps: { icon: "truck", title: "خدمت جدید" },
          getItemSummary: (item: { title?: string }) => item?.title || "خدمت بدون عنوان",
        },
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        iconSize: "medium",
        gap: "normal",
        bgTone: "white",
        radius: "lg",
        showTitle: true,
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          bgTone: colorOr(data.props.bgTone, BG_WHITE, "white"),
          radius: radiusOr(data.props.radius, undefined, "lg"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(ServiceBar),
    },
    ProductListing: {
      label: "فهرست کالاها (مرتب‌سازی و فیلتر)",
      fields: {
        showCategoryChips: booleanField("دکمه‌های دسته‌بندی"),
        columns: {
          type: "select",
          label: "ستون‌ها در دسکتاپ",
          options: [
            { label: "۴ ستونه", value: 4 },
            { label: "۵ ستونه", value: 5 },
          ],
        },
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: { textColor: "none", showCategoryChips: true, columns: 5, background: "none", font: "sans" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(ProductListing),
    },
    Container: {
      label: "کانتینر",
      fields: {
        direction: {
          type: "radio",
          label: "جهت چیدمان",
          options: [
            { label: "ستونی", value: "column" },
            { label: "سطری", value: "row" },
          ],
        },
        gap: containerGapField,
        contentWidth: {
          type: "radio",
          label: "عرض محتوا",
          options: [
            { label: "محدود (۱۱۴۰ پیکسل)", value: "boxed" },
            { label: "تمام‌عرض", value: "full" },
          ],
        },
        minHeight: {
          type: "number",
          label: "حداقل ارتفاع (پیکسل)",
          min: 0,
          max: 600,
        },
        justify: {
          type: "select",
          label: "توجیه (محور اصلی)",
          options: [
            { label: "ابتدا", value: "start" },
            { label: "وسط", value: "center" },
            { label: "انتها", value: "end" },
            { label: "پخش مساوی", value: "between" },
          ],
        },
        alignItems: {
          type: "select",
          label: "تراز (محور عمودی)",
          options: [
            { label: "ابتدا", value: "start" },
            { label: "وسط", value: "center" },
            { label: "انتها", value: "end" },
            { label: "کشیده (Stretch)", value: "stretch" },
          ],
        },
        background: colorField("پس‌زمینه", [
          { label: "بدون پس‌زمینه", value: "none" },
          ...inkPresets,
        ]),
        radius: containerRadiusField,
        padding: containerPaddingField,
        frame: {
          type: "select",
          label: "کادر و سایه",
          options: [
            { label: "بدون کادر", value: "none" },
            { label: "خط دور ظریف", value: "bordered" },
            { label: "سایه‌دار", value: "elevated" },
          ],
        },
        tag: {
          type: "select",
          label: "تگ HTML",
          options: [
            { label: "div", value: "div" },
            { label: "section", value: "section" },
            { label: "header", value: "header" },
            { label: "footer", value: "footer" },
          ],
        },
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        direction: "column",
        gap: "md",
        contentWidth: "boxed",
        minHeight: 96,
        justify: "start",
        alignItems: "stretch",
        background: "none",
        radius: "none",
        padding: "none",
        frame: "none",
        tag: "div",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: colorOr(
            data.props.background,
            ["none", ...toneKeys] as const,
            "none",
            data.props.bgCustom
          ),
          radius: pxOr(data.props.radius, CONTAINER_RADIUS_PRESETS, "none", {
            max: 64,
            legacy: data.props.radiusCustom,
          }),
          gap: pxOr(data.props.gap, GAP_SM_PRESETS, "md", { max: 64, legacy: data.props.gapCustom }),
          padding: pxOr(data.props.padding, CONTAINER_PADDING_PRESETS, "none", {
            max: 160,
            legacy: data.props.paddingCustom,
          }),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(Container),
    },
    Heading: {
      label: "عنوان",
      fields: {
        title: textField("متن عنوان"),
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست", value: "start" },
            { label: "وسط", value: "center" },
            { label: "چپ", value: "end" },
          ],
        },
        size: {
          type: "select",
          label: "اندازه",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
            { label: "خیلی بزرگ (XL)", value: "xl" },
            { label: "بزرگ‌ترین (XXL)", value: "xxl" },
          ],
        },
        tag: {
          type: "select",
          label: "تگ HTML",
          options: [
            { label: "H1", value: "h1" },
            { label: "H2", value: "h2" },
            { label: "H3", value: "h3" },
            { label: "H4", value: "h4" },
            { label: "H5", value: "h5" },
            { label: "H6", value: "h6" },
            { label: "div", value: "div" },
            { label: "span", value: "span" },
            { label: "p", value: "p" },
          ],
        },
        tone: inkTextField,
        font: {
          type: "select",
          label: "فونت",
          options: [
            { label: "معمولی", value: "sans" },
            { label: "تیتر تم", value: "display" },
          ],
        },
        weight: {
          type: "select",
          label: "وزن فونت",
          options: [
            { label: "متوسط", value: "medium" },
            { label: "ضخیم", value: "bold" },
            { label: "خیلی ضخیم", value: "black" },
          ],
        },
        background: backgroundField,
      },
      defaultProps: {
        align: "center",
        size: "medium",
        tag: "h2",
        tone: "zinc",
        font: "display",
        weight: "bold",
        background: "none",
      },
      /**
       * همهٔ فیلدهای این بلاک مقدار خام `data.props` را می‌خوانند؛ بلاکی که فقط با
       * `{ id }` در قالب تم ذخیره شده هیچ‌کدام را ندارد و مرورگر بی‌سروصدا اولین
       * گزینه را نشان می‌دهد. این‌جا مقدار خالی/نامعتبر به همان پیش‌فرضی برمی‌گردد
       * که کامپوننت بدون پراپ رندر می‌کند (پیکسل‌به‌پیکسل یکی).
       */
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          align: oneOf(data.props.align, ["start", "center", "end"] as const, "center"),
          size: oneOf(data.props.size, ["small", "medium", "large", "xl", "xxl"] as const, "medium"),
          tag: oneOf(
            data.props.tag,
            ["h1", "h2", "h3", "h4", "h5", "h6", "div", "span", "p"] as const,
            "h2"
          ),
          tone: colorOr(
            data.props.tone,
            ["rose", "sky", "amber", "emerald", "violet", "zinc"] as const,
            "zinc"
          ),
          font: oneOf(data.props.font, ["sans", "display"] as const, "display"),
          weight: oneOf(data.props.weight, ["medium", "bold", "black"] as const, "bold"),
          background: backgroundOr(data.props.background),
        },
      }),
      render: Heading,
    },
    Button: {
      label: "دکمه",
      fields: {
        text: textField("متن دکمه"),
        variant: {
          type: "select",
          label: "نوع دکمه",
          options: [
            { label: "پیش‌فرض", value: "default" },
            { label: "اطلاعات", value: "info" },
            { label: "موفقیت", value: "success" },
            { label: "هشدار", value: "warning" },
            { label: "خطر", value: "danger" },
          ],
        },
        size: {
          type: "select",
          label: "اندازه",
          options: [
            { label: "خیلی کوچک (XS)", value: "xs" },
            { label: "کوچک (S)", value: "sm" },
            { label: "متوسط (M)", value: "md" },
            { label: "بزرگ (L)", value: "lg" },
            { label: "خیلی بزرگ (XL)", value: "xl" },
          ],
        },
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست", value: "start" },
            { label: "وسط", value: "center" },
            { label: "چپ", value: "end" },
            { label: "تمام‌عرض", value: "justified" },
          ],
        },
        radius: {
          type: "select",
          label: "گردی گوشه‌ها",
          options: [
            { label: "بدون گردی", value: "none" },
            { label: "کم", value: "sm" },
            { label: "متوسط", value: "md" },
            { label: "زیاد", value: "lg" },
            { label: "کاملاً گرد", value: "full" },
          ],
        },
        icon: {
          type: "select",
          label: "آیکون",
          options: [
            { label: "بدون آیکون", value: "none" },
            { label: "فلش رو به چپ", value: "arrow-left" },
            { label: "فلش رو به راست", value: "arrow-right" },
            { label: "سبد خرید", value: "shopping-cart" },
            { label: "تلفن", value: "phone" },
            { label: "جستجو", value: "search" },
            { label: "قلب", value: "heart" },
            { label: "ستاره", value: "star" },
            { label: "تیک", value: "check" },
            { label: "دانلود", value: "download" },
            { label: "لینک خارجی", value: "external-link" },
          ],
        },
        font: fontField,
        weight: weightField,
        textColor: textColorField,
        background: backgroundField,
      },
      defaultProps: {
        textColor: "none",
        variant: "default",
        size: "md",
        align: "center",
        radius: "md",
        icon: "none",
        font: "sans",
        background: "none",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
          background: backgroundOr(data.props.background),
        },
      }),
      render: withTextColor(Button),
    },
    Divider: {
      label: "جداکننده",
      fields: {
        centerText: textField("متن وسط خط"),
        style: {
          type: "select",
          label: "استایل خط",
          options: [
            { label: "خط صاف", value: "solid" },
            { label: "دوخطی", value: "double" },
            { label: "نقطه‌چین", value: "dotted" },
            { label: "خط‌چین", value: "dashed" },
          ],
        },
        weight: {
          type: "select",
          label: "ضخامت خط",
          options: [
            { label: "نازک (۱ پیکسل)", value: "thin" },
            { label: "متوسط (۲ پیکسل)", value: "medium" },
            { label: "ضخیم (۴ پیکسل)", value: "thick" },
          ],
        },
        width: {
          type: "select",
          label: "طول خط",
          options: [
            { label: "۲۵٪", value: 25 },
            { label: "۵۰٪", value: 50 },
            { label: "۷۵٪", value: 75 },
            { label: "۱۰۰٪", value: 100 },
          ],
        },
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست", value: "start" },
            { label: "وسط", value: "center" },
            { label: "چپ", value: "end" },
          ],
        },
        tone: inkField,
        gap: {
          type: "select",
          label: "فاصله بالا و پایین",
          options: [
            { label: "کم", value: "sm" },
            { label: "متوسط", value: "md" },
            { label: "زیاد", value: "lg" },
          ],
        },
        center: {
          type: "select",
          label: "عنصر وسط خط",
          options: [
            { label: "بدون عنصر", value: "none" },
            { label: "متن", value: "text" },
            { label: "آیکون", value: "icon" },
          ],
        },
        icon: {
          type: "select",
          label: "آیکون وسط",
          options: [
            { label: "بدون آیکون", value: "none" },
            { label: "فلش رو به چپ", value: "arrow-left" },
            { label: "فلش رو به راست", value: "arrow-right" },
            { label: "سبد خرید", value: "shopping-cart" },
            { label: "تلفن", value: "phone" },
            { label: "جستجو", value: "search" },
            { label: "قلب", value: "heart" },
            { label: "ستاره", value: "star" },
            { label: "تیک", value: "check" },
            { label: "دانلود", value: "download" },
            { label: "لینک خارجی", value: "external-link" },
          ],
        },
        background: backgroundField,
        font: fontField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        style: "solid",
        weight: "thin",
        width: 100,
        align: "center",
        tone: "zinc",
        gap: "md",
        center: "none",
        icon: "none",
        background: "none",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(Divider),
    },
    Spacer: {
      label: "فاصله‌گذار",
      fields: {
        height: { type: "number", label: "ارتفاع (پیکسل)", min: 0, max: 400 },
      },
      defaultProps: { height: 32 },
      render: Spacer,
    },
    Image: {
      label: "تصویر",
      fields: {
        alt: textField("متن جایگزین (alt)"),
        caption: textField("زیرنویس"),
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست", value: "start" },
            { label: "وسط", value: "center" },
            { label: "چپ", value: "end" },
          ],
        },
        width: {
          type: "select",
          label: "عرض",
          options: [
            { label: "۲۵٪", value: 25 },
            { label: "۵۰٪", value: 50 },
            { label: "۷۵٪", value: 75 },
            { label: "۱۰۰٪", value: 100 },
          ],
        },
        radius: {
          type: "select",
          label: "گردی گوشه‌ها",
          options: [
            { label: "بدون گردی", value: "none" },
            { label: "کم", value: "sm" },
            { label: "متوسط", value: "md" },
            { label: "زیاد", value: "lg" },
            { label: "دایره", value: "full" },
          ],
        },
        objectFit: {
          type: "select",
          label: "نحوه قرارگیری عکس",
          options: [
            { label: "پرکردن کادر (Cover)", value: "cover" },
            { label: "کامل داخل کادر (Contain)", value: "contain" },
            { label: "کشیده (Fill)", value: "fill" },
          ],
        },
        height: {
          type: "select",
          label: "ارتفاع",
          options: [
            { label: "خودکار", value: "auto" },
            { label: "۲۰۰ پیکسل", value: 200 },
            { label: "۳۲۰ پیکسل", value: 320 },
            { label: "۴۸۰ پیکسل", value: 480 },
          ],
        },
        showCaption: booleanField("زیرنویس"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        align: "center",
        width: 100,
        radius: "md",
        objectFit: "cover",
        height: "auto",
        showCaption: false,
        background: "none",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(Image),
    },
    TextEditor: {
      label: "ویرایشگر متن",
      fields: {
        text: textAreaField("متن"),
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست", value: "start" },
            { label: "وسط", value: "center" },
            { label: "چپ", value: "end" },
          ],
        },
        tone: inkTextField,
        size: {
          type: "select",
          label: "اندازه متن",
          options: [
            { label: "کوچک", value: "sm" },
            { label: "معمولی", value: "md" },
            { label: "بزرگ", value: "lg" },
          ],
        },
        font: {
          type: "select",
          label: "فونت",
          options: [
            { label: "معمولی", value: "sans" },
            { label: "تیتر تم", value: "display" },
          ],
        },
        weight: weightField,
        columns: {
          type: "select",
          label: "ستون‌ها",
          options: [
            { label: "یک ستون", value: 1 },
            { label: "دو ستون", value: 2 },
            { label: "سه ستون", value: 3 },
          ],
        },
        gap: {
          type: "select",
          label: "فاصله ستون‌ها",
          options: [
            { label: "کم", value: "sm" },
            { label: "متوسط", value: "md" },
            { label: "زیاد", value: "lg" },
          ],
        },
        background: backgroundField,
      },
      defaultProps: {
        align: "start",
        tone: "zinc",
        size: "md",
        font: "sans",
        columns: 1,
        gap: "md",
        background: "none",
      },
      /** همان دلیل Heading: همهٔ کنترل‌ها `<select>`اند و باید مقدار واقعی داشته باشند. */
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          align: oneOf(data.props.align, ["start", "center", "end"] as const, "start"),
          tone: colorOr(
            data.props.tone,
            ["rose", "sky", "amber", "emerald", "violet", "zinc"] as const,
            "zinc"
          ),
          size: oneOf(data.props.size, ["sm", "md", "lg"] as const, "md"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
          columns: oneOfNumber(data.props.columns, [1, 2, 3] as const, 1),
          gap: oneOf(data.props.gap, ["sm", "md", "lg"] as const, "md"),
          background: backgroundOr(data.props.background),
        },
      }),
      render: TextEditor,
    },
    Icon: {
      label: "آیکون",
      fields: {
        icon: {
          type: "select",
          label: "آیکون",
          options: [
            { label: "ستاره", value: "star" },
            { label: "قلب", value: "heart" },
            { label: "تیک", value: "check" },
            { label: "تلفن", value: "phone" },
            { label: "سبد خرید", value: "shopping-cart" },
            { label: "جستجو", value: "search" },
            { label: "فلش چپ", value: "arrow-left" },
            { label: "فلش راست", value: "arrow-right" },
            { label: "دانلود", value: "download" },
            { label: "لینک خارجی", value: "external-link" },
          ],
        },
        view: {
          type: "radio",
          label: "نمایش",
          options: [
            { label: "پیش‌فرض", value: "default" },
            { label: "پشته‌شده (Stacked)", value: "stacked" },
            { label: "قاب‌دار (Framed)", value: "framed" },
          ],
        },
        shape: {
          type: "select",
          label: "شکل کادر",
          options: [
            { label: "دایره", value: "circle" },
            { label: "مربع", value: "square" },
          ],
        },
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست", value: "start" },
            { label: "وسط", value: "center" },
            { label: "چپ", value: "end" },
          ],
        },
        tone: inkField,
        size: {
          type: "select",
          label: "اندازه",
          options: [
            { label: "XS", value: "xs" },
            { label: "S", value: "sm" },
            { label: "M", value: "md" },
            { label: "L", value: "lg" },
            { label: "XL", value: "xl" },
          ],
        },
        rotate: {
          type: "select",
          label: "چرخش",
          options: [
            { label: "۰ درجه", value: 0 },
            { label: "۴۵ درجه", value: 45 },
            { label: "۹۰ درجه", value: 90 },
            { label: "۱۸۰ درجه", value: 180 },
          ],
        },
        background: backgroundField,
      },
      defaultProps: {
        icon: "star",
        view: "default",
        shape: "circle",
        align: "center",
        tone: "zinc",
        size: "md",
        rotate: 0,
        background: "none",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
        },
      }),
      render: Icon,
    },
    Video: {
      label: "ویدیو",
      fields: {
        aspect: {
          type: "select",
          label: "نسبت ابعاد",
          options: [
            { label: "۱۶:۹ (افقی)", value: "16:9" },
            { label: "۴:۳", value: "4:3" },
            { label: "۱:۱ (مربع)", value: "1:1" },
            { label: "۹:۱۶ (عمودی)", value: "9:16" },
          ],
        },
        autoplay: booleanField("پخش خودکار"),
        muted: booleanField("بی‌صدا"),
        loop: booleanField("تکرار"),
        showControls: booleanField("کنترل‌های پلیر"),
        width: {
          type: "select",
          label: "عرض",
          options: [
            { label: "۲۵٪", value: 25 },
            { label: "۵۰٪", value: 50 },
            { label: "۷۵٪", value: 75 },
            { label: "۱۰۰٪", value: 100 },
          ],
        },
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست", value: "start" },
            { label: "وسط", value: "center" },
            { label: "چپ", value: "end" },
          ],
        },
        background: backgroundField,
      },
      defaultProps: {
        aspect: "16:9",
        autoplay: false,
        muted: false,
        loop: false,
        showControls: true,
        width: 100,
        align: "center",
        background: "none",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
        },
      }),
      render: Video,
    },
    GoogleMaps: {
      label: "نقشه گوگل",
      fields: {
        zoom: {
          type: "number",
          label: "بزرگ‌نمایی (زوم)",
          min: 1,
          max: 20,
        },
        height: {
          type: "number",
          label: "ارتفاع (پیکسل)",
          min: 150,
          max: 800,
        },
        grayscale: booleanField("سیاه‌وسفید"),
        background: backgroundField,
      },
      defaultProps: {
        zoom: 15,
        height: 400,
        grayscale: false,
        background: "none",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
        },
      }),
      render: GoogleMaps,
    },
    RichText: {
      label: "متن آزاد",
      fields: {
        heading: textField("عنوان"),
        body: textAreaField("متن"),
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست‌چین", value: "start" },
            { label: "وسط‌چین", value: "center" },
          ],
        },
        boxed: booleanField("کادر سفید"),
        font: fontField,
        weight: weightField,
        textColor: textColorField,
        background: backgroundField,
      },
      defaultProps: { textColor: "none", align: "start", boxed: true, font: "sans", background: "none" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
          background: backgroundOr(data.props.background),
        },
      }),
      render: withTextColor(RichText),
    },
    HeroSlider: {
      label: "اسلایدر اصلی",
      fields: {
        interval: { type: "number", label: "فاصله چرخش (ثانیه، ۰ = خاموش)", min: 0, max: 20 },
        size: {
          type: "radio",
          label: "اندازه",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
          ],
        },
        radius: radiusPxField,
        showSideCards: booleanField("نمایش کارت‌های کناری"),
        showDots: booleanField("نمایش نقطه‌ها"),
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        interval: 6,
        size: "medium",
        radius: "lg",
        showSideCards: true,
        showDots: true,
        background: "none",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background, data.props.bgCustom),
          radius: radiusOr(data.props.radius, data.props.radiusCustom, "lg"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(HeroSlider),
    },
    CategoryStrip: {
      label: "دسته‌بندی‌ها",
      fields: {
        heading: textField("عنوان بخش"),
        variant: {
          type: "radio",
          label: "نمایش",
          options: [
            { label: "دایره‌ای (نوار بالا)", value: "circles" },
            { label: "کاشی (شبکه‌ای)", value: "tiles" },
          ],
        },
        size: {
          type: "radio",
          label: "اندازه",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
          ],
        },
        gap: gapTightField,
        showTitle: booleanField("نمایش عنوان دسته"),
        radius: radiusPxField,
        background: backgroundField,
        font: sectionFontField,
        weight: sectionWeightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        variant: "circles",
        size: "medium",
        gap: "normal",
        showTitle: true,
        radius: "lg",
        background: "none",
        font: "display",
        weight: "black",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          radius: radiusOr(data.props.radius, data.props.radiusCustom, "lg"),
          gap: gapTightOr(data.props.gap, data.props.gapCustom, "normal"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "display"),
          weight: oneOf(data.props.weight, ["medium", "bold", "black"] as const, "black"),
        },
      }),
      render: withTextColor(CategoryStrip),
    },
    FlashDeals: {
      label: "پیشنهاد لحظه‌ای (شمارش معکوس)",
      fields: {
        heading: textField("عنوان بخش"),
        subtitle: textField("زیرعنوان"),
        limit: limitField(),
        manualProducts: productPickerField(),
        radius: radiusPxField,
        showCountdown: booleanField("نمایش شمارش معکوس"),
        bgTone: bgBrandField,
        showSubtitle: booleanField("نمایش زیرعنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        limit: 10,
        radius: "lg",
        showCountdown: true,
        bgTone: "brand",
        showSubtitle: true,
        showAllLink: true,
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          bgTone: colorOr(data.props.bgTone, BG_BRAND, "brand"),
          radius: radiusOr(data.props.radius, undefined, "lg"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(FlashDeals),
    },
    ProductCarousel: {
      label: "اسلایدر محصولات",
      fields: {
        heading: textField("عنوان بخش"),
        subtitle: textField("زیرعنوان"),
        productGroup: { type: "select", label: "گروه محصولات", options: productSourceOptions },
        manualProducts: productPickerField(),
        limit: limitField(),
        layout: layoutField,
        columns: {
          type: "select",
          label: "تعداد ستون‌ها",
          options: [
            { label: "۲ ستونه", value: 2 },
            { label: "۳ ستونه", value: 3 },
            { label: "۴ ستونه", value: 4 },
          ],
        },
        cardVariant: cardVariantField,
        radius: radiusPxField,
        bgTone: bgWhiteField,
        showSubtitle: booleanField("نمایش زیرعنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
        font: sectionFontField,
        weight: sectionWeightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        productGroup: "bestsellers",
        limit: 12,
        layout: "scroll",
        columns: 4,
        cardVariant: "theme",
        radius: "lg",
        bgTone: "white",
        showSubtitle: true,
        showAllLink: true,
        font: "display",
        weight: "black",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          layout: oneOf(data.props.layout, ["scroll", "grid"] as const, "scroll"),
          columns: oneOfNumber(data.props.columns, [2, 3, 4] as const, 4),
          /*
            هر شش گونه باید این‌جا باشند؛ وگرنه `oneOf` مقدارهای `overlay` و
            `horizontal` را نامعتبر می‌داند و بی‌صدا به `theme` ریست می‌کند.
          */
          cardVariant: oneOf(
            data.props.cardVariant,
            ["theme", "classic", "minimal", "bordered", "overlay", "horizontal"] as const,
            "theme"
          ),
          bgTone: colorOr(data.props.bgTone, BG_WHITE, "white"),
          radius: radiusOr(data.props.radius, undefined, "lg"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "display"),
          weight: oneOf(data.props.weight, ["medium", "bold", "black"] as const, "black"),
        },
      }),
      render: withTextColor(ProductCarousel),
    },
    RankedProducts: {
      label: "رتبه‌بندی پرفروش‌ها",
      fields: {
        heading: textField("عنوان بخش"),
        limit: limitField(),
        manualProducts: productPickerField(),
        radius: radiusPxField,
        bgTone: bgWhiteField,
        showHeading: booleanField("نمایش عنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
        font: sectionFontField,
        weight: sectionWeightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        limit: 12,
        radius: "lg",
        bgTone: "white",
        showHeading: true,
        showAllLink: true,
        font: "display",
        weight: "black",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          bgTone: colorOr(data.props.bgTone, BG_WHITE, "white"),
          radius: radiusOr(data.props.radius, undefined, "lg"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "display"),
          weight: oneOf(data.props.weight, ["medium", "bold", "black"] as const, "black"),
        },
      }),
      render: withTextColor(RankedProducts),
    },
    PromoBanners: {
      label: "بنرهای تبلیغاتی",
      fields: {
        // گزینه‌ها از همان جدول اسلات‌های PromoBanners می‌آیند (منبع واحد)
        bannerGroup: {
          type: "select",
          label: "گروه بنر",
          options: bannerGroupOptions,
        },
        ctaText: textField("متن دکمه"),
        columns: {
          type: "radio",
          label: "ستون‌ها",
          options: [
            { label: "۲", value: 2 },
            { label: "۳", value: 3 },
            { label: "۴", value: 4 },
          ],
        },
        tone: toneField,
        radius: radiusPxField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        bannerGroup: "top_pair",
        columns: 2,
        tone: "amber",
        radius: "lg",
        font: "sans",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
          radius: radiusOr(data.props.radius, undefined, "lg"),
        },
      }),
      render: withTextColor(PromoBanners),
    },
    Hero: {
      label: "بنر اصلی (Hero)",
      fields: {
        title: textField("تیتر"),
        subtitle: textAreaField("زیرتیتر"),
        buttonText: textField("متن دکمه"),
        align: {
          type: "select",
          label: "چینش متن",
          options: [
            { label: "وسط‌چین", value: "center" },
            { label: "راست‌چین", value: "start" },
          ],
        },
        background: backgroundField,
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: { textColor: "none", align: "center", background: "none", font: "sans" },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          background: backgroundOr(data.props.background),
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(Hero),
    },
    Features: {
      label: "مزیت‌ها (Features)",
      fields: {
        heading: textField("عنوان بخش"),
        tone: toneField,
        columns: {
          type: "radio",
          label: "ستون‌ها",
          options: [
            { label: "۲", value: 2 },
            { label: "۳", value: 3 },
            { label: "۴", value: 4 },
          ],
        },
        /**
         * آیتم‌ها آرایه‌اند تا «افزودن آیتم» ممکن باشد؛ ساختار هر آیتم همان
         * ایموجی/عنوان/توضیح فعلی است و آیتم تازه با همین ساختار اضافه می‌شود.
         */
        items: {
          type: "array",
          label: "آیتم‌ها",
          arrayFields: {
            emoji: { type: "text", label: "آیکون (ایموجی)" },
            title: { type: "text", label: "عنوان" },
            text: { type: "textarea", label: "توضیح" },
          },
          defaultItemProps: {
            emoji: "✨",
            title: "مزیت جدید",
            text: "توضیح کوتاه درباره این مزیت",
          },
          getItemSummary: (item: { title?: string }) => item?.title || "آیتم بدون عنوان",
        },
        font: fontField,
        weight: weightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        tone: "zinc",
        columns: 3,
        font: "sans",
        items: [
          { emoji: "🚚", title: "ارسال سریع", text: "سفارش‌ها حداکثر تا ۲۴ ساعت بعد ارسال می‌شوند" },
          { emoji: "🛡️", title: "ضمانت اصالت", text: "تمام کالاها اورجینال و دارای گارانتی معتبر هستند" },
          { emoji: "↩️", title: "بازگشت آسان", text: "تا ۷ روز فرصت دارید سفارش را بدون دلیل پس بدهید" },
        ],
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          font: oneOf(data.props.font, ["sans", "display"] as const, "sans"),
        },
      }),
      render: withTextColor(Features),
    },
    ProductGrid: {
      label: "شبکه محصولات (Product Grid)",
      fields: {
        heading: textField("عنوان بخش"),
        productGroup: { type: "select", label: "گروه محصولات", options: productSourceOptions },
        manualProducts: productPickerField(),
        limit: limitField(),
        layout: layoutField,
        columns: {
          type: "select",
          label: "تعداد ستون‌ها",
          options: [
            { label: "۲ ستونه", value: 2 },
            { label: "۳ ستونه", value: 3 },
            { label: "۴ ستونه", value: 4 },
          ],
        },
        cardVariant: cardVariantField,
        gap: gapTightField,
        bgTone: bgTransparentField,
        showHeading: booleanField("نمایش عنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
        radius: radiusPxField,
        font: sectionFontField,
        weight: sectionWeightField,
        textColor: textColorField,
      },
      defaultProps: {
        textColor: "none",
        productGroup: "newest",
        limit: 8,
        layout: "grid",
        cardVariant: "theme",
        columns: 4,
        gap: "normal",
        bgTone: "transparent",
        radius: "lg",
        showHeading: true,
        showAllLink: true,
        font: "display",
        weight: "black",
      },
      resolveData: (data) => ({
        ...data,
        props: {
          ...data.props,
          /**
           * قالب‌های تم به‌جای `productGroup` پراپ قدیمی `source` را ذخیره می‌کنند
           * (`source: "bestsellers"`) و کامپوننت هم هنوز آن را می‌خواند. اگر این‌جا
           * مستقیم `"newest"` می‌گذاشتیم، «پرفروش‌ترین‌ها» به «جدیدترین‌ها» تبدیل
           * می‌شد؛ پس ترتیب اولویت دقیقاً همان ترتیب خود کامپوننت است.
           */
          productGroup: data.props.productGroup ?? data.props.source ?? "newest",
          gap: gapTightOr(data.props.gap, data.props.gapCustom, "normal"),
          bgTone: colorOr(data.props.bgTone, BG_TRANSPARENT, "transparent", data.props.bgCustom),
          showHeading: boolOr(data.props.showHeading, true),
          showAllLink: boolOr(data.props.showAllLink, true),
          radius: radiusOr(data.props.radius, data.props.radiusCustom, "lg"),
          font: oneOf(data.props.font, ["sans", "display"] as const, "display"),
          weight: oneOf(data.props.weight, ["medium", "bold", "black"] as const, "black"),
          layout: oneOf(data.props.layout, ["grid", "scroll"] as const, "grid"),
          /*
            هر شش گونه باید این‌جا باشند؛ وگرنه `oneOf` مقدارهای `overlay` و
            `horizontal` را نامعتبر می‌داند و بی‌صدا به `theme` ریست می‌کند.
          */
          cardVariant: oneOf(
            data.props.cardVariant,
            ["theme", "classic", "minimal", "bordered", "overlay", "horizontal"] as const,
            "theme"
          ),
        },
      }),
      render: withTextColor(ProductGrid),
    },
  },
};

/**
 * دسته‌بندی بلوک‌ها دیگر به تم فروشگاه وابسته نیست: همهٔ ۴۲ کامپوننت در پنج دستهٔ
 * ثابتِ `categories` فهرست شده‌اند (بنرها، ویترین، دسته‌بندی و خدمات، ابزارهای پایه،
 * صفحات داخلی)، پس Puck هرگز گروه پیش‌فرض «Other» را رندر نمی‌کند.
 *
 * این تابع برای سازگاری با فراخوانی‌های موجود (صفحه‌ساز و تست‌ها) باقی مانده و
 * پیکربندی را بدون تغییر برمی‌گرداند؛ `_themeId` عمداً استفاده نمی‌شود.
 */
export function getPuckConfigForTheme(_themeId: ThemeId = "market"): Config<Props> {
  // همهٔ تم‌ها یک فهرست دسته‌بندی مشترک دارند؛ پارامتر فقط برای سازگاری امضا نگه داشته شده است
  void _themeId;
  return puckConfig;
}
