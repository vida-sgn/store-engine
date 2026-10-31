"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Send, X } from "lucide-react";
import { formatNumber } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { useStore } from "./store-context";

type Message = { id: string; from: "customer" | "agent"; text: string; at: string };

const OPEN_EVENT = "store:open-chat";
const POLL_MS = 4000;

const quickReplies = ["مشاوره برای خرید", "پیگیری سفارش", "شرایط ارسال و بازگشت کالا", "خرید اقساطی با اسنپ‌پی"];

/** از هر جای ویتترین (مثلاً دکمه «مشاوره فوری») گفتگو را با یک متن آماده باز می‌کند */
export function openChat(draft?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { draft } }));
}

function sessionKey(shop: string) {
  return `store-engine:chat:${shop}`;
}

/** تعداد پاسخ‌های کارشناس که مشتری دیده؛ تا نشان «پیام جدید» بعد از رفرش برنگردد */
function seenKey(shop: string) {
  return `store-engine:chat-seen:${shop}`;
}

function getSessionId(shop: string, create: boolean): string | null {
  try {
    let id = window.localStorage.getItem(sessionKey(shop));
    if (!id && create) {
      id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem(sessionKey(shop), id);
    }
    return id;
  } catch {
    return null;
  }
}

const timeFormat = new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit" });

/**
 * گفتگوی آنلاین شناور در همه صفحه‌های ویتترین.
 * پیام‌ها در صندوق پیام فروشگاه ذخیره می‌شوند و کارشناس از پنل ادمین («صندوق پیام») جواب می‌دهد؛
 * ویجت تا وقتی باز است هر چند ثانیه پاسخ‌های تازه را می‌گیرد.
 */
