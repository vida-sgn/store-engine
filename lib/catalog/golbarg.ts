import { createCatalog, type Category, type Product } from "./core";

/** کاتالوگ نمونه تم «گلبرگ» (آرایشی). عکس‌ها از Unsplash و قیمت‌ها نمونه‌اند. */
const img = (name: string) => `/demo/golbarg/${name}.jpg`;

const categories: Category[] = [
  { slug: "skincare", title: "سرم و ویتامین", coverProductId: 1, image: img("serum") },
  { slug: "sun", title: "ضدآفتاب", coverProductId: 4, image: img("sunscreen") },
  { slug: "moisturizer", title: "کرم و مرطوب‌کننده", coverProductId: 3, image: img("cream") },
  { slug: "eyes", title: "آرایش چشم", coverProductId: 5, image: img("palette") },
  { slug: "lips", title: "رژ لب", coverProductId: 6, image: img("lipstick") },
  { slug: "fragrance", title: "عطر", coverProductId: 7, image: img("perfume") },
];

const routine = "پوست را بشویید، ۲ تا ۳ قطره روی پوست کمی مرطوب بزنید و بعد مرطوب‌کننده و در روز ضدآفتاب استفاده کنید.";

const products: Product[] = [
  {
    id: 1, title: "سرم آبرسان هیالورونیک آویدرم", brand: "آویدرم", image: img("serum"), images: [img("serum"), img("serum2"), img("model"), img("flatlay")],
    price: 890000, stock: 18, categories: ["skincare"], salesRank: 1, tags: ["مناسب پوست خشک", "بدون عطر"],
    variantLabel: "حجم", variants: [{ name: "۱۵ میلی‌لیتر", price: 520000 }, { name: "۳۰ میلی‌لیتر", price: 890000 }, { name: "۵۰ میلی‌لیتر", price: 1350000 }],
    summary: "سرم سبک آبرسان برای استفاده صبح و شب؛ بافت ژلی که سریع جذب می‌شود.",
    highlights: ["هیالورونیک اسید", "نیاسینامید", "پانتنول"],
    specs: [["نوع پوست", "خشک، حساس، معمولی"], ["زمان استفاده", "صبح و شب"], ["نحوه استفاده", routine]],
  },
  {
    id: 2, title: "سرم روشن‌کننده ویتامین C آویدرم", image: img("serum2"), price: 980000, compareAt: 1150000, stock: 12, categories: ["skincare"], salesRank: 3,
    tags: ["ضدلک"], variantLabel: "حجم", variants: [{ name: "۳۰ میلی‌لیتر" }],
    summary: "سرم ویتامین C برای یکدستی رنگ پوست.", highlights: ["ویتامین C", "ویتامین E"], specs: [["زمان استفاده", "صبح"], ["نحوه استفاده", routine]],
  },
  {
    id: 3, title: "کرم مرطوب‌کننده غنی سِوین", image: img("cream"), price: 760000, stock: 15, categories: ["moisturizer"], salesRank: 4,
    tags: ["مناسب پوست خشک"], variantLabel: "حجم", variants: [{ name: "۵۰ میلی‌لیتر" }],
    summary: "کرم غنی برای پوست‌های خشک در فصل سرد.", highlights: ["سرامید", "شی‌باتر"], specs: [["زمان استفاده", "صبح و شب"]],
  },
  {
    id: 4, title: "کرم ضدآفتاب رنگی سِوین SPF 50", image: img("sunscreen"), price: 640000, stock: 20, categories: ["sun"], salesRank: 2,
    tags: ["همه پوست‌ها"], variantLabel: "حجم", variants: [{ name: "۴۰ میلی‌لیتر", price: 560000 }, { name: "۵۰ میلی‌لیتر", price: 640000 }],
    summary: "ضدآفتاب رنگی با پوشش سبک.", highlights: ["فیلتر ترکیبی", "پوشش سبک"], specs: [["زمان استفاده", "روز، هر ۲ ساعت تمدید"]],
  },
  {
    id: 5, title: "پالت سایه چشم نود نیلوفر", image: img("palette"), price: 1250000, stock: 9, categories: ["eyes"], salesRank: 5,
    tags: ["۱۲ رنگ"], summary: "پالت ۱۲ رنگ با ترکیب مات و شیمری.", specs: [["تعداد رنگ", "۱۲"], ["بافت", "مات و شیمر"]],
  },
  {
    id: 6, title: "رژ لب مات ماندگار نیلوفر", image: img("lipstick"), price: 420000, compareAt: 520000, stock: 25, categories: ["lips"],
    colors: [{ name: "نود", hex: "#c08a7a" }, { name: "قرمز", hex: "#b91c1c" }, { name: "زرشکی", hex: "#7f1d1d" }, { name: "صورتی", hex: "#db7093" }],
    tags: ["ماندگار"], summary: "رژ لب مات با ماندگاری بالا.", specs: [["بافت", "مات"]],
  },
  {
    id: 7, title: "ادو پرفیوم زنانه روشا", image: img("perfume"), price: 3900000, stock: 6, categories: ["fragrance"],
    variantLabel: "حجم", variants: [{ name: "۵۰ میلی‌لیتر", price: 2600000 }, { name: "۱۰۰ میلی‌لیتر", price: 3900000 }],
    tags: ["رایحه گرم"], summary: "رایحه گرم و شیرین برای شب.", specs: [["گروه بویایی", "گرم و شیرین"]],
  },
  {
    id: 8, title: "ست آرایشی روزانه نیلوفر", image: img("cosmetics"), price: 1850000, stock: 7, categories: ["eyes", "lips"],
    tags: ["هدیه"], summary: "ست کامل آرایش روزانه در یک جعبه.", specs: [["اقلام", "پالت، رژ، براش"]],
  },
];

export const golbargCatalog = createCatalog(categories, products);
