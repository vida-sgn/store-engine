import type { NextRequest } from "next/server";
import { loadComparePage, loadListingPage, loadProductPage, previewCompareIds, previewProductId } from "@/lib/page-context";

type Ctx = { params: Promise<{ pageId: string }> };

/**
 * داده نمونه برای پیش‌نمایش صفحه‌های قالبی در صفحه‌ساز.
 * جزئیات محصول فقط سمت سرور import می‌شود، پس ادیتور (کلاینت) آن را از اینجا می‌گیرد.
 */
export async function GET(req: NextRequest, { params }: Ctx) {
  const { pageId } = await params;
  const search = req.nextUrl.searchParams;
  const shop = search.get("shop") ?? "mosalas";

  if (pageId === "product") {
    const data = await loadProductPage(shop, Number(search.get("product")) || (await previewProductId(shop)));
    return data ? Response.json(data) : Response.json({ error: "محصول پیدا نشد" }, { status: 404 });
  }
  if (pageId === "category") {
    return Response.json(await loadListingPage(shop, "category", search.get("category") ?? "all", {}));
  }
  if (pageId === "compare") {
    return Response.json(await loadComparePage(shop, { ids: search.get("ids") ?? (await previewCompareIds(shop)) }));
  }
  return Response.json(null);
}
