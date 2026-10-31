import type { Config, Fields } from "@measured/puck";
import { productSourceOptions } from "@/lib/catalog";
import { Hero } from "./blocks/Hero";
import { ProductGrid } from "./blocks/ProductGrid";
import { Features } from "./blocks/Features";
import { HeroSlider } from "./blocks/HeroSlider";
import { CategoryStrip } from "./blocks/CategoryStrip";
import { FlashDeals } from "./blocks/FlashDeals";
import { ProductCarousel } from "./blocks/ProductCarousel";
import { RankedProducts } from "./blocks/RankedProducts";
import { PromoBanners } from "./blocks/PromoBanners";
import { toneOptions } from "./blocks/shared";
import type { HeroProps } from "./blocks/Hero";
import type { ProductGridProps } from "./blocks/ProductGrid";
import type { FeaturesProps } from "./blocks/Features";
import type { HeroSliderProps } from "./blocks/HeroSlider";
import type { CategoryStripProps } from "./blocks/CategoryStrip";
import type { FlashDealsProps } from "./blocks/FlashDeals";
import type { ProductCarouselProps } from "./blocks/ProductCarousel";
import type { RankedProductsProps } from "./blocks/RankedProducts";
import type { PromoBannersProps } from "./blocks/PromoBanners";

type Props = {
  Hero: HeroProps;
  ProductGrid: ProductGridProps;
  Features: FeaturesProps;
  HeroSlider: HeroSliderProps;
  CategoryStrip: CategoryStripProps;
  FlashDeals: FlashDealsProps;
  ProductCarousel: ProductCarouselProps;
  RankedProducts: RankedProductsProps;
  PromoBanners: PromoBannersProps;
};

const IMG = "https://mosalasmarket.com/upload/image/";

const sourceField = {
  type: "select" as const,
  label: "منبع محصولات",
  options: productSourceOptions,
};

const limitField = (label = "تعداد محصول") => ({ type: "number" as const, label, min: 3, max: 24 });

const toneField = { type: "select" as const, label: "رنگ زمینه", options: toneOptions };

const linkHint = "لینک (مثلاً category/lighting)";

const promoFields: Fields<PromoBannersProps["items"][number]> = {
  title: { type: "text", label: "عنوان" },
  subtitle: { type: "text", label: "زیرعنوان" },
  link: { type: "text", label: linkHint },
  image: { type: "text", label: "آدرس تصویر محصول" },
  tone: toneField,
};

