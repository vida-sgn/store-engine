import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RenderPuck } from "@/components/puck/render-puck";
import type { PageData } from "@/components/storefront/page-data";
import { loadCatalog } from "@/lib/catalog/remote";
import { loadComparePage, loadListingPage, loadProductPage } from "@/lib/page-context";
import { getPageData, getPageTitle } from "@/lib/page-store";
import { findShop } from "@/lib/shop-lookup";
import { getDefaultPage } from "@/lib/templates";
import { getShopThemeId } from "@/lib/theme-store";

// چیدمان هر لحظه ممکن است از پنل ادمین منتشر شود؛ رندر باید همیشه تازه باشد
export const dynamic = "force-dynamic";

type StorefrontPageProps = {
  params: Promise<{ shopSlug: string; slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/**
 * هر آدرس ویتترین به یک صفحه Puck نگاشت می‌شود:
 * - /product/:id  → قالب «product» با داده همان محصول
 * - /category/:slug و /search → قالب «category» با پارامترهای فهرست
 * - /compare?ids= → قالب «compare» با مشخصات کالاهای انتخاب‌شده
 * - بقیه (home، about، contact، …) → صفحه هم‌نام
 * پس هر صفحه‌ای در صفحه‌ساز قابل طراحی است.
 */
async function resolveRoute(
  shopSlug: string,
  slug: string[] | undefined,
  query: Record<string, string | string[] | undefined>
): Promise<{ pageId: string; pageData: PageData | null } | null> {
  const [segment = "home", param] = slug ?? [];

  if (segment === "product") {
    const pageData = await loadProductPage(shopSlug, Number(param));
    return pageData ? { pageId: "product", pageData } : null;
  }
  if (segment === "category" || segment === "search") {
    const pageData = await loadListingPage(shopSlug, segment, param, query);
    return pageData ? { pageId: "category", pageData } : null;
  }
  if (segment === "compare") {
    return { pageId: "compare", pageData: await loadComparePage(shopSlug, query) };
  }
  return { pageId: segment, pageData: null };
}

async function loadPuckPage(shopSlug: string, pageId: string) {
  return (await getPageData(shopSlug, pageId)) ?? getDefaultPage(shopSlug, pageId, (await getShopThemeId(shopSlug)) ?? undefined);
}

export async function generateMetadata({ params, searchParams }: StorefrontPageProps): Promise<Metadata> {
  const { shopSlug, slug } = await params;
  const shopTitle = (await findShop(shopSlug))?.title ?? "فروشگاه";
  const route = await resolveRoute(shopSlug, slug, await searchParams);
  const pageData = route?.pageData;

  if (pageData?.kind === "product") {
    return {
      title: `خرید ${pageData.product.title}`,
      description: pageData.details?.summary.slice(0, 160),
    };
  }
  if (pageData?.kind === "listing") {
    return {
      title:
        pageData.categorySlug === null
          ? `جستجوی «${pageData.query}»`
          : (await loadCatalog((await findShop(shopSlug))?.slug ?? shopSlug)).getCategory(pageData.categorySlug)?.title ?? "همه کالاها",
    };
  }

  const data = route ? await loadPuckPage(shopSlug, route.pageId) : null;
  return {
    title: (data ? getPageTitle(data) : undefined) ?? shopTitle,
    description: `${shopTitle} — رندر شده با موتور Server-Driven UI`,
  };
}

export default async function StorefrontPage({ params, searchParams }: StorefrontPageProps) {
  const { shopSlug, slug } = await params;
  const shop = await findShop(shopSlug);

  if (!shop) {
    notFound();
  }

  const route = await resolveRoute(shop.slug, slug, await searchParams);
  if (!route) notFound();

  const data = await loadPuckPage(shopSlug, route.pageId);

  if (!data) {
    return (
      <main
        dir="rtl"
        className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center"
      >
        <span className="text-5xl">🧱</span>
        <h1 className="text-2xl font-bold text-slate-800">
          این صفحه هنوز ساخته نشده است
        </h1>
        <p className="max-w-md leading-7 text-slate-500">
          از پنل مدیریت، بلاک‌های این صفحه را بچینید و دکمه «انتشار» را بزنید تا
          همین‌جا به‌صورت Server-Driven رندر شود.
        </p>
        <Link
          href={`/admin/${shop.id}/builder/${route.pageId}`}
          className="rounded-xl bg-brand px-6 py-2.5 font-medium text-white transition hover:brightness-110"
        >
          رفتن به صفحه‌ساز
        </Link>
      </main>
    );
  }

  return (
    <main className="w-full pb-28 md:pb-4">
      <RenderPuck data={data} pageData={route.pageData} />
    </main>
  );
}
