import type { NextRequest } from "next/server";
import { getPageData, isPuckData, savePageData } from "@/lib/page-store";
import { getDefaultPage } from "@/lib/templates";
import { getShopThemeId } from "@/lib/theme-store";

type Ctx = { params: Promise<{ shop: string; pageId: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { shop, pageId } = await params;
  const data = (await getPageData(shop, pageId)) ?? getDefaultPage(shop, pageId, (await getShopThemeId(shop)) ?? undefined);

  if (!data) {
    return Response.json({ error: "صفحه‌ای برای این فروشگاه منتشر نشده است" }, { status: 404 });
  }
  return Response.json(data);
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { shop, pageId } = await params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "بدنه درخواست JSON معتبر نیست" }, { status: 400 });
  }

  if (!isPuckData(body)) {
    return Response.json({ error: "ساختار داده صفحه معتبر نیست" }, { status: 400 });
  }

  await savePageData(shop, pageId, body);
  return Response.json({ ok: true });
}
