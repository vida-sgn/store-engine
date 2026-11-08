import type { Config } from "@measured/puck";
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
import { ServiceBar } from "./blocks/ServiceBar";
import { Stories } from "./blocks/Stories";
import { FavoritesList } from "./blocks/FavoritesList";
import { CompareTable } from "./blocks/CompareTable";
import { CartPage } from "./blocks/CartPage";
import { ImageTiles } from "./blocks/ImageTiles";
import { TextColumns } from "./blocks/TextColumns";
import { Lookbook, Marquee, SplitHero } from "./blocks/themes/terme";
import { ArticleCards, BentoHero, DealsRail, FeatureBanner } from "./blocks/themes/pixel";
import { ArchHero, SkinFinder } from "./blocks/themes/golbarg";
import type { ArchHeroProps, SkinFinderProps } from "./blocks/themes/golbarg";
import { BundleCard, PhotoHero } from "./blocks/themes/sabzineh";
import type { BundleCardProps, PhotoHeroProps } from "./blocks/themes/sabzineh";
import type { ArticleCardsProps, BentoHeroProps, DealsRailProps, FeatureBannerProps } from "./blocks/themes/pixel";
import type { ImageTilesProps } from "./blocks/ImageTiles";
import type { TextColumnsProps } from "./blocks/TextColumns";
import type { LookbookProps, MarqueeProps, SplitHeroProps } from "./blocks/themes/terme";
import type { CartPageProps } from "./blocks/CartPage";
import type { StoriesProps } from "./blocks/Stories";
import type { FavoritesListProps } from "./blocks/FavoritesList";
import type { CompareTableProps } from "./blocks/CompareTable";
import { ProductListing } from "./blocks/ProductListing";
import { RichText } from "./blocks/RichText";
import { ProductMain } from "./blocks/product/ProductMain";
import { ProductDetailsTabs } from "./blocks/product/ProductDetailsTabs";
import { RelatedProducts } from "./blocks/product/RelatedProducts";
import { booleanField } from "./blocks/product/shared";
import { toneOptions } from "./blocks/shared";
import type { ServiceBarProps } from "./blocks/ServiceBar";
import type { ProductListingProps } from "./blocks/ProductListing";
import type { RichTextProps } from "./blocks/RichText";
import type { ProductMainProps } from "./blocks/product/ProductMain";
import type { ProductDetailsTabsProps } from "./blocks/product/ProductDetailsTabs";
import type { RelatedProductsProps } from "./blocks/product/RelatedProducts";
import type { HeroProps } from "./blocks/Hero";
import type { ProductGridProps } from "./blocks/ProductGrid";
import type { FeaturesProps } from "./blocks/Features";
import type { HeroSliderProps } from "./blocks/HeroSlider";
import type { CategoryStripProps } from "./blocks/CategoryStrip";
import type { FlashDealsProps } from "./blocks/FlashDeals";
import type { ProductCarouselProps } from "./blocks/ProductCarousel";
import type { RankedProductsProps } from "./blocks/RankedProducts";
import type { PromoBannersProps } from "./blocks/PromoBanners";
import type { ThemeId } from "@/lib/themes";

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
  ServiceBar: ServiceBarProps;
  Stories: StoriesProps;
  FavoritesList: FavoritesListProps;
  CartPage: CartPageProps;
  ImageTiles: ImageTilesProps;
  TextColumns: TextColumnsProps;
  SplitHero: SplitHeroProps;
  Marquee: MarqueeProps;
  Lookbook: LookbookProps;
  BentoHero: BentoHeroProps;
  DealsRail: DealsRailProps;
  FeatureBanner: FeatureBannerProps;
  ArticleCards: ArticleCardsProps;
  ArchHero: ArchHeroProps;
  SkinFinder: SkinFinderProps;
  PhotoHero: PhotoHeroProps;
  BundleCard: BundleCardProps;
  CompareTable: CompareTableProps;
  ProductListing: ProductListingProps;
  RichText: RichTextProps;
  ProductMain: ProductMainProps;
  ProductDetailsTabs: ProductDetailsTabsProps;
  RelatedProducts: RelatedProductsProps;
};

