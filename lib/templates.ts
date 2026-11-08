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
        installments: 4,
        guaranteeText: "۷ روز ضمانت بازگشت کالا در صورت انصراف یا ایراد فنی",
        deliveryText: "ارسال سریع؛ سفارش امروز، تحویل فردا",
      },
    },
    {
      type: "ServiceBar",
      props: {
        id: "ServiceBar-product",
        items: [
          { icon: "truck", title: "ارسال سریع برای فردا" },
          { icon: "card", title: "خرید اقساطی با اسنپ‌پی" },
          { icon: "return", title: "۷ روز ضمانت بازگشت کالا" },
          { icon: "badge", title: "ضمانت اصل بودن کالا" },
          { icon: "support", title: "پشتیبانی سریع" },
        ],
      },
    },
    {
      type: "ProductDetailsTabs",
      props: {
        id: "ProductDetailsTabs-main",
        descriptionTitle: "معرفی محصول",
        specsTitle: "مشخصات فنی",
        reviewsTitle: "دیدگاه‌ها",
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
        emptyTitle: "کالایی با این مشخصات پیدا نشد",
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
        heading: "علاقه‌مندی‌ها",
        emptyText: "هنوز کالایی را به علاقه‌مندی‌ها اضافه نکرده‌اید.",
      },
    },
  ],
};

const compareTemplate: Data = {
  root: { props: { title: "مقایسه کالاها" } },
  content: [{ type: "CompareTable", props: { id: "CompareTable-main", heading: "مقایسه کالاها" } }],
};

const cartTemplate: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", heading: "سبد خرید", emptyText: "سبد خرید شما خالی است" } }],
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

const sharedTemplates: Record<string, Data> = {
  product: productTemplate,
  category: listingTemplate,
  favorites: favoritesTemplate,
  compare: compareTemplate,
  cart: cartTemplate,
};

const shopTemplates: Record<string, Record<string, Data>> = {
  mosalas: { home: mosalasHome },
};

/** themeId: تمی که ادمین انتخاب کرده؛ بدون آن تم پیش‌فرض فروشگاه */
export function getDefaultPage(shopIdOrSlug: string, pageId: string, themeId?: ThemeId): Data | null {
  const shop = resolveShop(shopIdOrSlug);
  if (!shop) return null;
  // ترتیب: چیدمان اختصاصی فروشگاه، بعد چیدمان تم، بعد قالب مشترک
  return shopTemplates[shop.slug]?.[pageId] ?? themeTemplates[themeId ?? shop.themeId]?.[pageId] ?? sharedTemplates[pageId] ?? null;
}
