import type { Data } from "@measured/puck";

/** صفحه اصلی گلبرگ: بنر طاقی، دسته‌های دایره‌ای، انتخاب نوع پوست و پرفروش‌ها */
const home: Data = {
  root: { props: { title: "گلبرگ | آرایشی و مراقبت پوست" } },
  content: [
    {
      type: "ArchHero",
      props: {
        id: "ArchHero-main",
      },
    },
    {
      type: "ImageTiles",
      props: {
        id: "ImageTiles-categories",
        shape: "circle",
        columns: 6,
        gap: "normal",
        showHeading: false,
        showLabel: true,
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-best", heading: "محبوب‌ترین‌ها", source: "bestsellers", limit: 4, columns: 4 } },
    {
      type: "SkinFinder",
      props: {
        id: "SkinFinder-main",
      },
    },
    {
      type: "Lookbook",
      props: {
        id: "Lookbook-ritual",
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-makeup", heading: "آرایش", source: "category:lips", limit: 4, columns: 4 } },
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
          { title: "ضمانت اصالت", text: "مستقیم از نمایندگی رسمی" },
          { title: "۲ نمونه رایگان", text: "به انتخاب خودت در هر سفارش" },
          { title: "ارسال رایگان", text: "برای خریدهای بالای ۱٫۵ میلیون" },
          { title: "مشاوره پوست", text: "رایگان در گفتگوی آنلاین" },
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
      props: { id: "ProductListing-main", showCategoryChips: true, columns: 4 },
    },
  ],
};

const cart: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", showHeading: true } }],
};

export const golbargTemplates: Record<string, Data> = { home, product, category, cart };
