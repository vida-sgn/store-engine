import type { Data } from "@measured/puck";

const IMG = "/demo/terme";

/** صفحه اصلی ترمه: ادیتوریال، عکس‌محور و کم‌حرف */
const home: Data = {
  root: { props: { title: "ترمه | پوشاک" } },
  content: [
    {
      type: "SplitHero",
      props: {
        id: "SplitHero-main",
        panels: [
          { image: `${IMG}/hero-coat.jpg`, eyebrow: "کالکشن پاییز ۱۴۰۵", title: "گرمای بی‌صدا", ctaText: "خرید زنانه", link: "category/women", outline: false },
          { image: `${IMG}/suit.jpg`, eyebrow: "دوخت دقیق", title: "خط‌های تمیز", ctaText: "خرید مردانه", link: "category/men", outline: true },
        ],
      },
    },
    { type: "Marquee", props: { id: "Marquee-main", text: "مجموعه پاییزه · بافت‌های دست‌دوز · پالتوهای پشمی · ارسال رایگان بالای ۳ میلیون" } },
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
        image: `${IMG}/jacket.jpg`,
        eyebrow: "لوک هفته",
        title: "لایه‌لایه برای روزهای سرد",
        text: "یک کت پشمی خوش‌دوخت، بافت نرم زیرش و کیفی که همه‌جا همراهت می‌آید. ترکیبی ساده که هیچ‌وقت از مد نمی‌افتد.",
        productIds: "2,9",
        ctaText: "خرید این استایل",
        link: "category/coats",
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
        installments: 4,
        guaranteeText: "۱۴ روز مهلت تعویض و بازگشت",
        deliveryText: "ارسال رایگان بالای ۳ میلیون تومان",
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
      props: { id: "ProductListing-main", showCategoryChips: false, columns: 3, emptyTitle: "کالایی با این مشخصات پیدا نشد" },
    },
  ],
};

const cart: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", heading: "سبد خرید", emptyText: "سبد خرید شما خالی است" } }],
};

export const termeTemplates: Record<string, Data> = { home, product, category, cart };
