import type { NextRequest } from "next/server";
import { loadComparePage, loadListingPage, loadProductPage, PREVIEW_PRODUCT_ID } from "@/lib/page-context";

type Ctx = { params: Promise<{ pageId: string }> };

/**
 * داده نمونه برای پیش‌نمایش صفحه‌های قالبی در صفحه‌ساز.
 * جزئیات محصول فقط سمت سرور import می‌شود، پس ادیتور (کلاینت) آن را از اینجا می‌گیرد.
 */
export async function GET(req: NextRequest, { params }: Ctx) {
  const { pageId } = await params;
  const search = req.nextUrl.searchParams;

  if (pageId === "product") {
    const data = await loadProductPage(search.get("shop") ?? "preview", Number(search.get("product")) || PREVIEW_PRODUCT_ID);
    return data ? Response.json(data) : Response.json({ error: "محصول پیدا نشد" }, { status: 404 });
  }
  if (pageId === "category") {
    return Response.json(loadListingPage("category", search.get("category") ?? "all", {}));
  }
  if (pageId === "compare") {
    return Response.json(loadComparePage({ ids: search.get("ids") ?? "177,147,140" }));
  }
  return Response.json(null);
}
