import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RenderPuck } from "@/components/puck/render-puck";
import { ListingPage } from "@/components/storefront/listing-page";
import { ProductPage } from "@/components/storefront/product-page";
import { getCategory, getProduct, sortOptions, type SortKey } from "@/lib/catalog";
import { getPageData, getPageTitle } from "@/lib/page-store";
import { resolveShop } from "@/lib/shops";
import { getDefaultPage } from "@/lib/templates";

// چیدمان هر لحظه ممکن است از پنل ادمین منتشر شود؛ رندر باید همیشه تازه باشد
export const dynamic = "force-dynamic";

type StorefrontPageProps = {
  params: Promise<{ shopSlug: string; slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

function parseSort(value: string, fallback: SortKey): SortKey {
  return sortOptions.some((o) => o.value === value) ? (value as SortKey) : fallback;
}

/** صفحات کاتالوگ (دسته، جستجو، محصول) کدمحورند؛ بقیه مسیرها از چیدمان Puck می‌آیند */
async function loadPuckPage(shopSlug: string, pageId: string) {
  return (await getPageData(shopSlug, pageId)) ?? getDefaultPage(shopSlug, pageId);
}

export async function generateMetadata({ params, searchParams }: StorefrontPageProps): Promise<Metadata> {
  const { shopSlug, slug } = await params;
  const [pageId = "home", param] = slug ?? [];
  const shopTitle = resolveShop(shopSlug)?.title ?? "فروشگاه";

  if (pageId === "product") {
    const product = getProduct(Number(param));
    return { title: product ? `خرید ${product.title}` : shopTitle };
  }
  if (pageId === "category") {
    return { title: getCategory(param)?.title ?? "همه کالاها" };
  }
  if (pageId === "search") {
    return { title: `جستجوی «${first((await searchParams).q)}»` };
  }

  const data = await loadPuckPage(shopSlug, pageId);
  return {
    title: (data ? getPageTitle(data) : undefined) ?? shopTitle,
    description: `${shopTitle} — رندر شده با موتور Server-Driven UI`,
  };
}

export default async function StorefrontPage({ params, searchParams }: StorefrontPageProps) {
  const { shopSlug, slug } = await params;
  const [pageId = "home", param] = slug ?? [];
  const shop = resolveShop(shopSlug);

  if (!shop) {
    notFound();
  }

  const basePath = `/store/${shop.slug}`;
  const query = await searchParams;

  if (pageId === "product") {
    const product = getProduct(Number(param));
    if (!product) notFound();
    return <ProductPage product={product} basePath={basePath} />;
  }

  if (pageId === "category" || pageId === "search") {
    const isSearch = pageId === "search";
    const categorySlug = isSearch ? null : param || "all";
    if (categorySlug && categorySlug !== "all" && !getCategory(categorySlug)) notFound();
    return (
      <ListingPage
        basePath={basePath}
        categorySlug={categorySlug}
        query={first(query.q)}
        sort={parseSort(first(query.sort), isSearch ? "bestsellers" : "newest")}
        availableOnly={first(query.available) === "1"}
      />
    );
  }

  const data = await loadPuckPage(shopSlug, pageId);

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
          href={`/admin/${shop.id}/builder/${pageId}`}
          className="rounded-xl bg-brand px-6 py-2.5 font-medium text-white transition hover:brightness-110"
        >
          رفتن به صفحه‌ساز
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-4">
      <RenderPuck data={data} />
    </main>
  );
}
