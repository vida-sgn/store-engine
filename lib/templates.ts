import type { Data } from "@measured/puck";
import { resolveShop } from "./shops";
import { themeTemplates } from "./theme-templates";
import type { ThemeId } from "./themes";

/**
 * چیدمان پیش‌فرض صفحه اصلی مثلث مارکت.
 * تا وقتی ادمین چیزی منتشر نکرده، ویتترین و صفحه‌ساز از همین شروع می‌کنند.
 */
const mosalasHome: Data = {
  root: { props: { title: "فروشگاه اینترنتی مثلث مارکت" } },
  content: [
    {
      type: "Stories",
      props: {
        id: "Stories-top",
        size: "medium",
        ringTone: "rose",
        shape: "circle",
        gap: "normal",
        showTitle: true,
      },
    },
    {
      type: "HeroSlider",
      props: {
        id: "HeroSlider-main",
        interval: 6,
        size: "medium",
        radius: "lg",
        showSideCards: true,
        showDots: true,
      },
    },
    {
      type: "CategoryStrip",
      props: {
        id: "CategoryStrip-top",
        variant: "circles",
        size: "medium",
        gap: "normal",
        showTitle: true,
        radius: "lg",
      },
    },
    {
      type: "FlashDeals",
      props: {
        id: "FlashDeals-main",
        limit: 10,
        radius: "lg",
        showCountdown: true,
        bgTone: "brand",
        showSubtitle: true,
        showAllLink: true,
      },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-bestsellers",
        productGroup: "bestsellers",
        limit: 12,
        radius: "lg",
        bgTone: "white",
        showSubtitle: true,
        showAllLink: true,
      },
    },
    {
      type: "PromoBanners",
      props: {
        id: "PromoBanners-mid",
        bannerGroup: "top_pair",
        columns: 2,
        tone: "amber",
        radius: "lg",
      },
    },
    {
      type: "RankedProducts",
      props: {
        id: "RankedProducts-main",
        limit: 12,
        radius: "lg",
        bgTone: "white",
        showHeading: true,
        showAllLink: true,
      },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-lighting",
        productGroup: "category:lighting",
        limit: 10,
        radius: "lg",
        bgTone: "white",
        showSubtitle: true,
        showAllLink: true,
      },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-health",
        productGroup: "category:health",
        limit: 10,
        radius: "lg",
        bgTone: "white",
        showSubtitle: true,
        showAllLink: true,
      },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-newest",
        productGroup: "newest",
        limit: 12,
        radius: "lg",
        bgTone: "white",
        showSubtitle: true,
        showAllLink: true,
      },
    },
  ],
};

/**
 * props ریشهٔ صفحه. تایپ پیش‌فرض Puck برای ریشه فقط `title` را می‌شناسد، ولی
 * فیلدهای صفحه (عرض صفحه، فاصلهٔ بخش‌ها) در `config.root.fields` تعریف شده‌اند و
 * در داده ذخیره می‌شوند؛ این تابع آن‌ها را بدون شکستن تایپ عبور می‌دهد.
 */
const rootProps = (props: Record<string, unknown>) => props as unknown as Data["root"]["props"];

/**
 * صفحه اصلی «فروشگاه نمونه» (Shop 1) — Round O.
 *
 * دادهٔ ذخیره‌شدهٔ این فروشگاه یک صفحهٔ آزمایشی بود (یک FavoritesList سبز نئونی
 * خالی + CartPage خالی) و ویتترین به‌جای صفحهٔ اصلی یک جعبهٔ خالی نشان می‌داد.
 * این قالب، هم به‌عنوان fallback پیش‌فرض فروشگاه ثبت می‌شود و هم در
 * `.data/pages/demo-home.json` نوشته می‌شود تا بیلدر و ویتترین یک چیدمان کامل
 * و هم‌رنگ ببینند: بنر اصلی، نوار خدمات، دسته‌بندی‌ها، پیشنهاد لحظه‌ای، شبکه
 * محصولات، بنرهای تبلیغاتی، پرفروش‌ها و تعهدهای فروشگاه.
 */
