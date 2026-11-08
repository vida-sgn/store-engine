import type { Data } from "@measured/puck";

const IMG = "/demo/golbarg";

/** صفحه اصلی گلبرگ: بنر طاقی، دسته‌های دایره‌ای، انتخاب نوع پوست و پرفروش‌ها */
const home: Data = {
  root: { props: { title: "گلبرگ | آرایشی و مراقبت پوست" } },
  content: [
    {
      type: "ArchHero",
      props: {
        id: "ArchHero-main",
        image: `${IMG}/model.jpg`,
        eyebrow: "روتین پاییزه",
        title: "پوستی که نفس می‌کشد",
        text: "سرم‌های آبرسان، کرم‌های غنی و ضدآفتاب‌های سبک برای روزهای سرد؛ با ۲ نمونه رایگان در هر سفارش.",
        ctaText: "خرید مراقبت پوست",
        link: "category/skincare",
        secondaryText: "پرفروش‌ها",
        secondaryLink: "category/all?sort=bestsellers",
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
        heading: "پوستت چه نوعی است؟",
        text: "نوع پوستت را انتخاب کن تا محصولاتی را ببینی که برای همان ساخته شده‌اند.",
        options: [
          { label: "خشک", hint: "کشیدگی و پوسته‌پوسته شدن", query: "پوست خشک" },
          { label: "حساس", hint: "قرمزی و سوزش", query: "بدون عطر" },
          { label: "لک‌دار", hint: "رنگ ناهمگون", query: "ضدلک" },
          { label: "همه پوست‌ها", hint: "مراقبت روزانه", query: "همه پوست‌ها" },
        ],
      },
    },
    {
      type: "Lookbook",
      props: {
        id: "Lookbook-ritual",
        image: `${IMG}/flatlay.jpg`,
        eyebrow: "آیین شبانه",
        title: "سه قدم تا پوست آرام",
        text: "شست‌وشوی ملایم، چند قطره سرم آبرسان و لایه‌ای از کرم غنی؛ ساده‌ترین روتین برای بیدار شدن با پوستی نرم.",
        productIds: "1,3",
        ctaText: "دیدن همه محصولات مراقبت",
        link: "category/skincare",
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
        installments: 4,
        guaranteeText: "ضمانت اصالت کالا",
        deliveryText: "۲ نمونه رایگان به انتخاب شما همراه سفارش",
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
      props: { id: "ProductListing-main", showCategoryChips: true, columns: 4, emptyTitle: "محصولی با این مشخصات پیدا نشد" },
    },
  ],
};

const cart: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", heading: "سبد خرید", emptyText: "سبد خرید شما خالی است" } }],
};

export const golbargTemplates: Record<string, Data> = { home, product, category, cart };
