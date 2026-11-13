/* eslint-disable @next/next/no-img-element -- لوگو و تصاویر دسته‌ها از CDN فروشگاه می‌آیند */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Flame,
  Heart,
  Home,
  LayoutGrid,
  Menu,
  PackageSearch,
  Phone,
  Search,
  ShoppingCart,
  Truck,
  User,
  X,
  Zap,
} from "lucide-react";
import { formatNumber } from "@/lib/catalog";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import { AddToCart } from "./product-card";
import { useStore } from "./store-context";

type HeaderShop = {
  title: string;
  logo?: string;
  tagline?: string;
  announcement?: string;
};

function Logo({ shop, href }: { shop: HeaderShop; href: string }) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2.5">
      {shop.logo ? (
        <img src={shop.logo} alt="" className="size-10 rounded-xl object-contain md:size-12" />
      ) : (
        <span className="grid size-10 place-items-center rounded-xl bg-brand text-lg font-black text-white">
          {shop.title.slice(0, 1)}
        </span>
      )}
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-black text-zinc-900 md:text-xl">{shop.title}</span>
        {shop.tagline ? (
          <span className="hidden text-[11px] text-zinc-500 md:block">{shop.tagline}</span>
        ) : null}
      </span>
    </Link>
  );
}

function SearchBox({ action, shopTitle, className }: { action: string; shopTitle: string; className?: string }) {
  return (
    <form action={action} role="search" className={cn("relative", className)}>
      <Search className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-zinc-400" />
      <input
        name="q"
        type="search"
        placeholder={`جستجو در ${shopTitle}…`}
        className="h-11 w-full rounded-xl bg-zinc-100 pe-4 ps-11 text-sm text-zinc-800 outline-none ring-brand/30 transition placeholder:text-zinc-400 focus:bg-white focus:ring-2"
      />
    </form>
  );
}

