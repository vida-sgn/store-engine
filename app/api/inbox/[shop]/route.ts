import type { NextRequest } from "next/server";
import { addChatMessage, cleanText, isSessionId, readInbox, setRequestStatus } from "@/lib/inbox-store";
import { resolveShop } from "@/lib/shops";

type Ctx = { params: Promise<{ shop: string }> };

/**
 * صندوق پیام برای پنل ادمین: خواندن همه گفتگوها/درخواست‌ها، پاسخ کارشناس و بستن درخواست.
 * مثل بقیه مسیرهای /admin فعلاً احراز هویت ندارد و باید پیش از انتشار عمومی پشت ورود ادمین برود.
 */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const { shop } = await params;
  if (!resolveShop(shop)) return Response.json({ error: "فروشگاه پیدا نشد" }, { status: 404 });
  return Response.json(await readInbox(shop));
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const { shop } = await params;
  if (!resolveShop(shop)) return Response.json({ error: "فروشگاه پیدا نشد" }, { status: 404 });
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;

  if (body?.action === "reply") {
    const text = cleanText(body.text, 1000);
    if (!isSessionId(body.session) || !text) return Response.json({ error: "پاسخ نامعتبر" }, { status: 400 });
    const chat = await addChatMessage(shop, body.session, "agent", text);
    return chat ? Response.json(chat) : Response.json({ error: "گفتگو پیدا نشد" }, { status: 404 });
  }
  if (body?.action === "status" && typeof body.id === "string") {
    const item = await setRequestStatus(shop, body.id, body.status === "done" ? "done" : "new");
    return item ? Response.json(item) : Response.json({ error: "درخواست پیدا نشد" }, { status: 404 });
  }
  return Response.json({ error: "عملیات نامعتبر" }, { status: 400 });
}
