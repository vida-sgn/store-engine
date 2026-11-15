"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { platform, PlatformError } from "@/lib/site/platform";
import { fieldClass, FormAlert, SubmitButton, TextField } from "./form";

const topics: Record<string, string> = {
  pro: "می‌خواهم از زمان عرضه پلن پرو باخبر شوم.",
  max: "درباره پلن مکس مشاوره می‌خواهم.",
  pricing: "می‌خواهم از اعلام تعرفه‌ها باخبر شوم.",
};

export function ContactForm() {
  const topic = useSearchParams().get("topic") ?? "";
  const [form, setForm] = useState({ name: "", mobile: "", message: topics[topic] ?? "" });
  const [error, setError] = useState<PlatformError | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await platform("/leads", { ...form, source: topic || "contact" });
      setSent(true);
    } catch (err) {
      setError(err instanceof PlatformError ? err : new PlatformError("unknown", "ارسال انجام نشد"));
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-v-line p-10 text-center">
        <CheckCircle2 className="size-14 text-[#3f9c1c]" strokeWidth={1.5} />
        <strong className="text-xl">پیام شما ثبت شد</strong>
        <p className="text-sm leading-7 text-v-muted">به‌زودی با شماره‌ای که وارد کردید تماس می‌گیریم.</p>
      </div>
    );
  }
  const general = error && !Object.keys(error.fields).length ? error.message : null;

  return (
    <form onSubmit={submit} className="flex flex-col gap-5 rounded-3xl border border-v-line p-6 md:p-8">
      <TextField label="نام شما" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" error={error?.fields.name} />
      <TextField label="شماره موبایل" dir="ltr" inputMode="tel" autoComplete="tel" placeholder="09xxxxxxxxx" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} error={error?.fields.mobile} />
      <label className="flex flex-col gap-2 text-sm">
        <span className="font-bold">پیام (اختیاری)</span>
        <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} className={`${fieldClass} h-auto py-3 leading-7`} placeholder="چه می‌فروشید و چه کمکی لازم دارید؟" />
        {error?.fields.message ? <span className="text-xs text-[#c2410c]">{error.fields.message}</span> : null}
      </label>
      <FormAlert message={general} />
      <SubmitButton loading={busy}>ارسال</SubmitButton>
    </form>
  );
}
