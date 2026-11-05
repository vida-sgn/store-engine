"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { ChatSession, CustomerRequest, Inbox } from "@/lib/inbox-store";

const POLL_MS = 5000;
const dateTime = new Intl.DateTimeFormat("fa-IR", { dateStyle: "short", timeStyle: "short" });
const typeLabels: Record<CustomerRequest["type"], string> = { consult: "مشاوره فوری", price: "درخواست قیمت" };

function ChatThread({ chat, shopId, onSent }: { chat: ChatSession; shopId: string; onSent: () => void }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  const reply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    const res = await fetch(`/api/inbox/${shopId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reply", session: chat.id, text }),
    }).catch(() => null);
    setSending(false);
    if (res?.ok) {
      setText("");
      onSent();
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b px-4 py-3 text-xs text-slate-500">
        شروع: {dateTime.format(new Date(chat.startedAt))}
        {chat.page ? <span className="ms-3" dir="ltr">{chat.page}</span> : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto bg-slate-50 p-4">
        {chat.messages.map((m) => (
          <div
            key={m.id}
            className={
              m.from === "agent"
                ? "max-w-[75%] self-end rounded-2xl bg-indigo-600 px-3 py-2 text-sm text-white"
                : "max-w-[75%] self-start rounded-2xl bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
            }
          >
            <p className="whitespace-pre-line">{m.text}</p>
            <p className={m.from === "agent" ? "mt-1 text-[10px] text-white/70" : "mt-1 text-[10px] text-slate-400"}>
              {dateTime.format(new Date(m.at))}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={reply} className="flex gap-2 border-t p-3">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="پاسخ به مشتری…"
          className="h-10 flex-1 rounded-lg border border-slate-200 px-3 text-sm"
        />
        <button type="submit" disabled={sending || !text.trim()} className="rounded-lg bg-indigo-600 px-4 text-sm text-white disabled:opacity-50">
          ارسال
        </button>
      </form>
    </div>
  );
}

/** صندوق پیام فروشگاه: گفتگوهای آنلاین ویتترین و درخواست‌های مشاوره/قیمت صفحه محصول */
export default function InboxPage() {
  const { shopId } = useParams<{ shopId: string }>();
  const [inbox, setInbox] = useState<Inbox | null>(null);
  const [tab, setTab] = useState<"chats" | "requests">("chats");
  const [selected, setSelected] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch(`/api/inbox/${shopId}`).catch(() => null);
    if (res?.ok) setInbox((await res.json()) as Inbox);
  }, [shopId]);

  useEffect(() => {
    const first = setTimeout(load, 0);
    const id = setInterval(load, POLL_MS);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [load]);

  const setStatus = async (request: CustomerRequest) => {
    await fetch(`/api/inbox/${shopId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "status", id: request.id, status: request.status === "done" ? "new" : "done" }),
    }).catch(() => null);
    load();
  };

  const chats = [...(inbox?.chats ?? [])].sort((a, b) => b.lastAt.localeCompare(a.lastAt));
  const requests = inbox?.requests ?? [];
  const waiting = chats.filter((c) => c.messages.at(-1)?.from === "customer").length;
  const openRequests = requests.filter((r) => r.status === "new").length;
  const chat = chats.find((c) => c.id === selected) ?? null;

  return (
    <main dir="rtl" className="mx-auto flex h-[calc(100vh-3.5rem)] max-w-6xl flex-col gap-4 p-6">
      <div className="flex gap-2">
        {[
          { id: "chats" as const, label: `گفتگوها${waiting ? ` (${waiting} منتظر پاسخ)` : ""}` },
          { id: "requests" as const, label: `درخواست‌ها${openRequests ? ` (${openRequests} جدید)` : ""}` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={tab === t.id ? "rounded-lg bg-slate-900 px-4 py-2 text-sm text-white" : "rounded-lg bg-white px-4 py-2 text-sm text-slate-600"}
          >
            {t.label}
          </button>
        ))}
      </div>

      {!inbox ? (
        <p className="text-sm text-slate-500">در حال بارگذاری…</p>
      ) : tab === "chats" ? (
        <div className="grid min-h-0 flex-1 grid-cols-[280px_1fr] overflow-hidden rounded-2xl border bg-white">
          <ul className="overflow-y-auto border-e">
            {chats.length ? (
              chats.map((c) => {
                const last = c.messages.at(-1);
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(c.id)}
                      className={`w-full border-b px-4 py-3 text-start ${c.id === selected ? "bg-indigo-50" : "hover:bg-slate-50"}`}
                    >
                      <span className="flex items-center justify-between text-xs text-slate-400">
                        {dateTime.format(new Date(c.lastAt))}
                        {last?.from === "customer" ? <span className="rounded-full bg-amber-100 px-2 text-amber-700">منتظر</span> : null}
                      </span>
                      <span className="mt-1 line-clamp-1 block text-sm text-slate-700">{last?.text}</span>
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="p-4 text-sm text-slate-500">هنوز گفتگویی شروع نشده است.</li>
            )}
          </ul>
          {chat ? (
            <ChatThread chat={chat} shopId={shopId} onSent={load} />
          ) : (
            <div className="grid place-items-center text-sm text-slate-400">یک گفتگو را انتخاب کنید</div>
          )}
        </div>
      ) : (
        <div className="overflow-y-auto rounded-2xl border bg-white">
          {requests.length ? (
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  {["نوع", "مشتری", "موبایل", "کالا", "توضیح", "زمان", "وضعیت"].map((h) => (
                    <th key={h} className="px-4 py-3 text-start font-normal">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {requests.map((r) => (
                  <tr key={r.id} className={r.status === "done" ? "text-slate-400" : "text-slate-700"}>
                    <td className="px-4 py-3">{typeLabels[r.type]}</td>
                    <td className="px-4 py-3">{r.name}</td>
                    <td className="px-4 py-3" dir="ltr">
                      <a href={`tel:${r.phone}`} className="text-indigo-600">{r.phone}</a>
                    </td>
                    <td className="px-4 py-3">{r.productTitle ?? "—"}</td>
                    <td className="px-4 py-3">{r.note ?? "—"}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{dateTime.format(new Date(r.at))}</td>
                    <td className="px-4 py-3">
                      <button type="button" onClick={() => setStatus(r)} className="rounded-lg border px-3 py-1 text-xs">
                        {r.status === "done" ? "انجام شد ✓" : "علامت انجام شد"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="p-6 text-sm text-slate-500">هنوز درخواستی ثبت نشده است.</p>
          )}
        </div>
      )}
    </main>
  );
}
