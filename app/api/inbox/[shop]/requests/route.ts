import type { NextRequest } from "next/server";
import { loadCatalog } from "@/lib/catalog/remote";
import { addRequest, cleanText, normalizePhone, type RequestType } from "@/lib/inbox-store";
import { resolveShop } from "@/lib/shops";

type Ctx = { params: Promise<{ shop: string }> };

const types: RequestType[] = ["consult", "price"];

/** ثبت درخواست مشاوره فوری یا استعلام قیمت از صفحه محصول */
export async function POST(req: NextRequest, { params }: Ctx) {
  const { shop } = await params;
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const type = body?.type as RequestType;
  const name = cleanText(body?.name, 80);
  const phone = normalizePhone(cleanText(body?.phone, 30));

  if (!resolveShop(shop) || !types.includes(type)) {
    return Response.json({ error: "درخواست نامعتبر" }, { status: 400 });
  }
  if (!name) return Response.json({ error: "نام را وارد کنید" }, { status: 400 });
  if (!phone) return Response.json({ error: "شماره موبایل معتبر نیست" }, { status: 400 });

  const product = typeof body?.productId === "number" ? (await loadCatalog(resolveShop(shop)?.slug ?? shop)).getProduct(body.productId) : undefined;
  await addRequest(shop, {
    type,
    name,
    phone,
    note: cleanText(body?.note, 500) || undefined,
    productId: product?.id,
    productTitle: product?.title,
  });
  return Response.json({ ok: true });
}
