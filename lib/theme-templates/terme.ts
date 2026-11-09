import type { Data } from "@measured/puck";

/** صفحه اصلی ترمه: ادیتوریال، عکس‌محور و کم‌حرف */
const home: Data = {
  root: { props: { title: "ترمه | پوشاک" } },
  content: [
    {
      type: "SplitHero",
      props: {
        id: "SplitHero-main",
      },
    },
    { type: "Marquee", props: { id: "Marquee-main" } },
    {
      type: "ImageTiles",
      props: {
        id: "ImageTiles-categories",
        shape: "portrait",
        columns: 4,
        gap: "normal",
        showHeading: true,
        showLabel: true,
      },
    },
    {
      type: "Lookbook",
      props: {
        id: "Lookbook-week",
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-new", heading: "تازه‌ها", source: "newest", limit: 8, columns: 4 } },
    {
      type: "TextColumns",
      props: {
        id: "TextColumns-promises",
        align: "start",
        tone: "zinc",
        columns: 4,
        gap: "normal",
        showHeading: true,
        items: [
          { title: "ارسال رایگان", text: "برای سفارش‌های بالای ۳ میلیون تومان" },
          { title: "۱۴ روز تعویض", text: "بدون پرسش، با برچسب سالم" },
          { title: "پارچه‌های طبیعی", text: "پشم، کتان و ابریشم مرغوب" },
          { title: "مشاوره سایز", text: "در گفتگوی آنلاین، هر روز" },
        ],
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
        showPriceChart: false,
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
      props: { id: "ProductListing-main", showCategoryChips: false, columns: 3 },
    },
  ],
};

const cart: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", showHeading: true } }],
};

export const termeTemplates: Record<string, Data> = { home, product, category, cart };
