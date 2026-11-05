import type { NextRequest } from "next/server";
import { addChatMessage, cleanText, getChatSession, isSessionId } from "@/lib/inbox-store";
import { resolveShop } from "@/lib/shops";

type Ctx = { params: Promise<{ shop: string }> };

/** پیام‌های یک گفتگو برای ویجت چت مشتری (با polling) */
export async function GET(req: NextRequest, { params }: Ctx) {
  const { shop } = await params;
  const session = req.nextUrl.searchParams.get("session");
  if (!resolveShop(shop) || !isSessionId(session)) {
    return Response.json({ error: "درخواست نامعتبر" }, { status: 400 });
  }
  const chat = await getChatSession(shop, session);
  return Response.json({ messages: chat?.messages ?? [] });
}

/** پیام جدید مشتری */
export async function POST(req: NextRequest, { params }: Ctx) {
  const { shop } = await params;
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const text = cleanText(body?.text, 1000);
  if (!resolveShop(shop) || !isSessionId(body?.session) || !text) {
    return Response.json({ error: "پیام نامعتبر است" }, { status: 400 });
  }
  const chat = await addChatMessage(shop, body.session, "customer", text, cleanText(body?.page, 300) || undefined);
  return Response.json({ messages: chat?.messages ?? [] });
}
