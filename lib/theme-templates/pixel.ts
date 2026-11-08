import type { Data } from "@measured/puck";

const IMG = "/demo/pixel";

/** صفحه اصلی پیکسل: کاشی‌ای و تیره، با پیشنهادهای زمان‌دار و راهنمای خرید */
const home: Data = {
  root: { props: { title: "پیکسل | گجت و کالای دیجیتال" } },
  content: [
    {
      type: "BentoHero",
      props: {
        id: "BentoHero-main",
        tiles: [
          {
            image: `${IMG}/headphones2.jpg`,
            eyebrow: "تازه رسید",
            title: "سکوت، وقتی خودت بخواهی",
            text: "هدفون بی‌سیم با حذف نویز فعال، حالت شفافیت صدا و شارژ Type-C؛ همراه گارانتی ۱۸ ماهه.",
            ctaText: "مشاهده و خرید",
            link: "product/2",
          },
          { image: `${IMG}/phone.jpg`, eyebrow: "5G", title: "موبایل", text: "", ctaText: "دیدن مدل‌ها", link: "category/phones" },
          { image: `${IMG}/watch.jpg`, eyebrow: "سلامتی", title: "ساعت هوشمند", text: "", ctaText: "دیدن مدل‌ها", link: "category/wearables" },
          { image: `${IMG}/controller.jpg`, eyebrow: "گیمینگ", title: "دسته و لوازم بازی", text: "", ctaText: "دیدن مدل‌ها", link: "category/gaming" },
          { image: `${IMG}/laptop.jpg`, eyebrow: "کار و تحصیل", title: "لپ‌تاپ", text: "", ctaText: "دیدن مدل‌ها", link: "category/laptops" },
        ],
      },
    },
    { type: "DealsRail", props: { id: "DealsRail-today", heading: "پیشنهادهای امروز", limit: 8 } },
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
        image: `${IMG}/watch.jpg`,
        eyebrow: "معرفی ویژه",
        title: "ساعت هوشمند ورزشی؛ مربی روی مچ دست",
        points: "ضربان‌سنج دائمی\nردیابی خواب\nمقاوم در برابر آب\nگارانتی ۱۸ ماهه",
        ctaText: "مشاهده و خرید",
        link: "product/5",
      },
    },
    { type: "ProductGrid", props: { id: "ProductGrid-new", heading: "تازه‌ترین گجت‌ها", source: "newest", limit: 4, columns: 4 } },
    {
      type: "ArticleCards",
      props: {
        id: "ArticleCards-guides",
        heading: "راهنمای خرید",
        items: [
          { image: `${IMG}/earbuds.jpg`, tag: "صدا", title: "هندزفری بی‌سیم بخریم یا هدفون روگوشی؟", link: "category/audio" },
          { image: `${IMG}/powerbank.jpg`, tag: "شارژ", title: "ظرفیت پاوربانک را چطور انتخاب کنیم؟", link: "category/power" },
          { image: `${IMG}/phone-hand.jpg`, tag: "موبایل", title: "۵ نکته مهم پیش از خرید گوشی پرچم‌دار", link: "category/phones" },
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
        showPriceChart: true,
        showConsult: true,
        showPriceRequest: false,
        installments: 4,
        guaranteeText: "۷ روز ضمانت بازگشت در صورت ایراد فنی",
        deliveryText: "ارسال اکسپرس همان روز در تهران",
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
      props: { id: "ProductListing-main", showCategoryChips: false, columns: 4, emptyTitle: "کالایی با این مشخصات پیدا نشد" },
    },
  ],
};

const cart: Data = {
  root: { props: { title: "سبد خرید" } },
  content: [{ type: "CartPage", props: { id: "CartPage-main", heading: "سبد خرید", emptyText: "سبد خرید شما خالی است" } }],
};

export const pixelTemplates: Record<string, Data> = { home, product, category, cart };
