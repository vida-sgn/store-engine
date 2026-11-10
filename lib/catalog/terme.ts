import { createCatalog, type Category, type Product } from "./core";

/**
 * کاتالوگ نمونه تم «ترمه» (پوشاک). عکس‌ها از Unsplash (public/demo/terme) و
 * قیمت‌ها نمونه‌اند تا تم با داده واقعی‌نما دیده شود؛ برای فروشگاه واقعی از API می‌آیند.
 */
const img = (name: string) => `/demo/terme/${name}.jpg`;

const colors = {
  camel: { name: "شتری", hex: "#a8896c" },
  black: { name: "مشکی", hex: "#111111" },
  cream: { name: "کرم", hex: "#e7e0d4" },
  navy: { name: "سرمه‌ای", hex: "#1e3a5f" },
  gray: { name: "طوسی", hex: "#9ca3af" },
  brown: { name: "قهوه‌ای", hex: "#6b4226" },
  white: { name: "سفید", hex: "#f8f8f6" },
};

const apparel = ["XS", "S", "M", "L", "XL"];
const shoes = ["۳۹", "۴۰", "۴۱", "۴۲", "۴۳", "۴۴"];

const categories: Category[] = [
  { slug: "women", title: "زنانه", coverProductId: 1, image: img("hero-coat") },
  { slug: "men", title: "مردانه", coverProductId: 6, image: img("suit") },
  { slug: "coats", title: "پالتو و کت", coverProductId: 1, image: img("coat2") },
  { slug: "knit", title: "بافت و پیراهن", coverProductId: 4, image: img("shirt") },
  { slug: "bags", title: "کیف", coverProductId: 8, image: img("bag") },
  { slug: "shoes", title: "کفش", coverProductId: 10, image: img("shoes") },
  { slug: "accessories", title: "اکسسوری", coverProductId: 11, image: img("watch") },
];

const care: [string, string][] = [
  ["شست‌وشو", "خشکشویی یا شست‌وشوی دستی با آب سرد"],
  ["اتو", "حرارت ملایم از پشت پارچه"],
];

