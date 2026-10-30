export interface MockProduct {
  id: number;
  name: string;
  price: string;
  stock: number;
  status: "active" | "draft" | "archived";
  emoji: string;
}

/** دیتای نمونه محصولات؛ تا اتصال بک‌اند Go برقرار شود جواب می‌دهد. */
export const mockProducts: MockProduct[] = [
  { id: 1, name: "کفش ورزشی نایک", price: "۲,۵۰۰,۰۰۰ تومان", stock: 14, status: "active", emoji: "👟" },
  { id: 2, name: "تیشرت نخی کلاسیک", price: "۴۵۰,۰۰۰ تومان", stock: 52, status: "active", emoji: "👕" },
  { id: 3, name: "کوله پشتی روزمره", price: "۱,۲۰۰,۰۰۰ تومان", stock: 8, status: "active", emoji: "🎒" },
  { id: 4, name: "ساعت هوشمند ورزشی", price: "۳,۸۰۰,۰۰۰ تومان", stock: 0, status: "draft", emoji: "⌚" },
  { id: 5, name: "هدفون بی‌سیم", price: "۲,۹۵۰,۰۰۰ تومان", stock: 23, status: "active", emoji: "🎧" },
  { id: 6, name: "ماگ حرارتی", price: "۱۸۰,۰۰۰ تومان", stock: 40, status: "archived", emoji: "☕" },
];

export const productStatusLabels: Record<MockProduct["status"], string> = {
  active: "فعال",
  draft: "پیش‌نویس",
  archived: "بایگانی",
};
