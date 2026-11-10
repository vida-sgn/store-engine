import { createCatalog, type Category, type Product } from "./core";

/** کاتالوگ نمونه تم «سبزینه» (سوپرمارکت). عکس‌ها از Unsplash و قیمت‌ها نمونه‌اند. */
const img = (name: string) => `/demo/sabzineh/${name}.jpg`;

const categories: Category[] = [
  { slug: "fruit", title: "میوه", coverProductId: 1, image: img("apples") },
  { slug: "veg", title: "سبزیجات", coverProductId: 8, image: img("veg") },
  { slug: "dairy", title: "لبنیات", coverProductId: 3, image: img("milk") },
  { slug: "cheese", title: "پنیر", coverProductId: 6, image: img("cheese") },
  { slug: "eggs", title: "تخم‌مرغ", coverProductId: 4, image: img("eggs") },
  { slug: "bakery", title: "نان و صبحانه", coverProductId: 5, image: img("bread") },
  { slug: "drinks", title: "دمنوش و چای", coverProductId: 7, image: img("tea") },
  { slug: "roots", title: "صیفی‌جات", coverProductId: 2, image: img("carrots") },
];

const fresh: [string, string] = ["نگهداری", "در یخچال، حداکثر یک هفته"];

const products: Product[] = [
  {
    id: 1, title: "سیب قرمز لبنانی درجه یک", image: img("apple"), images: [img("apple"), img("apples")], price: 95000, stock: 80,
    categories: ["fruit"], salesRank: 2, unit: "۱ کیلوگرم", tags: ["تازه امروز"],
    variantLabel: "وزن", variants: [{ name: "۵۰۰ گرم", price: 49000 }, { name: "۱ کیلوگرم", price: 95000 }, { name: "۳ کیلوگرم", price: 270000 }],
    summary: "سیب قرمز ترد و آبدار؛ مناسب خوردن تازه و آب‌میوه.",
    specs: [["انرژی (۱۰۰ گرم)", "حدود ۵۲ کیلوکالری"], ["فیبر", "منبع خوب فیبر"], fresh],
  },
  {
    id: 2, title: "هویج تازه اصفهان", image: img("carrots"), price: 38000, stock: 60, categories: ["veg", "roots"], salesRank: 4, unit: "۱ کیلوگرم",
    variantLabel: "وزن", variants: [{ name: "۱ کیلوگرم", price: 38000 }, { name: "۲ کیلوگرم", price: 72000 }], specs: [fresh],
  },
  {
    id: 3, title: "شیر کم‌چرب آرین یک‌لیتری", image: img("milk"), price: 42000, compareAt: 46000, stock: 40, categories: ["dairy"], salesRank: 1, unit: "۱ لیتر",
    specs: [["چربی", "کم‌چرب"], ["نگهداری", "در یخچال"]],
  },
  { id: 4, title: "تخم‌مرغ محلی آرین", image: img("eggs"), price: 98000, stock: 35, categories: ["eggs"], salesRank: 3, unit: "بسته ۱۰ عددی", specs: [fresh] },
  { id: 5, title: "نان تست آفتاب", image: img("bread"), price: 55000, compareAt: 62000, stock: 25, categories: ["bakery"], salesRank: 5, unit: "۱ بسته", specs: [["نگهداری", "دمای اتاق، دور از رطوبت"]] },
  { id: 6, title: "پنیر پروسس آرین", image: img("cheese"), price: 89000, stock: 30, categories: ["cheese", "dairy"], salesRank: 6, unit: "۲۵۰ گرم", specs: [["نگهداری", "در یخچال"]] },
  { id: 7, title: "دمنوش گیاهی کوهسار", image: img("tea"), price: 120000, stock: 22, categories: ["drinks"], unit: "۲۰ عدد تی‌بگ", specs: [["نوع", "گیاهی بدون کافئین"]] },
  { id: 8, title: "سبد سبزیجات تازه باغ ایران", image: img("veg"), price: 180000, stock: 12, categories: ["veg"], unit: "حدود ۲ کیلوگرم", tags: ["بسته آماده"], specs: [fresh] },
];

export const sabzinehCatalog = createCatalog(categories, products);