const demoHome: Data = {
  root: { props: rootProps({ title: "فروشگاه نمونه | خرید آنلاین", pageWidth: "1280", sectionSpacing: 20 }) },
  content: [
    {
      type: "HeroSlider",
      props: {
        id: "HeroSlider-demo",
        interval: 6,
        size: "medium",
        radius: "lg",
        showSideCards: true,
        showDots: true,
      },
    },
    {
      type: "ServiceBar",
      props: {
        id: "ServiceBar-demo",
        iconSize: "medium",
        gap: "normal",
        bgTone: "white",
        radius: "lg",
        // showTitle در این بلاک متنِ هر تعهد را نشان می‌دهد (نه تیتر بخش)
        showTitle: true,
      },
    },
    {
      type: "CategoryStrip",
      props: {
        id: "CategoryStrip-demo",
        variant: "circles",
        size: "medium",
        gap: "normal",
        showTitle: true,
        radius: "lg",
      },
    },
    {
      type: "FlashDeals",
      props: {
        id: "FlashDeals-demo",
        limit: 10,
        radius: "lg",
        showCountdown: true,
        bgTone: "brand",
        showSubtitle: true,
        showAllLink: true,
      },
    },
    {
      type: "ProductGrid",
      props: {
        id: "ProductGrid-demo",
        heading: "تازه‌ترین‌ها",
        productGroup: "newest",
        limit: 8,
        layout: "grid",
        columns: 4,
        gap: "normal",
        bgTone: "white",
        showHeading: true,
        showAllLink: true,
        radius: "lg",
      },
    },
    {
      type: "PromoBanners",
      props: {
        id: "PromoBanners-demo",
        bannerGroup: "top_pair",
        columns: 2,
        tone: "amber",
        radius: "lg",
      },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-demo",
        productGroup: "bestsellers",
        limit: 12,
        layout: "scroll",
        columns: 4,
        radius: "lg",
        bgTone: "white",
        showSubtitle: true,
        showAllLink: true,
      },
    },
    {
      type: "RankedProducts",
      props: {
        id: "RankedProducts-demo",
        limit: 12,
        radius: "lg",
        bgTone: "white",
        showHeading: true,
        showAllLink: true,
      },
    },
    {
      type: "Hero",
      props: {
        id: "Hero-demo",
        title: "امروز هم چیزهای خوب دارد",
        subtitle: "ارسال سریع، ضمانت اصالت و ۷ روز مهلت بازگشت — پیشنهادهای تازه هر روز به‌روز می‌شوند.",
        buttonText: "دیدن پیشنهادها",
        align: "center",
        background: "none",
        font: "display",
        weight: "black",
      },
    },
    {
      type: "TextColumns",
      props: {
        id: "TextColumns-demo",
        align: "start",
        tone: "zinc",
        columns: 4,
        gap: "normal",
        showHeading: true,
        items: [
          { title: "ارسال سریع", text: "تحویل ۲۴ ساعته در تهران و ۴۸ ساعته در شهرستان" },
          { title: "ضمانت اصالت", text: "همهٔ کالاها اورجینال و دارای گارانتی رسمی" },
          { title: "۷ روز بازگشت", text: "اگر نپسندیدید، بدون پرسش مرجوع کنید" },
          { title: "پشتیبانی واقعی", text: "گفتگوی آنلاین با کارشناس، هر روز ۹ تا ۲۱" },
        ],
      },
    },
  ],
};

/** قالب صفحه محصول؛ یک بار طراحی می‌شود و برای همه محصولات با داده خودشان رندر می‌شود */
const productTemplate: Data = {
  root: { props: { title: "صفحه محصول" } },
  content: [
    {
      type: "ProductMain",
      props: {
        id: "ProductMain-main",
        showThumbnails: true,
        showHighlights: true,
        showVideos: true,
        showPriceChart: true,
        showConsult: true,
        showPriceRequest: true,
      },
    },
    {
      type: "ServiceBar",
      props: {
        id: "ServiceBar-product",
        iconSize: "medium",
        gap: "normal",
        bgTone: "white",
        radius: "lg",
        showTitle: true,
      },
    },
    {
      type: "ProductDetailsTabs",
      props: {
        id: "ProductDetailsTabs-main",
        showReviews: true,
        collapseDescription: true,
      },
    },
    {
      type: "RelatedProducts",
      props: {
        id: "RelatedProducts-main",
        limit: 12,
        radius: "lg",
        bgTone: "surface",
        showHeading: true,
        showAllLink: true,
      },
    },
  ],
};