export const puckConfig: Config<Props> = {
  categories: {
    storefront: {
      title: "ویترین فروشگاهی",
      components: ["HeroSlider", "CategoryStrip", "FlashDeals", "ProductCarousel", "RankedProducts", "PromoBanners"],
    },
    general: {
      title: "عمومی",
      components: ["Hero", "Features", "ProductGrid"],
    },
  },
  components: {
    HeroSlider: {
      label: "اسلایدر اصلی",
      fields: {
        slides: {
          type: "array",
          label: "اسلایدها",
          arrayFields: {
            layout: {
              type: "radio",
              label: "نوع اسلاید",
              options: [
                { label: "متن + تصویر محصول", value: "product" },
                { label: "بنر تمام‌تصویر", value: "banner" },
              ],
            },
            title: { type: "text", label: "عنوان" },
            subtitle: { type: "textarea", label: "توضیح" },
            buttonText: { type: "text", label: "متن دکمه" },
            link: { type: "text", label: linkHint },
            image: { type: "text", label: "آدرس تصویر" },
            tone: toneField,
          },
          defaultItemProps: {
            layout: "product",
            title: "عنوان اسلاید",
            subtitle: "توضیح کوتاه",
            buttonText: "مشاهده",
            link: "category/all",
            image: "",
            tone: "rose",
          },
          getItemSummary: (item) => item.title || "اسلاید",
        },
        sideCards: {
          type: "array",
          label: "کارت‌های کناری (حداکثر ۲)",
          max: 2,
          arrayFields: {
            title: { type: "text", label: "عنوان" },
            subtitle: { type: "text", label: "زیرعنوان" },
            link: { type: "text", label: linkHint },
            image: { type: "text", label: "آدرس تصویر محصول" },
            tone: toneField,
          },
          defaultItemProps: { title: "عنوان", subtitle: "زیرعنوان", link: "category/all", image: "", tone: "sky" },
          getItemSummary: (item) => item.title || "کارت",
        },
        interval: { type: "number", label: "فاصله چرخش (ثانیه، ۰ = خاموش)", min: 0, max: 20 },
      },
      defaultProps: {
        slides: [
          {
            layout: "product",
            title: "پنل‌های LED هوشمند",
            subtitle: "نورپردازی RGB قابل کنترل با موبایل برای اتاق گیم و دکور خانه",
            buttonText: "مشاهده پنل‌ها",
            link: "category/lighting",
            image: `${IMG}2025/1756164175.webp`,
            tone: "violet",
          },
        ],
        sideCards: [],
        interval: 6,
      },
      render: HeroSlider,
    },
    CategoryStrip: {
      label: "دسته‌بندی‌ها",
      fields: {
        heading: { type: "text", label: "عنوان بخش" },
        variant: {
          type: "radio",
          label: "نمایش",
          options: [
            { label: "دایره‌ای (نوار بالا)", value: "circles" },
            { label: "کاشی (شبکه‌ای)", value: "tiles" },
          ],
        },
      },
      defaultProps: { heading: "خرید بر اساس دسته‌بندی", variant: "circles" },
      render: CategoryStrip,
    },
    FlashDeals: {
      label: "پیشنهاد لحظه‌ای (شمارش معکوس)",
      fields: {
        heading: { type: "text", label: "عنوان" },
        subtitle: { type: "text", label: "زیرعنوان" },
        limit: limitField(),
      },
      defaultProps: { heading: "پیشنهاد لحظه‌ای", subtitle: "تخفیف‌های امروز را از دست ندهید", limit: 10 },
      render: FlashDeals,
    },
    ProductCarousel: {
      label: "اسلایدر محصولات",
      fields: {
        heading: { type: "text", label: "عنوان بخش" },
        subtitle: { type: "text", label: "زیرعنوان" },
        source: sourceField,
        limit: limitField(),
      },
      defaultProps: { heading: "پرفروش‌ترین محصولات", subtitle: "", source: "bestsellers", limit: 12 },
      render: ProductCarousel,
    },
    RankedProducts: {
      label: "رتبه‌بندی پرفروش‌ها",
      fields: {
        heading: { type: "text", label: "عنوان بخش" },
        limit: limitField(),
      },
      defaultProps: { heading: "پرفروش‌ترین کالاها", limit: 12 },
      render: RankedProducts,
    },
    PromoBanners: {
      label: "بنرهای تبلیغاتی",
      fields: {
        items: {
          type: "array",
          label: "بنرها",
          arrayFields: promoFields,
          defaultItemProps: { title: "عنوان", subtitle: "زیرعنوان", link: "category/all", image: "", tone: "amber" },
          getItemSummary: (item) => item.title || "بنر",
        },
      },
      defaultProps: { items: [] },
      render: PromoBanners,
    },
    Hero: {
      label: "بنر اصلی (Hero)",
      fields: {
        title: { type: "text", label: "عنوان اصلی" },
        subtitle: { type: "textarea", label: "توضیحات زیر عنوان" },
        buttonText: { type: "text", label: "متن دکمه" },
        buttonLink: { type: "text", label: "لینک دکمه" },
        imageUrl: { type: "text", label: "آدرس تصویر پس‌زمینه (اختیاری)" },
        align: {
          type: "select",
          label: "چینش متن",
          options: [
            { label: "وسط‌چین", value: "center" },
            { label: "راست‌چین", value: "start" },
          ],
        },
      },
      defaultProps: {
        title: "فروشگاه آنلاین نسل جدید",
        subtitle: "طراحی شده با معماری Server-Driven UI و سرعت بارگذاری فوق‌العاده",
        buttonText: "شروع خرید",
        buttonLink: "#products",
        imageUrl: "",
        align: "center",
      },
      render: Hero,
    },
    Features: {
      label: "مزیت‌ها (Features)",
      fields: {
        heading: { type: "text", label: "عنوان بخش" },
        items: {
          type: "array",
          label: "آیتم‌ها",
          arrayFields: {
            emoji: { type: "text", label: "آیکون (ایموجی)" },
            title: { type: "text", label: "عنوان" },
            text: { type: "textarea", label: "توضیح" },
          },
          defaultItemProps: {
            emoji: "✨",
            title: "مزیت جدید",
            text: "توضیح کوتاه درباره این مزیت",
          },
          getItemSummary: (item) => item.title || "آیتم بدون عنوان",
        },
      },
      defaultProps: {
        heading: "چرا ما؟",
        items: [
          {
            emoji: "🚚",
            title: "ارسال سریع",
            text: "سفارش‌ها حداکثر تا ۲۴ ساعت بعد ارسال می‌شوند",
          },
          {
            emoji: "🛡️",
            title: "ضمانت اصالت",
            text: "تمام کالاها اورجینال و دارای گارانتی معتبر هستند",
          },
          {
            emoji: "↩️",
            title: "بازگشت آسان",
            text: "تا ۷ روز فرصت دارید سفارش را بدون دلیل پس بدهید",
          },
        ],
      },
      render: Features,
    },
    ProductGrid: {
      label: "شبکه محصولات (Product Grid)",
      fields: {
        heading: { type: "text", label: "عنوان بخش" },
        source: sourceField,
        limit: limitField(),
        columns: {
          type: "select",
          label: "تعداد ستون‌ها",
          options: [
            { label: "۲ ستونه", value: 2 },
            { label: "۳ ستونه", value: 3 },
            { label: "۴ ستونه", value: 4 },
          ],
        },
      },
      defaultProps: {
        heading: "جدیدترین محصولات",
        source: "newest",
        limit: 8,
        columns: 4,
      },
      render: ProductGrid,
    },
  },
};