const products: Product[] = [
  {
    id: 1, title: "پالتو پشمی کمربنددار ترمه", image: img("hero-coat"), images: [img("hero-coat"), img("coat2")],
    price: 12800000, compareAt: 15000000, stock: 6, categories: ["women", "coats"], salesRank: 1, isNew: true,
    colors: [colors.camel, colors.black, colors.cream], sizes: apparel, soldOutSizes: ["XL"],
    summary: "پالتو بلند با کمربند هم‌رنگ و یقه برگردان؛ مناسب روزهای سرد و ست با بافت و چکمه.",
    specs: [["جنس", "پشم و پلی‌استر"], ["آستر", "ساتن"], ["قد", "بلند، زیر زانو"], ["بستن", "دکمه و کمربند"], ...care],
  },
  {
    id: 2, title: "بافت پشمی یقه‌گرد نویان", image: img("knit2"), images: [img("knit2"), img("knit")],
    price: 2450000, stock: 14, categories: ["women", "knit"], salesRank: 3, isNew: true,
    colors: [colors.brown, colors.cream, colors.gray], sizes: apparel,
    summary: "بافت نرم یقه‌گرد با بافت درشت؛ زیر پالتو یا به‌تنهایی.",
    specs: [["جنس", "پشم و اکریلیک"], ["فرم", "آزاد"], ...care],
  },
  {
    id: 3, title: "بافت طوسی آستین‌بلند نویان", image: img("knit"), price: 1980000, compareAt: 2400000, stock: 9,
    categories: ["women", "knit"], colors: [colors.gray, colors.black], sizes: apparel, salesRank: 6,
    summary: "بافت سبک روزمره با آستین بلند و لبه کشباف.", specs: [["جنس", "نخ و اکریلیک"], ...care],
  },
  {
    id: 4, title: "پیراهن کتان سفید آرماند", image: img("shirt"), price: 1350000, stock: 22, categories: ["men", "women", "knit"],
    colors: [colors.white, colors.navy], sizes: apparel, salesRank: 4,
    summary: "پیراهن کتان دکمه‌دار با یقه کلاسیک؛ برای محیط کار و بیرون.", specs: [["جنس", "کتان"], ["یقه", "کلاسیک"], ...care],
  },
  {
    id: 5, title: "کت تک فاستونی بی‌سوت", image: img("suit2"), images: [img("suit2"), img("suit")], price: 7900000, stock: 5,
    categories: ["men", "coats"], colors: [colors.black, colors.navy], sizes: ["۴۶", "۴۸", "۵۰", "۵۲", "۵۴"], isNew: true,
    summary: "کت تک جذب با دو دکمه؛ ست با شلوار پارچه‌ای یا جین.", specs: [["جنس", "فاستونی"], ["فرم", "جذب"], ...care],
  },
  {
    id: 6, title: "کت‌وشلوار سرمه‌ای بی‌سوت", image: img("suit"), images: [img("suit"), img("suit2")], price: 14500000, stock: 4,
    categories: ["men", "coats"], colors: [colors.navy], sizes: ["۴۶", "۴۸", "۵۰", "۵۲", "۵۴"], salesRank: 2,
    summary: "کت‌وشلوار رسمی با برش امروزی؛ مناسب مراسم و جلسات کاری.", specs: [["جنس", "فاستونی"], ["آستر", "ویسکوز"], ...care],
  },
  {
    id: 7, title: "کیف دوشی چرم طبیعی چرمینه", image: img("bag2"), price: 4200000, stock: 7, categories: ["bags", "accessories"],
    colors: [colors.brown], sizes: ["تک‌سایز"], salesRank: 5,
    summary: "کیف دوشی جادار با چرم طبیعی و بند قابل تنظیم.", specs: [["جنس", "چرم طبیعی گاوی"], ["آستر", "پارچه کتان"]],
  },
  {
    id: 8, title: "کیف ساچل طوسی چرمینه", image: img("bag"), price: 3600000, compareAt: 4100000, stock: 3, categories: ["bags", "accessories"],
    colors: [colors.gray], sizes: ["تک‌سایز"], summary: "کیف ساچل با سگک‌های طلایی و دسته کوتاه.", specs: [["جنس", "چرم مصنوعی"]],
  },
  {
    id: 9, title: "لوفر چرم طبیعی پایا", image: img("loafers"), price: 3900000, stock: 10, categories: ["shoes"],
    colors: [colors.brown, colors.black], sizes: shoes, soldOutSizes: ["۴۴"], salesRank: 7,
    summary: "لوفر راحت با زیره نرم؛ برای استایل‌های نیمه‌رسمی.", specs: [["رویه", "چرم طبیعی"], ["زیره", "لاستیک"]],
  },
  {
    id: 10, title: "کفش بنددار چرم پایا", image: img("shoes"), price: 4300000, stock: 8, categories: ["shoes", "men"],
    colors: [colors.brown], sizes: shoes, summary: "کفش کلاسیک بنددار با رویه چرم براق.", specs: [["رویه", "چرم طبیعی"], ["زیره", "چرم"]],
  },
  {
    id: 11, title: "ساعت مچی بند چرم زمان", image: img("watch"), price: 2750000, stock: 12, categories: ["accessories"],
    colors: [colors.brown], sizes: ["تک‌سایز"], summary: "ساعت عقربه‌ای با صفحه نقره‌ای و بند چرم قهوه‌ای.",
    specs: [["بند", "چرم"], ["صفحه", "عقربه‌ای"]],
  },
  {
    id: 12, title: "کت چرم کوتاه ترمه", image: img("jacket"), price: 9600000, compareAt: 11200000, stock: 4, categories: ["women", "coats"],
    colors: [colors.black, colors.brown], sizes: apparel, summary: "کت چرم کوتاه با زیپ مورب؛ همراه همیشگی جین و بافت.",
    specs: [["جنس", "چرم مصنوعی"], ["آستر", "ساتن"]],
  },
];

export const termeCatalog = createCatalog(categories, products);
