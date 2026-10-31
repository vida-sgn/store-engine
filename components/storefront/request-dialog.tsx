"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, PhoneCall } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { openChat } from "./chat-widget";
import { Modal } from "./modal";
import { useStore } from "./store-context";

type RequestType = "consult" | "price";

const copy: Record<RequestType, { title: string; intro: string; notePlaceholder: string; submit: string }> = {
  consult: {
    title: "مشاوره فوری",
    intro: "کارشناسان ما برای راهنمایی در انتخاب و خرید این کالا با شما تماس می‌گیرند.",
    notePlaceholder: "سوال یا توضیح شما (اختیاری)",
    submit: "درخواست تماس",
  },
  price: {
    title: "درخواست قیمت",
    intro: "قیمت روز و موجودی این کالا را برای شما استعلام می‌کنیم و نتیجه را اطلاع می‌دهیم.",
    notePlaceholder: "تعداد یا توضیح (اختیاری)",
    submit: "ثبت درخواست قیمت",
  },
};

export function RequestDialog({
  type,
  product,
  open,
  onClose,
}: {
  type: RequestType;
  product: Product;
  open: boolean;
  onClose: () => void;
}) {
  const { shopSlug } = useStore();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const text = copy[type];

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setError("");
    try {
      const res = await fetch(`/api/inbox/${shopSlug}/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          productId: product.id,
          name: form.get("name"),
          phone: form.get("phone"),
          note: form.get("note"),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "ارسال نشد");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ارسال نشد، دوباره تلاش کنید");
      setState("idle");
    }
  };

  const close = () => {
    onClose();
    setState("idle");
    setError("");
  };

  return (
    <Modal open={open} title={text.title} onClose={close}>
      {state === "sent" ? (
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <CheckCircle2 className="size-14 text-emerald-500" />
          <p className="font-bold text-zinc-900">درخواست شما ثبت شد</p>
          <p className="text-sm leading-7 text-zinc-500">همکاران ما در اولین فرصت با شما تماس می‌گیرند.</p>
          <button type="button" onClick={close} className="mt-2 rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white">
            باشه
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4">
          <p className="rounded-2xl bg-zinc-50 p-3 text-[13px] leading-6 text-zinc-600">
            <b className="text-zinc-800">{product.title}</b>
            <br />
            {text.intro}
          </p>
          <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
            نام و نام خانوادگی
            <input name="name" required maxLength={80} autoComplete="name" className="h-11 rounded-xl border border-zinc-200 px-3 outline-none focus:border-brand" />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-zinc-700">
            شماره موبایل
            <input
              name="phone"
              required
              inputMode="tel"
              autoComplete="tel"
              placeholder="۰۹۱۲۱۲۳۴۵۶۷"
              dir="ltr"
              className="h-11 rounded-xl border border-zinc-200 px-3 text-left outline-none focus:border-brand"
            />
          </label>
          <textarea
            name="note"
            rows={2}
            maxLength={500}
            placeholder={text.notePlaceholder}
            className="rounded-xl border border-zinc-200 p-3 text-sm outline-none focus:border-brand"
          />
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <button
            type="submit"
            disabled={state === "sending"}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand font-bold text-white disabled:opacity-60"
          >
            <PhoneCall className="size-5" />
            {state === "sending" ? "در حال ارسال…" : text.submit}
          </button>
          {type === "consult" ? (
            <button
              type="button"
              onClick={() => {
                close();
                openChat(`سلام، درباره «${product.title}» سوال دارم.`);
              }}
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 text-sm font-bold text-zinc-700 hover:bg-zinc-50"
            >
              <MessageCircle className="size-5" /> یا همین حالا گفتگوی آنلاین
            </button>
          ) : null}
        </form>
      )}
    </Modal>
  );
}
