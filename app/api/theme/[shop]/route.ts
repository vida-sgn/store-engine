import type { NextRequest } from "next/server";
import { rm } from "node:fs/promises";
import path from "node:path";
import { backendFetch, isUnavailable } from "@/lib/backend";
import { findShop } from "@/lib/shop-lookup";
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
  const shop = await findShop((await params).shop);
  if (!shop) return Response.json({ error: "فروشگاه پیدا نشد" }, { status: 404 });

  // فروشگاهی که در بک‌اند هست فقط با نشست کارمند همان فروشگاه قابل تغییر است؛ فروشگاه‌های
  // نمایشی فرانت‌اند (که در بک‌اند نیستند) مثل قبل آزادند
  const me = await backendFetch<{ data: { user: { is_staff: boolean } } }>(shop.slug, "/auth/me", { cookie: req.headers.get("cookie") });
  if (!isUnavailable(me) && !me.data?.data.user.is_staff) {
    return Response.json({ error: "برای تغییر تم وارد پنل مدیریت شوید" }, { status: 401 });
  }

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