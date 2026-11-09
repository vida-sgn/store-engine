import type { Data } from "@measured/puck";

/** صفحه اصلی پیکسل: کاشی‌ای و تیره، با پیشنهادهای زمان‌دار و راهنمای خرید */
const home: Data = {
  root: { props: { title: "پیکسل | گجت و کالای دیجیتال" } },
  content: [
    {
      type: "BentoHero",
      props: {
        id: "BentoHero-main",
      },
    },
    { type: "DealsRail", props: { id: "DealsRail-today", limit: 8 } },
    {
      type: "ImageTiles",
      props: {
        id: "ImageTiles-categories",
        shape: "square",
        columns: 6,
        gap: "normal",
        showHeading: false,
        showLabel: true,
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-best", heading: "پرفروش‌های هفته", source: "bestsellers", limit: 8, columns: 4 } },
    {
      type: "FeatureBanner",
      props: {
        id: "FeatureBanner-watch",
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-new", heading: "تازه‌ترین گجت‌ها", source: "newest", limit: 4, columns: 4 } },
    {
      type: "ArticleCards",
      props: {
        id: "ArticleCards-guides",
      },
    },
  ],
};

const product: Data = {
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
        showPriceRequest: false,
      },
    },
    {
      type: "RelatedProducts",
      props: {
        id: "RelatedProducts-main",
        limit: 8,
        radius: "lg",
        bgTone: "surface",
        showHeading: true,
        showAllLink: true,
      },
    },
  ],
};

const category: Data = {
  root: { props: { title: "دسته‌بندی کالاها" } },
  content: [
    {
      type: "ProductListing",
      props: { id: "ProductListing-main", showCategoryChips: false, columns: 4 },
    },
  ],
};

const cart: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", showHeading: true } }],
};

export const pixelTemplates: Record<string, Data> = { home, product, category, cart };
