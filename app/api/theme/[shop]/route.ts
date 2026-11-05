import type { NextRequest } from "next/server";
import { resolveShop } from "@/lib/shops";
import { getShopThemeId, saveShopThemeId } from "@/lib/theme-store";
import { isThemeId } from "@/lib/themes";

type Ctx = { params: Promise<{ shop: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { shop } = await params;
  const themeId = await getShopThemeId(shop);
  if (!themeId) return Response.json({ error: "فروشگاه پیدا نشد" }, { status: 404 });
  return Response.json({ themeId });
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const shop = resolveShop((await params).shop);
  if (!shop) return Response.json({ error: "فروشگاه پیدا نشد" }, { status: 404 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "بدنه درخواست JSON معتبر نیست" }, { status: 400 });
  }
  const themeId = (body as { themeId?: unknown } | null)?.themeId;
  if (!isThemeId(themeId)) return Response.json({ error: "تم نامعتبر است" }, { status: 400 });

  await saveShopThemeId(shop, themeId);
  return Response.json({ ok: true, themeId });
}
