import { notFound } from "next/navigation";
import { AdminProvider } from "@/components/admin/session";
import { AdminShell } from "@/components/admin/shell";
import { findShop } from "@/lib/shop-lookup";

/** قاب پنل مدیریت فروشگاه؛ همه صفحه‌های این گروه پشت ورود ادمین و داخل سایدبار رندر می‌شوند. */
export default async function PanelLayout({ children, params }: LayoutProps<"/admin/[shopId]">) {
  const { shopId } = await params;
  const shop = await findShop(shopId);
  if (!shop) notFound();

  return (
    <AdminProvider tenant={shop.slug} shopTitle={shop.title} basePath={`/admin/${shopId}`}>
      <AdminShell storeHref={`/store/${shop.slug}`}>{children}</AdminShell>
    </AdminProvider>
  );
}