function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { shopSlug, basePath, catalog } = useStore();
  const { getProduct } = catalog;
  const { lines, count } = useCart(shopSlug);
  const items = Object.entries(lines)
    .map(([id, qty]) => ({ product: getProduct(Number(id)), qty }))
    .filter((item): item is { product: NonNullable<typeof item.product>; qty: number } => !!item.product);
  const total = items.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const saved = items.reduce(
    (sum, { product, qty }) => sum + ((product.compareAt ?? product.price) - product.price) * qty,
    0
  );

  return (
    <div className={cn("fixed inset-0 z-50", open ? "visible" : "invisible")} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={cn("absolute inset-0 bg-zinc-950/40 transition-opacity", open ? "opacity-100" : "opacity-0")}
      />
      <aside
        role="dialog"
        aria-label="سبد خرید"
        className={cn(
          "absolute inset-y-0 left-0 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <header className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
          <h2 className="font-bold text-zinc-900">
            سبد خرید <span className="text-sm font-normal text-zinc-500">({formatNumber(count)} کالا)</span>
          </h2>
          <button type="button" onClick={onClose} aria-label="بستن" className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100">
            <X className="size-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <ShoppingCart className="size-14 text-zinc-200" />
            <p className="font-bold text-zinc-800">سبد خرید شما خالی است</p>
            <p className="text-sm text-zinc-500">می‌توانید از پیشنهادهای امروز شروع کنید.</p>
            <button type="button" onClick={onClose} className="mt-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">
              ادامه خرید
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-zinc-100 overflow-y-auto px-5">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-3 py-4">
                  <img src={product.image} alt="" className="size-20 shrink-0 rounded-xl bg-zinc-50 object-contain p-1.5 mix-blend-multiply" />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <Link href={`${basePath}/product/${product.id}`} onClick={onClose} className="line-clamp-2 text-[13px] leading-6 text-zinc-700 hover:text-brand">
                      {product.title}
                    </Link>
                    <div className="flex items-center justify-between">
                      <AddToCart product={product} />
                      <span className="text-sm font-bold text-zinc-900">
                        {formatNumber(product.price * qty)} <span className="text-[11px] font-normal text-zinc-500">تومان</span>
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="space-y-3 border-t border-zinc-100 bg-zinc-50/80 px-5 py-4">
              {saved > 0 ? (
                <div className="flex justify-between text-sm text-brand">
                  <span>سود شما از این خرید</span>
                  <span className="font-bold">{formatNumber(saved)} تومان</span>
                </div>
              ) : null}
              <div className="flex justify-between font-bold text-zinc-900">
                <span>جمع سبد خرید</span>
                <span>{formatNumber(total)} تومان</span>
              </div>
              <Link
                href={`${basePath}/cart`}
                className="flex h-12 items-center justify-center rounded-xl bg-brand font-bold text-white shadow-sm shadow-brand/30 transition hover:brightness-110"
              >
                ثبت سفارش
              </Link>
              <p className="text-center text-[11px] text-zinc-500">امکان پرداخت اقساطی با اسنپ‌پی</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { basePath, catalog } = useStore();
  const { categories, categoryCover } = catalog;
  return (
    <div className={cn("fixed inset-0 z-50 md:hidden", open ? "visible" : "invisible")} aria-hidden={!open}>
      <div onClick={onClose} className={cn("absolute inset-0 bg-zinc-950/40 transition-opacity", open ? "opacity-100" : "opacity-0")} />
      <nav
        aria-label="دسته‌بندی کالاها"
        className={cn(
          "absolute inset-y-0 right-0 flex w-[82%] max-w-xs flex-col bg-white shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <header className="flex items-center justify-between border-b border-zinc-100 px-4 py-3.5">
          <span className="font-bold">دسته‌بندی کالاها</span>
          <button type="button" onClick={onClose} aria-label="بستن" className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100">
            <X className="size-5" />
          </button>
        </header>
        <ul className="flex-1 overflow-y-auto p-2">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`${basePath}/category/${category.slug}`}
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
              >
                <img src={categoryCover(category)} alt="" className="size-10 rounded-lg bg-zinc-50 object-contain p-1 mix-blend-multiply" />
                {category.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** نوار اسنپ‌پی بالای سایت، با رنگ، لوگو و متن خود فروشگاه */
function SnappPayTopBar({ text, logo }: { text: string; logo: string }) {
  return (
    <div className="bg-[#008ef9] text-white">
      <div className="mx-auto flex min-h-11 max-w-7xl items-center justify-center gap-2.5 px-4 py-1">
        <img src={logo} alt="Snapp Pay" className="h-7 w-auto sm:h-8" />
        <strong className="text-[13px] leading-5 font-extrabold sm:text-[17px] sm:leading-7">{text}</strong>
      </div>
    </div>
  );
}

export function StoreHeader({ shop }: { shop: HeaderShop }) {
  const { shopSlug, basePath, snappPay, catalog } = useStore();
  const { categories, categoryCover } = catalog;
  const { count } = useCart(shopSlug);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  // با اسکرول به پایین ردیف ناوبری جمع می‌شود تا هدر چسبان فضای کمتری بگیرد
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 140);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = cartOpen || menuOpen ? "hidden" : "";
  }, [cartOpen, menuOpen]);

  const cartBadge =
    count > 0 ? (
      <span className="absolute -top-1 -left-1 grid h-5 min-w-5 place-items-center rounded-full border-2 border-white bg-brand px-1 text-[10px] font-bold text-white">
        {formatNumber(count)}
      </span>
    ) : null;

  return (
    <>
      {snappPay ? (
        <SnappPayTopBar text={snappPay.topBarText} logo={snappPay.headerLogo} />
      ) : shop.announcement ? (
        <div className="bg-brand-ink text-white">
          <p className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-2 px-4 text-xs font-medium sm:text-[13px]">
            <Zap className="size-4 text-amber-300" />
            {shop.announcement}
          </p>
        </div>
      ) : null}

      <header data-store-header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-6">
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="منو" className="-ms-1 rounded-lg p-1.5 text-zinc-700 md:hidden">
            <Menu className="size-6" />
          </button>
          <Logo shop={shop} href={basePath} />
          <SearchBox action={`${basePath}/search`} shopTitle={shop.title} className="hidden flex-1 md:block md:max-w-xl" />
          <div className="ms-auto flex items-center gap-2">
            <Link
              href={`${basePath}/account`}
              className="hidden h-11 items-center gap-2 rounded-xl border border-zinc-200 px-3.5 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 md:flex"
            >
              <User className="size-5" />
              ورود | ثبت‌نام
            </Link>
            <Link
              href={`${basePath}/favorites`}
              aria-label="علاقه‌مندی‌ها"
              title="علاقه‌مندی‌ها"
              className="hidden size-11 place-items-center rounded-xl text-zinc-700 transition hover:bg-zinc-100 md:grid"
            >
              <Heart className="size-6" />
            </Link>
            <span className="hidden h-6 w-px bg-zinc-200 md:block" />
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="سبد خرید"
              className="relative grid size-11 place-items-center rounded-xl text-zinc-700 transition hover:bg-zinc-100"
            >
              <ShoppingCart className="size-6" />
              {cartBadge}
            </button>
          </div>
        </div>

        <div className="px-4 pb-3 md:hidden">
          <SearchBox action={`${basePath}/search`} shopTitle={shop.title} />
        </div>

        <nav
          aria-label="ناوبری اصلی"
          className={cn(
            "hidden overflow-hidden transition-[max-height,opacity] duration-300 md:block",
            compact ? "max-h-0 opacity-0" : "max-h-14 opacity-100"
          )}
        >
          <div className="mx-auto flex h-11 max-w-7xl items-center gap-1 px-4 text-[13px] text-zinc-600">
            <div className="group/mega relative">
              <button type="button" className="flex h-11 items-center gap-1.5 font-bold text-zinc-900">
                <LayoutGrid className="size-4" />
                دسته‌بندی کالاها
                <ChevronDown className="size-3.5 transition group-hover/mega:rotate-180" />
              </button>
              <div className="invisible absolute top-full right-0 z-50 w-[560px] translate-y-1 rounded-2xl border border-zinc-100 bg-white p-3 opacity-0 shadow-xl transition group-hover/mega:visible group-hover/mega:translate-y-0 group-hover/mega:opacity-100">
                <ul className="grid grid-cols-3 gap-1">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <Link
                        href={`${basePath}/category/${category.slug}`}
                        className="flex items-center gap-2.5 rounded-xl p-2 text-zinc-700 transition hover:bg-zinc-50 hover:text-brand"
                      >
                        <img src={categoryCover(category)} alt="" className="size-10 rounded-lg bg-zinc-50 object-contain p-1 mix-blend-multiply" />
                        {category.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <span className="mx-2 h-4 w-px bg-zinc-200" />
            <Link href={`${basePath}#deals`} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition hover:bg-zinc-50 hover:text-brand">
              <Zap className="size-4" /> پیشنهاد لحظه‌ای
            </Link>
            <Link href={`${basePath}/category/all?sort=bestsellers`} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition hover:bg-zinc-50 hover:text-brand">
              <Flame className="size-4" /> پرفروش‌ترین‌ها
            </Link>
            <Link href={`${basePath}/order-tracking`} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition hover:bg-zinc-50 hover:text-brand">
              <PackageSearch className="size-4" /> پیگیری سفارش
            </Link>
            <Link href={`${basePath}/contact`} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition hover:bg-zinc-50 hover:text-brand">
              <Phone className="size-4" /> تماس با ما
            </Link>
            <span className="ms-auto flex items-center gap-1.5 text-xs text-zinc-500">
              <Truck className="size-4 text-brand" /> ارسال سریع برای فردا
            </span>
          </div>
        </nav>
      </header>

      <nav
        aria-label="ناوبری موبایل"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-zinc-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        {[
          { label: "خانه", icon: Home, href: basePath },
          { label: "دسته‌بندی", icon: LayoutGrid, onClick: () => setMenuOpen(true) },
          { label: "سبد خرید", icon: ShoppingCart, onClick: () => setCartOpen(true), badge: true },
          { label: "حساب من", icon: User, href: `${basePath}/account` },
        ].map((item) => {
          const content = (
            <>
              <span className="relative">
                <item.icon className="size-6" />
                {item.badge ? cartBadge : null}
              </span>
              <span className="text-[11px]">{item.label}</span>
            </>
          );
          const className = "flex h-16 flex-col items-center justify-center gap-1 text-zinc-600 active:text-brand";
          return item.href ? (
            <Link key={item.label} href={item.href} className={className}>
              {content}
            </Link>
          ) : (
            <button key={item.label} type="button" onClick={item.onClick} className={className}>
              {content}
            </button>
          );
        })}
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
