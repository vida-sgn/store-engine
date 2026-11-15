/** شکل داده‌هایی که API بک‌اند برمی‌گرداند (هم‌نام با JSON سرور) */

import type { Tone } from "@/components/admin/ui";

export interface Variant {
  id?: number;
  color_name: string;
  color_hex: string;
  size: string;
  guarantee_id: number | null;
  guarantee_name?: string;
  sku: string;
  price: number | null;
  compare_at_price: number | null;
  is_default: boolean;
  stock: number | null;
}

export interface Product {
  id: number;
  title: string;
  slug: string;
  sku: string;
  brand_id: number | null;
  summary: string;
  description: string;
  images: string[];
  highlights: string[];
  specs: { key: string; value: string }[];
  status: "draft" | "active" | "archived";
  is_inquiry: boolean;
  weight: number;
  seo_title: string;
  seo_description: string;
  category_ids: number[];
  tag_ids: number[];
  variants: Variant[];
  total_stock: number;
}

export interface ProductSummary {
  id: number;
  title: string;
  slug: string;
  sku: string;
  image: string;
  brand_name: string;
  price: number;
  compare_at_price: number | null;
  status: Product["status"];
  is_inquiry: boolean;
  total_stock: number;
  variant_count: number;
  created_at: string;
}

export interface OrderItem {
  id: number;
  product_id: number | null;
  title: string;
  variant_label: string;
  image: string;
  unit_price: number;
  quantity: number;
  total: number;
}

export interface Address {
  receiver: string;
  phone: string;
  state: string;
  city: string;
  address: string;
  postal_code: string;
  plaque: string;
  unit: string;
}

export interface Order {
  id: number;
  number: string;
  user_id: number;
  status: string;
  status_label: string;
  next_statuses: string[];
  payment_method: string;
  payment_method_label: string;
  payment_status: "unpaid" | "paid" | "refunded";
  payment_ref: string;
  subtotal: number;
  discount_total: number;
  shipping_total: number;
  total: number;
  discount_code: string;
  carrier_name: string;
  tracking_code: string;
  customer_name: string;
  customer_mobile: string;
  address: Address;
  note: string;
  item_count: number;
  paid_at: string | null;
  created_at: string;
  items?: OrderItem[];
  events?: { from_status: string; to_status: string; to_label: string; note: string; user_name: string; created_at: string }[];
}

export interface OrderMeta {
  statuses: { key: string; label: string; next: string[] }[];
  payment_methods: { key: string; label: string; description: string }[];
}

export interface Named {
  id: number;
  name: string;
}

/** رنگ نشان هر وضعیت؛ وضعیت ناشناخته خاکستری می‌ماند */
export const statusTones: Record<string, Tone> = {
  pending_payment: "amber",
  processing: "blue",
  packed: "violet",
  shipped: "blue",
  delivered: "green",
  cancelled: "red",
  returned: "red",
};

export const paymentStatus: Record<Order["payment_status"], { label: string; tone: Tone }> = {
  unpaid: { label: "پرداخت‌نشده", tone: "amber" },
  paid: { label: "پرداخت‌شده", tone: "green" },
  refunded: { label: "برگشت وجه", tone: "red" },
};

export const productStatus: Record<Product["status"], { label: string; tone: Tone }> = {
  active: { label: "منتشرشده", tone: "green" },
  draft: { label: "پیش‌نویس", tone: "amber" },
  archived: { label: "بایگانی", tone: "slate" },
};
