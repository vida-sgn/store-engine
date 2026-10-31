import { notFound } from "next/navigation";
import { ChatWidget } from "@/components/storefront/chat-widget";
import { CompareTray } from "@/components/storefront/compare-tray";
import { StoreFooter } from "@/components/storefront/store-footer";
import { StoreHeader } from "@/components/storefront/store-header";
import { StoreProvider } from "@/components/storefront/store-context";
import { resolveShop } from "@/lib/shops";

export default async function StorefrontLayout({
  children,
  params,
}: LayoutProps<"/store/[shopSlug]">) {
  const { shopSlug } = await params;
  const shop = resolveShop(shopSlug);

  if (!shop) {
    notFound();
  }

  // رنگ برند هر فروشگاه به‌صورت متغیر CSS تزریق می‌شود و کلاس‌های bg-brand/text-brand از آن می‌خوانند
  const themeVars = {
    "--brand": shop.theme.brand,
    "--brand-ink": shop.theme.brandInk,
  } as React.CSSProperties;

  return (
    <StoreProvider shopSlug={shop.slug} shopTitle={shop.title} snappPay={shop.snappPay}>
      <div dir="rtl" style={themeVars} className="flex min-h-screen flex-col bg-zinc-100/70">
        <StoreHeader
          shop={{
            title: shop.title,
            logo: shop.logo,
            tagline: shop.tagline,
            announcement: shop.announcement,
          }}
        />
        <div className="flex-1">{children}</div>
        <StoreFooter title={shop.title} basePath={`/store/${shop.slug}`} />
        <CompareTray />
        <ChatWidget />
      </div>
    </StoreProvider>
  );
}
