import type { Config } from "@measured/puck";
import { Hero } from "./blocks/Hero";
import { ProductGrid } from "./blocks/ProductGrid";
import { Features } from "./blocks/Features";
import type { HeroProps } from "./blocks/Hero";
import type { ProductGridProps } from "./blocks/ProductGrid";
import type { FeaturesProps } from "./blocks/Features";

type Props = {
  Hero: HeroProps;
  ProductGrid: ProductGridProps;
  Features: FeaturesProps;
};

export const puckConfig: Config<Props> = {
  components: {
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
        columns: {
          type: "select",
          label: "تعداد ستون‌ها",
          options: [
            { label: "۲ ستونه", value: 2 },
            { label: "۳ ستونه", value: 3 },
            { label: "۴ ستونه", value: 4 },
          ],
        },
        showPrices: {
          type: "radio",
          label: "قیمت‌ها",
          options: [
            { label: "نمایش بده", value: true },
            { label: "مخفی کن", value: false },
          ],
        },
      },
      defaultProps: {
        heading: "جدیدترین محصولات",
        columns: 4,
        showPrices: true,
      },
      render: ProductGrid,
    },
  },
};
