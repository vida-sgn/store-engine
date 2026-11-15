import type { NextRequest } from "next/server";
import { forClient, loadCatalogData } from "@/lib/catalog/remote";
import { findShop } from "@/lib/shop-lookup";

type Ctx = { params: Promise<{ shop: string }> };

/** کاتالوگ فروشگاه برای صفحه‌ساز (کلاینت)؛ همان داده‌ای که ویتترین سمت سرور می‌خواند */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const { shop } = await params;
  const resolved = await findShop(shop);
  if (!resolved) return Response.json({ error: "فروشگاه پیدا نشد" }, { status: 404 });
  return Response.json(forClient(await loadCatalogData(resolved.slug)));
}
