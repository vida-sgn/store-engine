import { notFound } from "next/navigation";
import { ChatWidget } from "@/components/storefront/chat-widget";
import { CompareTray } from "@/components/storefront/compare-tray";
import { ThemeFooter, ThemeHeader } from "@/components/themes";
import { StoreProvider } from "@/components/storefront/store-context";
import { forClient, loadCatalogData } from "@/lib/catalog/remote";
import { shopTheme, shopThemeVars } from "@/lib/shops";
import { resolveShopWithTheme } from "@/lib/theme-store";
import { cn } from "@/lib/utils";

export default async function StorefrontLayout({
  children,
  params,
}: LayoutProps<"/store/[shopSlug]">) {
  const { shopSlug } = await params;
  const shop = await resolveShopWithTheme(shopSlug);

  if (!shop) {
    notFound();
  }

  // رنگ‌ها و فونت تیتر تم فروشگاه به‌صورت متغیر CSS تزریق می‌شوند (bg-brand، bg-page، font-display)
  const themeVars = shopThemeVars(shop) as React.CSSProperties;
  const catalogData = forClient(await loadCatalogData(shop.slug));

  return (
    <StoreProvider shopSlug={shop.slug} shopTitle={shop.title} snappPay={shop.snappPay} themeId={shop.themeId} catalogData={catalogData}>
      <div dir="rtl" style={themeVars} className={cn("flex min-h-screen flex-col bg-page text-ink", shopTheme(shop).dark && "theme-dark")}>
        <ThemeHeader
          themeId={shop.themeId}
          shop={{
            title: shop.title,
            logo: shop.logo,
            tagline: shop.tagline,
            announcement: shop.announcement,
          }}
        />
        <div className="flex-1">{children}</div>
        <ThemeFooter themeId={shop.themeId} title={shop.title} basePath={`/store/${shop.slug}`} shopSlug={shop.slug} />
        <CompareTray />
        <ChatWidget />
      </div>
    </StoreProvider>
  );
}
