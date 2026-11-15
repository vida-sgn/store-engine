/**
 * منوی پنل مدیریت (هم‌ساختار با پنل مثلث مارکت).
 * هر مورد دسترسی لازمش را می‌گوید؛ سایدبار فقط مواردی را نشان می‌دهد که نقش کاربر اجازه دارد.
 */

import type { LucideIcon } from "lucide-react";
import {
  BadgePercent,
  Boxes,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutTemplate,
  Package,
  Palette,
  PlusCircle,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Tags,
  Truck,
  Users,
  Warehouse,
  Award,
  Bookmark,
} from "lucide-react";

export interface NavItem {
  label: string;
  /** مسیر نسبی به /admin/{shop}؛ رشته خالی یعنی داشبورد */
  href: string;
  icon: LucideIcon;
  permission: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  { label: "", items: [{ label: "داشبورد", href: "", icon: LayoutDashboard, permission: "dashboard.view" }] },
  {
    label: "محصولات",
    items: [
      { label: "همه محصولات", href: "/products", icon: Package, permission: "product.view" },
      { label: "افزودن محصول", href: "/products/new", icon: PlusCircle, permission: "product.manage" },
      { label: "دسته‌بندی‌ها", href: "/categories", icon: FolderTree, permission: "product.view" },
      { label: "برندها", href: "/brands", icon: Award, permission: "product.view" },
      { label: "برچسب‌ها", href: "/tags", icon: Tags, permission: "product.view" },
      { label: "گارانتی‌ها", href: "/guarantees", icon: Bookmark, permission: "product.view" },
      { label: "گالری تصاویر", href: "/gallery", icon: ImageIcon, permission: "media.manage" },
    ],
  },
  {
    label: "سفارش‌ها",
    items: [
      { label: "همه سفارش‌ها", href: "/orders", icon: ShoppingCart, permission: "order.view" },
      { label: "ثبت سفارش دستی", href: "/orders/new", icon: PlusCircle, permission: "order.manage" },
    ],
  },
  {
    label: "سیستم انبارداری",
    items: [
      { label: "وضعیت موجودی", href: "/inventory", icon: Boxes, permission: "inventory.view" },
      { label: "انبارها", href: "/warehouses", icon: Warehouse, permission: "inventory.view" },
    ],
  },
  {
    label: "مارکتینگ و کاربران",
    items: [
      { label: "کدهای تخفیف", href: "/discounts", icon: BadgePercent, permission: "discount.manage" },
      { label: "کاربران", href: "/customers", icon: Users, permission: "customer.view" },
      { label: "نقش‌ها و دسترسی‌ها", href: "/roles", icon: ShieldCheck, permission: "role.manage" },
    ],
  },
  {
    label: "تنظیمات",
    items: [
      { label: "روش‌های ارسال", href: "/carriers", icon: Truck, permission: "order.view" },
      { label: "تنظیمات فروشگاه", href: "/settings", icon: Settings, permission: "setting.manage" },
      { label: "صفحه‌ساز", href: "/builder/home", icon: LayoutTemplate, permission: "page.manage" },
      { label: "تم فروشگاه", href: "/theme", icon: Palette, permission: "page.manage" },
    ],
  },
];
