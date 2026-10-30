import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RenderPuck } from "@/components/puck/render-puck";
import { getPageData, getPageTitle } from "@/lib/page-store";
import { resolveShop } from "@/lib/shops";

// چیدمان هر لحظه ممکن است از پنل ادمین منتشر شود؛ رندر باید همیشه تازه باشد
export const dynamic = "force-dynamic";

type StorefrontPageProps = {
  params: Promise<{ shopSlug: string; slug?: string[] }>;
};

export async function generateMetadata({
  params,
}: StorefrontPageProps): Promise<Metadata> {
  const { shopSlug, slug } = await params;
  const pageId = slug?.[0] || "home";
  const shop = resolveShop(shopSlug);
  const data = await getPageData(shopSlug, pageId);

  return {
    title: (data ? getPageTitle(data) : undefined) ?? shop?.title ?? "فروشگاه",
    description: `${shop?.title ?? "فروشگاه"} — رندر شده با موتور Server-Driven UI`,
  };
}

export default async function StorefrontPage({ params }: StorefrontPageProps) {
  const { shopSlug, slug } = await params;
  const pageId = slug?.[0] || "home";
  const shop = resolveShop(shopSlug);

  if (!shop) {
    notFound();
  }

  const data = await getPageData(shopSlug, pageId);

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
          className="rounded-xl bg-indigo-600 px-6 py-2.5 font-medium text-white transition hover:bg-indigo-500"
        >
          رفتن به صفحه‌ساز
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4">
      <RenderPuck data={data} />
    </main>
  );
}