export function ChatWidget() {
  const { shopSlug, shopTitle } = useStore();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [seenAgent, setSeenAgent] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    const session = getSessionId(shopSlug, false);
    if (!session) return;
    try {
      const res = await fetch(`/api/inbox/${shopSlug}/chat?session=${session}`);
      if (res.ok) setMessages(((await res.json()) as { messages: Message[] }).messages);
    } catch {
      // شبکه قطع است؛ دور بعدی دوباره تلاش می‌کنیم
    }
  }, [shopSlug]);

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        setSeenAgent(Number(window.localStorage.getItem(seenKey(shopSlug))) || 0);
      } catch {
        // بدون localStorage نشان فقط در همین نشست درست است
      }
    }, 0);
    return () => clearTimeout(id);
  }, [shopSlug]);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const text = (e as CustomEvent<{ draft?: string }>).detail?.draft;
      if (text) setDraft(text);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // بسته: هر ۲۰ ثانیه برای نشان «پیام جدید»؛ باز: هر چند ثانیه برای گفتگوی زنده
  useEffect(() => {
    const first = setTimeout(load, 0);
    const id = setInterval(load, open ? POLL_MS : POLL_MS * 5);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [load, open]);

  const agentCount = messages.filter((m) => m.from === "agent").length;
  const unread = open ? 0 : agentCount - seenAgent;

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const send = async (text: string) => {
    const value = text.trim();
    if (!value || sending) return;
    const session = getSessionId(shopSlug, true);
    if (!session) {
      setError("مرورگر اجازه ذخیره گفتگو را نمی‌دهد");
      return;
    }
    setSending(true);
    setError("");
    try {
      const res = await fetch(`/api/inbox/${shopSlug}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session, text: value, page: window.location.pathname }),
      });
      if (!res.ok) throw new Error();
      setMessages(((await res.json()) as { messages: Message[] }).messages);
      setDraft("");
    } catch {
      setError("پیام ارسال نشد، دوباره تلاش کنید");
    } finally {
      setSending(false);
    }
  };

  const toggle = () => {
    setOpen((v) => !v);
    setSeenAgent(agentCount);
    try {
      window.localStorage.setItem(seenKey(shopSlug), String(agentCount));
    } catch {
      // ذخیره نشد؛ مهم نیست
    }
  };

  const waitingForAgent = messages.length > 0 && messages.at(-1)?.from === "customer";
  // در صفحه محصول نوار خرید چسبان موبایل پایین صفحه است؛ دکمه بالاتر می‌نشیند
  const raised = pathname?.includes("/product/");

  return (
    <div dir="rtl">
      {open ? (
        <section
          role="dialog"
          aria-label="گفتگوی آنلاین"
          className="fixed inset-x-0 bottom-0 z-[65] flex h-[85vh] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:inset-x-auto md:bottom-24 md:left-6 md:h-[560px] md:w-[380px] md:rounded-3xl"
        >
          <header className="flex items-center gap-3 bg-brand px-4 py-3.5 text-white">
            <span className="relative grid size-10 place-items-center rounded-full bg-white/15">
              <MessageCircle className="size-5" />
              <span className="absolute -bottom-0.5 -left-0.5 size-3 rounded-full border-2 border-brand bg-emerald-400" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-bold">پشتیبانی {shopTitle}</p>
              <p className="text-[11px] text-white/80">معمولاً در کمتر از چند دقیقه پاسخ می‌دهیم</p>
            </div>
            <button type="button" onClick={toggle} aria-label="بستن گفتگو" className="rounded-lg p-1.5 hover:bg-white/15">
              <X className="size-5" />
            </button>
          </header>

          <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto bg-zinc-50 p-4">
            <div className="max-w-[85%] self-start rounded-2xl rounded-tr-md bg-white px-3.5 py-2.5 text-[13px] leading-6 text-zinc-700 shadow-sm">
              سلام! 👋 به {shopTitle} خوش آمدید. سوالتان درباره کالا، سفارش یا ارسال را بنویسید تا کارشناسان ما همین‌جا پاسخ دهند.
            </div>
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex max-w-[85%] flex-col gap-1 rounded-2xl px-3.5 py-2.5 text-[13px] leading-6 shadow-sm",
                  m.from === "customer"
                    ? "self-end rounded-tl-md bg-brand text-white"
                    : "self-start rounded-tr-md bg-white text-zinc-700"
                )}
              >
                <span className="whitespace-pre-line">{m.text}</span>
                <span className={cn("text-[10px]", m.from === "customer" ? "text-white/70" : "text-zinc-400")}>
                  {timeFormat.format(new Date(m.at))}
                </span>
              </div>
            ))}
            {waitingForAgent ? (
              <p className="mt-1 self-center rounded-full bg-zinc-200/70 px-3 py-1 text-[11px] text-zinc-500">
                پیام شما رسید؛ پاسخ کارشناس همین‌جا نمایش داده می‌شود
              </p>
            ) : null}
            {messages.length === 0 ? (
              <div className="mt-auto flex flex-wrap gap-2">
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-brand/30 bg-white px-3 py-1.5 text-xs text-brand transition hover:bg-brand hover:text-white"
                  >
                    {q}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
            className="flex items-end gap-2 border-t border-zinc-100 p-3"
          >
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(draft);
                }
              }}
              rows={1}
              maxLength={1000}
              placeholder="پیام خود را بنویسید…"
              className="max-h-28 min-h-11 flex-1 resize-none rounded-xl bg-zinc-100 px-3 py-2.5 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-brand/30"
            />
            <button
              type="submit"
              disabled={!draft.trim() || sending}
              aria-label="ارسال پیام"
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white transition disabled:opacity-40"
            >
              <Send className="size-5 -scale-x-100" />
            </button>
          </form>
          {error ? <p className="px-4 pb-3 text-xs text-red-600">{error}</p> : null}
        </section>
      ) : null}

      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "بستن گفتگو" : "گفتگوی آنلاین"}
        className={cn(
          "fixed left-4 z-[64] grid size-14 place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/30 transition hover:scale-105 md:bottom-6 md:left-6",
          raised ? "bottom-36" : "bottom-20",
          open && "max-md:hidden"
        )}
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
        {unread > 0 ? (
          <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full border-2 border-white bg-amber-400 text-[10px] font-bold text-zinc-900">
            {formatNumber(unread)}
          </span>
        ) : null}
      </button>
    </div>
  );
}
