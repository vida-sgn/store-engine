import type { Data } from "@measured/puck";

const IMG = "/demo/sabzineh";

/** صفحه اصلی سبزینه: جستجومحور، دسته‌های کاشی‌ای، تخفیف‌ها و بسته‌های آماده */
const home: Data = {
  root: { props: { title: "سبزینه | سوپرمارکت آنلاین" } },
  content: [
    {
      type: "PhotoHero",
      props: {
        id: "PhotoHero-main",
        image: `${IMG}/veg-hero.jpg`,
        badge: "زودترین ارسال: امروز ۱۸ تا ۲۰",
        title: "تازه از میدان، تا در خانه",
        text: "میوه و سبزی هر روز صبح انتخاب می‌شود؛ شما فقط بازه دوساعته ارسال را انتخاب کنید.",
        searchPlaceholder: "مثلاً سیب، شیر، نان تست…",
      },
    },
    {
      type: "ImageTiles",
      props: {
        id: "ImageTiles-categories",
        shape: "square",
        columns: 8,
        gap: "normal",
        showHeading: false,
        showLabel: true,
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-deals", heading: "تخفیف‌های امروز", source: "discounted", limit: 4, columns: 4 } },
    {
      type: "BundleCard",
      props: {
        id: "BundleCard-breakfast",
        image: `${IMG}/bread.jpg`,
        title: "بسته صبحانه",
        text: "نان تست، پنیر، شیر و تخم‌مرغ؛ هر چه برای یک صبحانه کامل خانوادگی لازم دارید، با یک دکمه.",
        productIds: "5,6,3,4",
        ctaText: "افزودن همه به سبد",
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-best", heading: "پرخریدترین‌ها", source: "bestsellers", limit: 8, columns: 4 } },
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
          { title: "تحویل دوساعته", text: "هر روز از ۱۰ صبح تا ۱۰ شب" },
          { title: "تضمین تازگی", text: "راضی نبودید، پول برمی‌گردد" },
          { title: "ارسال رایگان", text: "برای سفارش‌های بالای ۵۰۰ هزار" },
          { title: "جایگزین به انتخاب شما", text: "اگر کالایی تمام شد" },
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
        showVideos: false,
        showPriceChart: false,
        showConsult: false,
        showPriceRequest: false,
        installments: 1,
        guaranteeText: "تضمین تازگی؛ اگر راضی نبودید پولتان را برمی‌گردانیم",
        deliveryText: "زودترین ارسال: امروز ساعت ۱۸ تا ۲۰",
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
      props: { id: "ProductListing-main", showCategoryChips: true, columns: 4, emptyTitle: "کالایی با این مشخصات پیدا نشد" },
    },
  ],
};

const cart: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", heading: "سبد خرید", emptyText: "سبد خرید شما خالی است" } }],
};

export const sabzinehTemplates: Record<string, Data> = { home, product, category, cart };