const limitField = (label = "تعداد محصول") => ({ type: "number" as const, label, min: 3, max: 24 });

const toneField = { type: "select" as const, label: "رنگ زمینه", options: toneOptions };

const linkHint = "لینک (مثلاً category/lighting)";

export const puckConfig: Config<Props> = {
  categories: {
    storefront: {
      title: "ویترین فروشگاهی",
      components: ["Stories", "HeroSlider", "CategoryStrip", "FlashDeals", "ProductCarousel", "RankedProducts", "PromoBanners", "ServiceBar"],
    },
    product: {
      title: "صفحه محصول",
      components: ["ProductMain", "ProductDetailsTabs", "RelatedProducts"],
    },
    listing: {
      title: "صفحه دسته‌بندی و جستجو",
      components: ["ProductListing", "ProductGrid"],
    },
    customer: {
      title: "سبد، علاقه‌مندی‌ها و مقایسه",
      components: ["CartPage", "FavoritesList", "CompareTable"],
    },
    tiles: {
      title: "کاشی‌ها و ستون‌ها",
      components: ["ImageTiles", "TextColumns"],
    },
    terme: {
      title: "تم ترمه (پوشاک)",
      components: ["SplitHero", "Marquee", "Lookbook"],
    },
    pixel: {
      title: "تم پیکسل (گجت)",
      components: ["BentoHero", "DealsRail", "FeatureBanner", "ArticleCards"],
    },
    golbarg: {
      title: "تم گلبرگ (آرایشی)",
      components: ["ArchHero", "SkinFinder"],
    },
    sabzineh: {
      title: "تم سبزینه (سوپرمارکت)",
      components: ["PhotoHero", "BundleCard"],
    },
    general: {
      title: "محتوا و عمومی",
      components: ["RichText", "Hero", "Features"],
    },
  },
  components: {
    Stories: {
      label: "استوری‌ها",
      fields: {
        size: {
          type: "radio",
          label: "اندازه",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
          ],
        },
        ringTone: {
          type: "select",
          label: "رنگ حلقه",
          options: toneOptions,
        },
        shape: {
          type: "radio",
          label: "شکل",
          options: [
            { label: "دایره", value: "circle" },
            { label: "گوشه‌گرد", value: "rounded" },
          ],
        },
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        showTitle: booleanField("نمایش عنوان"),
      },
      defaultProps: {
        size: "medium",
        ringTone: "rose",
        shape: "circle",
        gap: "normal",
        showTitle: true,
      },
      render: Stories,
    },
    FavoritesList: {
      label: "علاقه‌مندی‌های مشتری",
      fields: {
        heading: { type: "text", label: "عنوان" },
        emptyText: { type: "text", label: "متن فهرست خالی" },
      },
      defaultProps: { heading: "علاقه‌مندی‌ها", emptyText: "هنوز کالایی را به علاقه‌مندی‌ها اضافه نکرده‌اید." },
      render: FavoritesList,
    },
    ImageTiles: {
      label: "کاشی‌های تصویری (دسته‌ها)",
      fields: {
        shape: {
          type: "radio",
          label: "شکل",
          options: [
            { label: "عمودی", value: "portrait" },
            { label: "مربع گرد", value: "square" },
            { label: "دایره", value: "circle" },
          ],
        },
        columns: {
          type: "select",
          label: "ستون‌ها در دسکتاپ",
          options: [
            { label: "۴", value: 4 },
            { label: "۶", value: 6 },
            { label: "۸", value: 8 },
          ],
        },
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        showHeading: booleanField("نمایش عنوان"),
        showLabel: booleanField("نمایش نام دسته"),
      },
      defaultProps: { shape: "portrait", columns: 4, gap: "normal", showHeading: true, showLabel: true },
      render: ImageTiles,
    },
    TextColumns: {
      label: "ستون‌های متنی (تعهدها)",
      fields: {
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست‌چین", value: "start" },
            { label: "وسط‌چین", value: "center" },
            { label: "چپ‌چین", value: "end" },
          ],
        },
        tone: toneField,
        columns: {
          type: "select",
          label: "ستون‌ها در دسکتاپ",
          options: [
            { label: "۲", value: 2 },
            { label: "۳", value: 3 },
            { label: "۴", value: 4 },
          ],
        },
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        showHeading: booleanField("نمایش عنوان"),
      },
      defaultProps: { align: "start", tone: "zinc", columns: 4, gap: "normal", showHeading: true },
      render: TextColumns,
    },
    SplitHero: {
      label: "بنر دوتکه (ترمه)",
      fields: {
        panels: {
          type: "array",
          label: "پنل‌ها",
          max: 2,
          arrayFields: {
            image: { type: "text", label: "آدرس تصویر" },
            eyebrow: { type: "text", label: "متن کوچک بالا" },
            title: { type: "text", label: "عنوان" },
            ctaText: { type: "text", label: "متن دکمه" },
            link: { type: "text", label: linkHint },
            outline: booleanField("دکمه توخالی"),
          },
          defaultItemProps: { image: "", eyebrow: "", title: "عنوان", ctaText: "خرید", link: "category/all", outline: false },
          getItemSummary: (item) => item.title || "پنل",
        },
      },
      defaultProps: { panels: [] },
      render: SplitHero,
    },
    Marquee: {
      label: "نوار متنی (ترمه)",
      fields: { text: { type: "text", label: "متن" } },
      defaultProps: { text: "مجموعه پاییزه · بافت‌های دست‌دوز · پالتوهای پشمی" },
      render: Marquee,
    },
    Lookbook: {
      label: "لوک هفته (ترمه)",
      fields: {
        image: { type: "text", label: "آدرس تصویر" },
        eyebrow: { type: "text", label: "متن کوچک بالا" },
        title: { type: "text", label: "عنوان" },
        text: { type: "textarea", label: "توضیح" },
        productIds: { type: "text", label: "شناسه کالاها (با ویرگول)" },
        ctaText: { type: "text", label: "متن لینک" },
        link: { type: "text", label: linkHint },
      },
      defaultProps: { image: "", eyebrow: "لوک هفته", title: "عنوان استایل", text: "", productIds: "", ctaText: "خرید این استایل", link: "category/all" },
      render: Lookbook,
    },
    BentoHero: {
      label: "بنر کاشی‌ای (پیکسل)",
      fields: {
        tiles: {
          type: "array",
          label: "کاشی‌ها (اولی بزرگ)",
          max: 5,
          arrayFields: {
            image: { type: "text", label: "آدرس تصویر" },
            eyebrow: { type: "text", label: "متن کوچک بالا" },
            title: { type: "text", label: "عنوان" },
            text: { type: "textarea", label: "توضیح (فقط کاشی بزرگ)" },
            ctaText: { type: "text", label: "متن دکمه" },
            link: { type: "text", label: linkHint },
          },
          defaultItemProps: { image: "", eyebrow: "", title: "عنوان", text: "", ctaText: "مشاهده", link: "category/all" },
          getItemSummary: (item) => item.title || "کاشی",
        },
      },
      defaultProps: { tiles: [] },
      render: BentoHero,
    },
    DealsRail: {
      label: "پیشنهادهای امروز (پیکسل)",
      fields: { heading: { type: "text", label: "عنوان" }, limit: limitField() },
      defaultProps: { heading: "پیشنهادهای امروز", limit: 8 },
      render: DealsRail,
    },
    FeatureBanner: {
      label: "بنر معرفی محصول (پیکسل)",
      fields: {
        image: { type: "text", label: "آدرس تصویر" },
        eyebrow: { type: "text", label: "متن کوچک بالا" },
        title: { type: "text", label: "عنوان" },
        points: { type: "textarea", label: "ویژگی‌ها (هر خط یکی)" },
        ctaText: { type: "text", label: "متن دکمه" },
        link: { type: "text", label: linkHint },
      },
      defaultProps: { image: "", eyebrow: "", title: "عنوان", points: "", ctaText: "مشاهده و خرید", link: "category/all" },
      render: FeatureBanner,
    },
    ArticleCards: {
      label: "راهنما و مقاله‌ها",
      fields: {
        heading: { type: "text", label: "عنوان" },
        items: {
          type: "array",
          label: "مقاله‌ها",
          arrayFields: {
            image: { type: "text", label: "آدرس تصویر" },
            tag: { type: "text", label: "برچسب" },
            title: { type: "text", label: "عنوان" },
            link: { type: "text", label: linkHint },
          },
          defaultItemProps: { image: "", tag: "راهنمای خرید", title: "عنوان مقاله", link: "" },
          getItemSummary: (item) => item.title || "مقاله",
        },
      },
      defaultProps: { heading: "راهنمای خرید", items: [] },
      render: ArticleCards,
    },
    ArchHero: {
      label: "بنر طاقی (گلبرگ)",
      fields: {
        image: { type: "text", label: "آدرس تصویر" },
        eyebrow: { type: "text", label: "برچسب بالا" },
        title: { type: "text", label: "عنوان" },
        text: { type: "textarea", label: "توضیح" },
        ctaText: { type: "text", label: "متن دکمه اصلی" },
        link: { type: "text", label: linkHint },
        secondaryText: { type: "text", label: "متن دکمه دوم" },
        secondaryLink: { type: "text", label: "لینک دکمه دوم" },
      },
      defaultProps: { image: "", eyebrow: "", title: "عنوان", text: "", ctaText: "خرید", link: "category/all", secondaryText: "", secondaryLink: "" },
      render: ArchHero,
    },
    SkinFinder: {
      label: "انتخاب نوع پوست (گلبرگ)",
      fields: {
        heading: { type: "text", label: "عنوان" },
        text: { type: "textarea", label: "توضیح" },
        options: {
          type: "array",
          label: "گزینه‌ها",
          arrayFields: {
            label: { type: "text", label: "عنوان" },
            hint: { type: "text", label: "توضیح کوتاه" },
            query: { type: "text", label: "عبارت جستجو" },
          },
          defaultItemProps: { label: "پوست خشک", hint: "", query: "پوست خشک" },
          getItemSummary: (item) => item.label || "گزینه",
        },
      },
      defaultProps: { heading: "پوستت چه نوعی است؟", text: "", options: [] },
      render: SkinFinder,
    },
    PhotoHero: {
      label: "بنر عکس با جستجو (سبزینه)",
      fields: {
        image: { type: "text", label: "آدرس تصویر" },
        badge: { type: "text", label: "برچسب بالا (زمان ارسال)" },
        title: { type: "text", label: "عنوان" },
        text: { type: "textarea", label: "توضیح" },
        searchPlaceholder: { type: "text", label: "متن راهنمای جستجو" },
      },
      defaultProps: { image: "", badge: "", title: "عنوان", text: "", searchPlaceholder: "دنبال چه می‌گردید؟" },
      render: PhotoHero,
    },
    BundleCard: {
      label: "بسته آماده (سبزینه)",
      fields: {
        image: { type: "text", label: "آدرس تصویر" },
        title: { type: "text", label: "عنوان" },
        text: { type: "textarea", label: "توضیح" },
        productIds: { type: "text", label: "شناسه کالاها (با ویرگول)" },
        ctaText: { type: "text", label: "متن دکمه" },
      },
      defaultProps: { image: "", title: "بسته آماده", text: "", productIds: "", ctaText: "افزودن همه به سبد" },
      render: BundleCard,
    },
    CartPage: {
      label: "صفحه سبد خرید",
      fields: {
        heading: { type: "text", label: "عنوان" },
        emptyText: { type: "text", label: "متن سبد خالی" },
      },
      defaultProps: { heading: "سبد خرید", emptyText: "سبد خرید شما خالی است" },
      render: CartPage,
    },
    CompareTable: {
      label: "جدول مقایسه کالاها",
      fields: { heading: { type: "text", label: "عنوان" } },
      defaultProps: { heading: "مقایسه کالاها" },
      render: CompareTable,
    },
    ProductMain: {
      label: "معرفی و خرید محصول (گالری + سبد)",
      fields: {
        showThumbnails: booleanField("تصاویر کوچک گالری"),
        showHighlights: booleanField("فهرست ویژگی‌ها"),
        showVideos: booleanField("ویدئوی محصول در گالری"),
        showPriceChart: booleanField("نمودار قیمت"),
        showConsult: booleanField("دکمه مشاوره فوری"),
        showPriceRequest: booleanField("درخواست قیمت"),
        installments: { type: "number", label: "تعداد اقساط اسنپ‌پی (۰ = مخفی)", min: 0, max: 12 },
        guaranteeText: { type: "text", label: "متن ضمانت" },
        deliveryText: { type: "text", label: "متن ارسال" },
      },
      defaultProps: {
        showThumbnails: true,
        showHighlights: true,
        showVideos: true,
        showPriceChart: true,
        showConsult: true,
        showPriceRequest: true,
        installments: 4,
        guaranteeText: "۷ روز ضمانت بازگشت کالا در صورت انصراف یا ایراد فنی",
        deliveryText: "ارسال سریع؛ سفارش امروز، تحویل فردا",
      },
      render: ProductMain,
    },
    ProductDetailsTabs: {
      label: "توضیحات، مشخصات و دیدگاه‌ها",
      fields: {
        descriptionTitle: { type: "text", label: "عنوان بخش توضیحات" },
        specsTitle: { type: "text", label: "عنوان بخش مشخصات" },
        reviewsTitle: { type: "text", label: "عنوان بخش دیدگاه‌ها" },
        showReviews: booleanField("بخش دیدگاه‌ها"),
        collapseDescription: {
          type: "radio",
          label: "توضیحات بلند",
          options: [
            { label: "جمع‌شده با «مشاهده بیشتر»", value: true },
            { label: "کامل", value: false },
          ],
        },
      },
      defaultProps: {
        descriptionTitle: "معرفی محصول",
        specsTitle: "مشخصات فنی",
        reviewsTitle: "دیدگاه‌ها",
        showReviews: true,
        collapseDescription: true,
      },
      render: ProductDetailsTabs,
    },
    RelatedProducts: {
      label: "کالاهای مشابه",
      fields: {
        limit: limitField(),
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
        bgTone: {
          type: "select",
          label: "رنگ زمینه",
          options: [
            { label: "سطحی", value: "surface" },
            { label: "سفید", value: "white" },
            ...toneOptions,
          ],
        },
        showHeading: booleanField("نمایش عنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
      },
      defaultProps: {
        limit: 12,
        radius: "lg",
        bgTone: "surface",
        showHeading: true,
        showAllLink: true,
      },
      render: RelatedProducts,
    },
    ServiceBar: {
      label: "نوار خدمات فروشگاه",
      fields: {
        iconSize: {
          type: "radio",
          label: "اندازه آیکون",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
          ],
        },
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        bgTone: {
          type: "select",
          label: "رنگ زمینه",
          options: [{ label: "سفید", value: "white" }, ...toneOptions],
        },
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
        showTitle: booleanField("نمایش عنوان خدمت"),
      },
      defaultProps: { iconSize: "medium", gap: "normal", bgTone: "white", radius: "lg", showTitle: true },
      render: ServiceBar,
    },
    ProductListing: {
      label: "فهرست کالاها (مرتب‌سازی و فیلتر)",
      fields: {
        showCategoryChips: booleanField("دکمه‌های دسته‌بندی"),
        columns: {
          type: "select",
          label: "ستون‌ها در دسکتاپ",
          options: [
            { label: "۴ ستونه", value: 4 },
            { label: "۵ ستونه", value: 5 },
          ],
        },
        emptyTitle: { type: "text", label: "پیام نبود کالا" },
      },
      defaultProps: { showCategoryChips: true, columns: 5, emptyTitle: "کالایی با این مشخصات پیدا نشد" },
      render: ProductListing,
    },
    RichText: {
      label: "متن آزاد",
      fields: {
        heading: { type: "text", label: "عنوان" },
        body: { type: "textarea", label: "متن (خط خالی = پاراگراف جدید، «-» = فهرست)" },
        align: {
          type: "radio",
          label: "چینش",
          options: [
            { label: "راست‌چین", value: "start" },
            { label: "وسط‌چین", value: "center" },
          ],
        },
        boxed: booleanField("کادر سفید"),
      },
      defaultProps: { heading: "عنوان", body: "متن خود را اینجا بنویسید.", align: "start", boxed: true },
      render: RichText,
    },
    HeroSlider: {
      label: "اسلایدر اصلی",
      fields: {
        interval: { type: "number", label: "فاصله چرخش (ثانیه، ۰ = خاموش)", min: 0, max: 20 },
        size: {
          type: "radio",
          label: "اندازه",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
          ],
        },
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
        showSideCards: booleanField("نمایش کارت‌های کناری"),
        showDots: booleanField("نمایش نقطه‌ها"),
      },
      defaultProps: { interval: 6, size: "medium", radius: "lg", showSideCards: true, showDots: true },
      render: HeroSlider,
    },
    CategoryStrip: {
      label: "دسته‌بندی‌ها",
      fields: {
        variant: {
          type: "radio",
          label: "نمایش",
          options: [
            { label: "دایره‌ای (نوار بالا)", value: "circles" },
            { label: "کاشی (شبکه‌ای)", value: "tiles" },
          ],
        },
        size: {
          type: "radio",
          label: "اندازه",
          options: [
            { label: "کوچک", value: "small" },
            { label: "متوسط", value: "medium" },
            { label: "بزرگ", value: "large" },
          ],
        },
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        showTitle: booleanField("نمایش عنوان دسته"),
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
      },
      defaultProps: { variant: "circles", size: "medium", gap: "normal", showTitle: true, radius: "lg" },
      render: CategoryStrip,
    },
    FlashDeals: {
      label: "پیشنهاد لحظه‌ای (شمارش معکوس)",
      fields: {
        limit: limitField(),
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
        showCountdown: booleanField("نمایش شمارش معکوس"),
        bgTone: {
          type: "select",
          label: "رنگ زمینه",
          options: [{ label: "رنگ برند", value: "brand" }, ...toneOptions],
        },
        showSubtitle: booleanField("نمایش زیرعنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
      },
      defaultProps: {
        limit: 10,
        radius: "lg",
        showCountdown: true,
        bgTone: "brand",
        showSubtitle: true,
        showAllLink: true,
      },
      render: FlashDeals,
    },
    ProductCarousel: {
      label: "اسلایدر محصولات",
      fields: {
        productGroup: { type: "select", label: "گروه محصولات", options: productSourceOptions },
        limit: limitField(),
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
        bgTone: {
          type: "select",
          label: "رنگ زمینه",
          options: [{ label: "سفید", value: "white" }, ...toneOptions],
        },
        showSubtitle: booleanField("نمایش زیرعنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
      },
      defaultProps: {
        productGroup: "bestsellers",
        limit: 12,
        radius: "lg",
        bgTone: "white",
        showSubtitle: true,
        showAllLink: true,
      },
      render: ProductCarousel,
    },
    RankedProducts: {
      label: "رتبه‌بندی پرفروش‌ها",
      fields: {
        limit: limitField(),
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
        bgTone: {
          type: "select",
          label: "رنگ زمینه",
          options: [{ label: "سفید", value: "white" }, ...toneOptions],
        },
        showHeading: booleanField("نمایش عنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
      },
      defaultProps: {
        limit: 12,
        radius: "lg",
        bgTone: "white",
        showHeading: true,
        showAllLink: true,
      },
      render: RankedProducts,
    },
    PromoBanners: {
      label: "بنرهای تبلیغاتی",
      fields: {
        bannerGroup: {
          type: "select",
          label: "گروه بنر",
          options: [{ label: "جفت بنر بالا", value: "top_pair" }],
        },
        columns: {
          type: "radio",
          label: "ستون‌ها",
          options: [
            { label: "۲", value: 2 },
            { label: "۳", value: 3 },
            { label: "۴", value: 4 },
          ],
        },
        tone: toneField,
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
      },
      defaultProps: { bannerGroup: "top_pair", columns: 2, tone: "amber", radius: "lg" },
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
        tone: toneField,
        columns: {
          type: "radio",
          label: "ستون‌ها",
          options: [
            { label: "۲", value: 2 },
            { label: "۳", value: 3 },
            { label: "۴", value: 4 },
          ],
        },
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
        tone: "zinc",
        columns: 3,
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
        productGroup: { type: "select", label: "گروه محصولات", options: productSourceOptions },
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
        gap: {
          type: "radio",
          label: "فاصله",
          options: [
            { label: "فشرده", value: "tight" },
            { label: "معمولی", value: "normal" },
            { label: "باز", value: "wide" },
          ],
        },
        bgTone: {
          type: "select",
          label: "رنگ زمینه",
          options: [
            { label: "شفاف", value: "transparent" },
            { label: "سفید", value: "white" },
            ...toneOptions,
          ],
        },
        showHeading: booleanField("نمایش عنوان"),
        showAllLink: booleanField("نمایش لینک مشاهده همه"),
        radius: {
          type: "radio",
          label: "گوشه‌ها",
          options: [
            { label: "معمولی", value: "md" },
            { label: "گرد", value: "lg" },
          ],
        },
      },
      defaultProps: {
        productGroup: "newest",
        limit: 8,
        columns: 4,
        gap: "normal",
        bgTone: "transparent",
        radius: "lg",
        showHeading: true,
        showAllLink: true,
      },
      render: ProductGrid,
    },
  },
};