/** قالب صفحه دسته‌بندی و جستجو */
const listingTemplate: Data = {
  root: { props: { title: "دسته‌بندی کالاها" } },
  content: [
    {
      type: "ProductListing",
      props: {
        id: "ProductListing-main",
        showCategoryChips: true,
        columns: 5,
      },
    },
  ],
};

const favoritesTemplate: Data = {
  root: { props: { title: "علاقه‌مندی‌ها" } },
  content: [
    {
      type: "FavoritesList",
      props: {
        id: "FavoritesList-main",
        showHeading: true,
      },
    },
  ],
};

const compareTemplate: Data = {
  root: { props: { title: "مقایسه کالاها" } },
  content: [{ type: "CompareTable", props: { id: "CompareTable-main", showHeading: true } }],
};

const cartTemplate: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", showHeading: true } }],
};

/** صفحه‌های قالبی: آدرس‌های داینامیک که چیدمانشان از یک صفحه مشترک در صفحه‌ساز می‌آید */
export const templatePages = [
  { id: "home", label: "صفحه اصلی" },
  { id: "product", label: "صفحه محصول" },
  { id: "category", label: "دسته‌بندی و جستجو" },
  { id: "favorites", label: "علاقه‌مندی‌ها" },
  { id: "compare", label: "مقایسه کالاها" },
  { id: "cart", label: "سبد خرید" },
] as const;

/**
 * صفحه اصلی شروع برای فروشگاه تازه‌ای که هنوز چیزی در صفحه‌ساز منتشر نکرده است: یک بنر
 * خوش‌آمد، جدیدترین محصولات (با افزودن اولین محصول پر می‌شود) و نوار خدمات.
 */
const starterHome: Data = {
  root: { props: { title: "صفحه اصلی" } },
  content: [
    {
      type: "Hero",
      props: {
        id: "Hero-starter",
        title: "به فروشگاه ما خوش آمدید",
        subtitle: "این متن و همه بخش‌های صفحه را از «صفحه‌ساز» در پنل مدیریت تغییر دهید.",
        buttonText: "مشاهده محصولات",
        buttonLink: "category/all",
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-starter" } },
    { type: "ServiceBar", props: { id: "ServiceBar-starter" } },
  ],
};

const sharedTemplates: Record<string, Data> = {
  home: starterHome,
  product: productTemplate,
  category: listingTemplate,
  favorites: favoritesTemplate,
  compare: compareTemplate,
  cart: cartTemplate,
};

const shopTemplates: Record<string, Record<string, Data>> = {
  mosalas: { home: mosalasHome },
  // فروشگاه نمونه (id=1) صفحه اصلی اختصاصی دارد؛ اگر دادهٔ ذخیره‌شده پاک شود هم
  // ویتترین همین چیدمان کامل را نشان می‌دهد (نه یک صفحهٔ خالی).
  demo: { home: demoHome },
};

/** themeId: تمی که ادمین انتخاب کرده؛ بدون آن تم پیش‌فرض فروشگاه */
export function getDefaultPage(shopIdOrSlug: string, pageId: string, themeId?: ThemeId): Data | null {
  const shop = resolveShop(shopIdOrSlug);
  if (!shop) return null;
  // ترتیب: چیدمان اختصاصی فروشگاه، بعد چیدمان تم، بعد قالب مشترک
  return shopTemplates[shop.slug]?.[pageId] ?? themeTemplates[themeId ?? shop.themeId]?.[pageId] ?? sharedTemplates[pageId] ?? null;
}
