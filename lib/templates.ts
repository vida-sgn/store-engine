import type { Data } from "@measured/puck";
import { getProductDetails } from "./product-details";
import { resolveShop } from "./shops";
import { themeTemplates } from "./theme-templates";
import type { ThemeId } from "./themes";

const IMG = "https://mosalasmarket.com/upload/image/";

/** حداکثر زمان پخش ویدئو در استوری؛ ویدئوی کامل در صفحه محصول است */
const STORY_VIDEO_SECONDS = 30;

/**
 * استوری از روی یک کالای واقعی: اول ویدئوی آپارات خودش (اگر دارد)، بعد چند تصویر گالری،
 * و روی اسلاید آخر دکمه رفتن به صفحه کالا.
 */
function productStory(productId: number, title: string, caption: string) {
  const details = getProductDetails(productId);
  const images = details?.images ?? [];
  const link = `product/${productId}`;
  const slides = [
    ...(details?.videos ?? []).slice(0, 1).map((video) => ({
      image: video.poster,
      videoHash: video.hash,
      duration: Math.min(video.duration || STORY_VIDEO_SECONDS, STORY_VIDEO_SECONDS),
      caption: video.title,
      link,
      linkText: "مشاهده و خرید",
    })),
    ...images.slice(0, 3).map((image, i, list) => ({
      image,
      videoHash: "",
      duration: 5,
      caption: i === list.length - 1 ? caption : "",
      link: i === list.length - 1 ? link : "",
      linkText: "مشاهده و خرید",
    })),
  ];
  return { title, cover: images[0] ?? "", slides };
}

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
        stories: [
          productStory(177, "ماساژور تفنگی", "ماساژور تفنگی بلوآیدیا BLD326؛ ۸ سطح سرعت و ۴ سری ماساژ"),
          productStory(173, "بخور سرد ماتسو", "هوای مرطوب برای خواب راحت در فصل سرما"),
          productStory(160, "جت فن شارژی", "خشک‌کردن، گردگیری و باد کردن با یک دستگاه"),
          productStory(102, "پنل LED هوشمند", "نورپردازی RGB با کنترل موبایل"),
          productStory(154, "مخلوط‌کن جیپاس", "مخلوط‌کن و آسیاب ۲ در ۱ برای آشپزخانه"),
          productStory(151, "کلاه میگرن", "کلاه تسکین سردرد و میگرن RELIFE HAT"),
          productStory(144, "مسواک برقی", "مسواک برقی سونیک Ex9 با سری اضافه"),
          productStory(165, "غذاساز سیلورکرست", "خردکن و غذاساز ۶ کاره با موتور ۳۰۰۰ وات"),
        ],
      },
    },
    {
      type: "HeroSlider",
      props: {
        id: "HeroSlider-main",
        interval: 6,
        slides: [
          {
            layout: "product",
            title: "پنل‌های LED هوشمند",
            subtitle: "نورپردازی RGB با کنترل موبایل؛ برای اتاق گیم، استودیو و دکور خانه",
            buttonText: "مشاهده پنل‌ها",
            link: "category/lighting",
            image: `${IMG}2025/1756164175.webp`,
            tone: "violet",
          },
          {
            layout: "banner",
            title: "زیبایی به سبک خودت",
            subtitle: "",
            buttonText: "",
            link: "category/personal",
            image: `${IMG}2024/1724627816.webp`,
            tone: "zinc",
          },
          {
            layout: "product",
            title: "سرما که رسید، آماده‌اید؟",
            subtitle: "بخاری و اجاق دوکاره، کتری برقی و هر چیزی برای زمستانی گرم",
            buttonText: "خرید سرمایشی و گرمایشی",
            link: "category/climate",
            image: `${IMG}2025/1739442895.webp`,
            tone: "amber",
          },
          {
            layout: "product",
            title: "ماساژور تفنگی بلوآیدیا",
            subtitle: "۸ سطح سرعت، ۴ سری ماساژ و شارژ Type-C؛ ریکاوری بعد از ورزش",
            buttonText: "مشاهده محصول",
            link: "product/177",
            image: `${IMG}2026/1791229070.webp`,
            tone: "sky",
          },
        ],
        sideCards: [
          {
            title: "بخور سرد ماتسو",
            subtitle: "هوای مرطوب برای خواب راحت",
            link: "category/health",
            image: `${IMG}2026/1789245170.webp`,
            tone: "emerald",
          },
          {
            title: "بوکس موزیکال",
            subtitle: "۱۰٪ تخفیف ویژه",
            link: "product/178",
            image: `${IMG}2026/1791380298.webp`,
            tone: "rose",
          },
        ],
      },
    },
    {
      type: "CategoryStrip",
      props: { id: "CategoryStrip-top", heading: "دسته‌بندی کالاها", variant: "circles" },
    },
    {
      type: "FlashDeals",
      props: {
        id: "FlashDeals-main",
        heading: "پیشنهاد لحظه‌ای",
        subtitle: "تخفیف‌های امروز را از دست ندهید",
        limit: 10,
      },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-bestsellers",
        heading: "پرفروش‌ترین محصولات",
        subtitle: "انتخاب بیشتر مشتری‌های مثلث مارکت",
        source: "bestsellers",
        limit: 12,
      },
    },
    {
      type: "PromoBanners",
      props: {
        id: "PromoBanners-mid",
        items: [
          {
            title: "جت‌فن شارژی همه‌کاره",
            subtitle: "خشک‌کردن، گردگیری و باد کردن",
            link: "product/73",
            image: `${IMG}2025/1751732236.webp`,
            tone: "sky",
          },
          {
            title: "آشپزخانه‌ای سریع‌تر",
            subtitle: "مخلوط‌کن، غذاساز و کتری برقی",
            link: "category/kitchen",
            image: `${IMG}2026/1780338192.webp`,
            tone: "amber",
          },
        ],
      },
    },
    {
      type: "RankedProducts",
      props: { id: "RankedProducts-main", heading: "پرفروش‌ترین کالاها", limit: 12 },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-lighting",
        heading: "دنیای نور و روشنایی",
        subtitle: "پنل‌های هوشمند، چراغ‌های شارژی و خورشیدی",
        source: "category:lighting",
        limit: 10,
      },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-health",
        heading: "سلامت و مراقبت پوست",
        subtitle: "بخور سرد، میکرودرم و تنس عضلانی",
        source: "category:health",
        limit: 10,
      },
    },
    {
      type: "ProductCarousel",
      props: {
        id: "ProductCarousel-newest",
        heading: "تازه‌های مثلث مارکت",
        subtitle: "",
        source: "newest",
        limit: 12,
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
      props: { id: "RelatedProducts-main", heading: "کالاهای مشابه", limit: 12 },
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
