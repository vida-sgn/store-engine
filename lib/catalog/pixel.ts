import { createCatalog, type Category, type Product } from "./core";

/** کاتالوگ نمونه تم «پیکسل» (گجت). عکس‌ها از Unsplash و قیمت‌ها نمونه‌اند. */
const img = (name: string) => `/demo/pixel/${name}.jpg`;

const black = { name: "مشکی", hex: "#111111" };
const white = { name: "سفید", hex: "#f1f5f9" };
const navy = { name: "سرمه‌ای", hex: "#1e3a8a" };
const silver = { name: "نقره‌ای", hex: "#cbd5e1" };

const warranty: [string, string] = ["گارانتی", "۱۸ ماهه شرکتی"];

const categories: Category[] = [
  { slug: "phones", title: "موبایل", coverProductId: 1, image: img("phone") },
  { slug: "laptops", title: "لپ‌تاپ", coverProductId: 6, image: img("laptop") },
  { slug: "audio", title: "هدفون و اسپیکر", coverProductId: 2, image: img("headphones2") },
  { slug: "wearables", title: "ساعت هوشمند", coverProductId: 5, image: img("watch") },
  { slug: "gaming", title: "گیمینگ", coverProductId: 7, image: img("controller") },
  { slug: "power", title: "پاوربانک و شارژر", coverProductId: 10, image: img("powerbank") },
];

const products: Product[] = [
  {
    id: 1, title: "گوشی موبایل زایترون Z7 پرو", brand: "زایترون", image: img("phone"), images: [img("phone"), img("phone-hand")],
    price: 28900000, stock: 9, categories: ["phones"], salesRank: 2, isNew: true, colors: [black, silver],
    variantLabel: "حافظه", variants: [{ name: "۱۲۸ گیگابایت", price: 28900000 }, { name: "۲۵۶ گیگابایت", price: 32400000 }],
    tags: ["5G", "دوربین سه‌گانه"], highlights: ["نمایشگر OLED", "شارژ سریع", "دوربین سه‌گانه", "مقاوم در برابر آب"],
    specs: [["شبکه", "5G"], ["نمایشگر", "OLED"], ["دوربین", "سه‌گانه"], ["درگاه", "USB Type-C"], warranty],
  },
  {
    id: 2, title: "هدفون بی‌سیم آنیس Aura NC", brand: "آنیس", image: img("headphones2"), images: [img("headphones2"), img("headphones"), img("earbuds")],
    price: 6490000, compareAt: 7900000, stock: 7, categories: ["audio"], salesRank: 1, colors: [black, white, navy],
    variantLabel: "نسخه", variants: [{ name: "استاندارد", note: "هدفون + کابل شارژ" }, { name: "همراه کیف سخت", note: "به‌علاوه کیف حمل", price: 6990000 }],
    tags: ["بلوتوث", "نویزگیر فعال"], highlights: ["حذف نویز فعال", "حالت شفافیت صدا", "شارژ Type-C", "میکروفون برای تماس"],
    specs: [["نوع اتصال", "بی‌سیم بلوتوث و باسیم"], ["حذف نویز", "فعال (ANC)"], ["درگاه شارژ", "USB Type-C"], ["میکروفون", "دارد"], ["اقلام همراه", "کابل شارژ، کابل صدا"], warranty],
  },
  {
    id: 3, title: "هدفون بلوتوثی آنیس Fold Mini", image: img("headphones"), price: 3250000, stock: 11, categories: ["audio"], salesRank: 5,
    colors: [black], tags: ["بلوتوث", "تاشو"], specs: [["نوع اتصال", "بلوتوث و باسیم"], ["طراحی", "تاشو"], warranty],
  },
  {
    id: 4, title: "هندزفری بلوتوثی زایترون Buds Air", image: img("earbuds"), price: 2190000, compareAt: 2600000, stock: 15, categories: ["audio"], salesRank: 3,
    colors: [white, black], tags: ["کیس شارژ", "میکروفون دوگانه"], specs: [["نوع", "توگوشی"], ["کیس", "شارژ"], warranty],
  },
  {
    id: 5, title: "ساعت هوشمند مهراد تک Fit S2", image: img("watch"), price: 5800000, stock: 6, categories: ["wearables"], salesRank: 4, isNew: true,
    colors: [black, silver], tags: ["ضدآب", "ضربان‌سنج"], highlights: ["ضربان‌سنج", "ردیابی خواب", "مقاوم در برابر آب"],
    specs: [["سنسورها", "ضربان، شتاب‌سنج"], ["مقاومت", "در برابر آب"], warranty],
  },
  {
    id: 6, title: "لپ‌تاپ زایترون Book 14", image: img("laptop"), price: 64000000, stock: 3, categories: ["laptops"],
    variantLabel: "پیکربندی", variants: [{ name: "۱۶ گیگ رم · ۵۱۲ SSD", price: 64000000 }, { name: "۳۲ گیگ رم · ۱ ترا SSD", price: 79000000 }],
    tags: ["سبک", "SSD"], specs: [["نمایشگر", "۱۴ اینچ"], ["حافظه", "SSD"], warranty],
  },
  {
    id: 7, title: "دسته بازی بی‌سیم نوواتک GamePad X1", image: img("controller"), price: 2950000, stock: 10, categories: ["gaming"], salesRank: 6,
    colors: [black], tags: ["بلوتوث", "لرزش"], specs: [["اتصال", "بلوتوث"], ["لرزش", "دارد"], warranty],
  },
  {
    id: 8, title: "دسته بازی بی‌سیم نوواتک GamePad X1 وایت", image: img("controller2"), price: 2750000, compareAt: 3100000, stock: 8, categories: ["gaming"],
    colors: [white], tags: ["بلوتوث", "شارژی"], specs: [["اتصال", "بلوتوث"], warranty],
  },
  {
    id: 9, title: "اسپیکر بلوتوثی آنیس Boom 20", image: img("speaker"), price: 3400000, stock: 9, categories: ["audio"],
    colors: [black], tags: ["بلوتوث", "ضدآب"], specs: [["اتصال", "بلوتوث"], ["مقاومت", "در برابر آب"], warranty],
  },
  {
    id: 10, title: "پاوربانک زایترون PowerGo 20K", image: img("powerbank"), price: 1450000, compareAt: 1750000, stock: 20, categories: ["power"], salesRank: 7,
    colors: [white], tags: ["شارژ سریع", "Type-C"], specs: [["خروجی", "USB و Type-C"], ["شارژ", "سریع"], warranty],
  },
];

export const pixelCatalog = createCatalog(categories, products);
