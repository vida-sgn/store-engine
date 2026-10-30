import type { Config } from "@measured/puck";
import { Hero, HeroProps } from "./blocks/Hero";
import { ProductGrid, ProductGridProps } from "./blocks/ProductGrid";

type Props = {
  Hero: HeroProps;
  ProductGrid: ProductGridProps;
};

export const puckConfig: Config<Props> = {
  components: {
    Hero: {
      label: "بنر اصلی (Hero)",
      fields: {
        title: { type: "text", label: "عنوان اصلی" },
        subtitle: { type: "textarea", label: "توضیحات زیر عنوان" },
        buttonText: { type: "text", label: "متن دکمه" },
      },
      defaultProps: {
        title: "فروشگاه آنلاین نسل جدید",
        subtitle: "طراحی شده با معماری Server-Driven UI و سرعت بارگذاری فوق‌العاده",
        buttonText: "شروع خرید",
      },
      render: ({ title, subtitle, buttonText }) => (
        <Hero title={title} subtitle={subtitle} buttonText={buttonText} />
      ),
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
      },
      defaultProps: {
        heading: "جدیدترین محصولات",
        columns: 4,
      },
      render: ({ heading, columns }) => (
        <ProductGrid heading={heading} columns={columns} />
      ),
    },
  },
};