/**
 * فیلتر هوشمند دسته‌بندی بلوک‌ها بر اساس تم فعال فروشگاه:
 * بلوک‌های اختصاصی تم فعال را در بالاترین بخش پنل قرار می‌دهد و بلوک‌های اختصاصی سایر تم‌ها را مخفی می‌کند.
 */
export function getPuckConfigForTheme(themeId: ThemeId = "market"): Config<Props> {
  const themeSpecificCategories: ThemeId[] = ["terme", "pixel", "golbarg", "sabzineh"];
  const baseCategories = puckConfig.categories ?? {};
  const filteredCategories: NonNullable<Config<Props>["categories"]> = {};

  // ۱. اگر تم فعال بلوک اختصاصی دارد، دسته‌بندی خودش را اول از همه بگذار
  if (themeId !== "market" && baseCategories[themeId]) {
    filteredCategories[themeId] = baseCategories[themeId];
  }

  // ۲. دسته‌بندی‌های عمومی را اضافه کن و دسته‌بندی سایر تم‌ها را مخفی کن
  for (const [key, value] of Object.entries(baseCategories)) {
    if (themeSpecificCategories.includes(key as ThemeId)) continue;
    filteredCategories[key] = value;
  }

  return {
    ...puckConfig,
    categories: filteredCategories,
  };
}
