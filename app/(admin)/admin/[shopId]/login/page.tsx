import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findShop } from "@/lib/shop-lookup";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "ورود به پنل مدیریت" };

export default async function AdminLoginPage({ params, searchParams }: PageProps<"/admin/[shopId]/login">) {
  const { shopId } = await params;
  const { next } = await searchParams;
  const shop = await findShop(shopId);
  if (!shop) notFound();

  const basePath = `/admin/${shopId}`;
  // فقط بازگشت به مسیرهای همین پنل مجاز است (جلوگیری از open redirect)
  const target = typeof next === "string" && next.startsWith(`${basePath}`) && !next.startsWith(`${basePath}/login`) ? next : basePath;

  return (
    <main dir="rtl" className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          {shop.logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- لوگو از دامنه فروشگاه می‌آید
            <img src={shop.logo} alt={shop.title} className="h-12 w-auto" />
          ) : (
            <span className="text-2xl font-black text-slate-800">{shop.title}</span>
          )}
          <h1 className="text-lg font-bold text-slate-800">ورود به پنل مدیریت {shop.title}</h1>
        </div>
        <LoginForm tenant={shop.slug} target={target} />
      </div>
    </main>
  );
}
