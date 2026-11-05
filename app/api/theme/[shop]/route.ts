import type { NextRequest } from "next/server";
import { rm } from "node:fs/promises";
import path from "node:path";
import { resolveShop } from "@/lib/shops";
import { templatePages } from "@/lib/templates";
import { getShopThemeConfig, saveShopThemeId } from "@/lib/theme-store";
import { isThemeId } from "@/lib/themes";

type Ctx = { params: Promise<{ shop: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const { shop } = await params;
  const config = await getShopThemeConfig(shop);
  if (!config) return Response.json({ error: "فروشگاه پیدا نشد" }, { status: 404 });
  return Response.json(config);
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const shop = resolveShop((await params).shop);
  if (!shop) return Response.json({ error: "فروشگاه پیدا نشد" }, { status: 404 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "بدنه درخواست JSON معتبر نیست" }, { status: 400 });
  }

  const themeId = body?.themeId;
  if (!isThemeId(themeId)) return Response.json({ error: "تم نامعتبر است" }, { status: 400 });

  const customColors =
    body.customColors === null
      ? null
      : typeof body.customColors === "object" && body.customColors !== null
        ? (body.customColors as { brand?: string; brandInk?: string })
        : undefined;

  await saveShopThemeId(shop, themeId, customColors);

  // اگر ادمین گزینه «اعمال چیدمان پیش‌فرض تم» را زده باشد، صفحات قبلی پاک می‌شوند تا قالب تم جدید بارگذاری شود
  if (body.applyTemplates === true) {
    const pagesDir = path.join(process.cwd(), ".data", "pages");
    await Promise.all(
      templatePages.map((p) =>
        rm(path.join(pagesDir, `${shop.slug}-${p.id}.json`), { force: true }).catch(() => undefined)
      )
    );
  }

  const updated = await getShopThemeConfig(shop.slug);
  return Response.json({ ok: true, ...updated });
}