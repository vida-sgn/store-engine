import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { resolveShop } from "./shops";

export type ChatMessage = {
  id: string;
  from: "customer" | "agent";
  text: string;
  at: string;
};

export type ChatSession = {
  id: string;
  startedAt: string;
  lastAt: string;
  /** صفحه‌ای که گفتگو از آن شروع شد؛ به کارشناس کمک می‌کند بداند مشتری کجاست */
  page?: string;
  messages: ChatMessage[];
};

export type RequestType = "consult" | "price";

export type CustomerRequest = {
  id: string;
  type: RequestType;
  name: string;
  phone: string;
  note?: string;
  productId?: number;
  productTitle?: string;
  at: string;
  status: "new" | "done";
};

export type Inbox = { chats: ChatSession[]; requests: CustomerRequest[] };

/**
 * صندوق پیام فروشگاه (`.data/inbox`): گفتگوهای آنلاین و درخواست‌های مشاوره/قیمت.
 * جایگزین موقت سرویس پیام بک‌اند است؛ امضای توابع با اتصال API ثابت می‌ماند.
 */
const DATA_DIR = path.join(process.cwd(), ".data", "inbox");
const MAX_MESSAGES = 200;

function fileFor(shop: string) {
  const slug = resolveShop(shop)?.slug ?? shop;
  return path.join(DATA_DIR, `${slug.replace(/[^a-zA-Z0-9_-]/g, "")}.json`);
}

export async function readInbox(shop: string): Promise<Inbox> {
  try {
    return JSON.parse(await readFile(fileFor(shop), "utf8")) as Inbox;
  } catch {
    return { chats: [], requests: [] };
  }
}

async function writeInbox(shop: string, inbox: Inbox) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(fileFor(shop), JSON.stringify(inbox), "utf8");
}

// نوشتن‌ها پشت سر هم اجرا می‌شوند تا دو پیام هم‌زمان همدیگر را پاک نکنند
let queue: Promise<unknown> = Promise.resolve();
function update<T>(shop: string, fn: (inbox: Inbox) => T): Promise<T> {
  const run = queue.then(async () => {
    const inbox = await readInbox(shop);
    const result = fn(inbox);
    await writeInbox(shop, inbox);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function addChatMessage(
  shop: string,
  sessionId: string,
  from: ChatMessage["from"],
  text: string,
  page?: string
): Promise<ChatSession | null> {
  return update(shop, (inbox) => {
    const now = new Date().toISOString();
    let session = inbox.chats.find((c) => c.id === sessionId);
    if (!session) {
      // کارشناس فقط به گفتگوی موجود جواب می‌دهد
      if (from === "agent") return null;
      session = { id: sessionId, startedAt: now, lastAt: now, page, messages: [] };
      inbox.chats.unshift(session);
    }
    session.messages.push({ id: newId(), from, text, at: now });
    session.messages = session.messages.slice(-MAX_MESSAGES);
    session.lastAt = now;
    return session;
  });
}

export async function getChatSession(shop: string, sessionId: string): Promise<ChatSession | null> {
  return (await readInbox(shop)).chats.find((c) => c.id === sessionId) ?? null;
}

export function addRequest(
  shop: string,
  request: Omit<CustomerRequest, "id" | "at" | "status">
): Promise<CustomerRequest> {
  return update(shop, (inbox) => {
    const item: CustomerRequest = { ...request, id: newId(), at: new Date().toISOString(), status: "new" };
    inbox.requests.unshift(item);
    return item;
  });
}

export function setRequestStatus(shop: string, id: string, status: CustomerRequest["status"]) {
  return update(shop, (inbox) => {
    const item = inbox.requests.find((r) => r.id === id);
    if (item) item.status = status;
    return item ?? null;
  });
}

/** ارقام فارسی/عربی را لاتین می‌کند و شماره موبایل ایران را اعتبارسنجی می‌کند */
export function normalizePhone(input: string): string | null {
  const latin = input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[\s-]/g, "");
  const match = latin.match(/^(?:\+98|0098|0)?(9\d{9})$/);
  return match ? `0${match[1]}` : null;
}

export const isSessionId = (value: unknown): value is string =>
  typeof value === "string" && /^[a-z0-9-]{8,40}$/.test(value);

export const cleanText = (value: unknown, max: number): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";
