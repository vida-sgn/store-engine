"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { platform, PlatformError } from "@/lib/site/platform";
import { FormAlert, SubmitButton, TextField } from "./form";

/** ورود به پنل: فروشنده نشانی فروشگاهش را می‌دهد و به صفحه ورود همان فروشگاه می‌رود */
export function PanelLogin() {
  const router = useRouter();
  const [slug, setSlug] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const shop = await platform<{ slug: string }>(`/shops/${encodeURIComponent(slug.trim().toLowerCase())}`);
      router.push(`/admin/${shop.slug}/login`);
    } catch (err) {
      setError(err instanceof PlatformError ? err.message : "خطای ناشناخته");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-6 rounded-[32px] border border-v-line bg-white p-6 md:p-10" noValidate>
      <TextField
        label="نشانی فروشگاه شما"
        dir="ltr"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        placeholder="rose-shop"
        autoCapitalize="none"
        spellCheck={false}
        autoFocus
        help="همان نشانی انگلیسی که هنگام ساخت فروشگاه انتخاب کردید"
        className="text-center font-bold"
      />
      <FormAlert message={error} />
      <SubmitButton loading={busy} disabled={!slug.trim()}>
        ادامه
      </SubmitButton>
      <p className="text-center text-sm text-v-muted">
        هنوز فروشگاه ندارید؟{" "}
        <Link href="/start" className="font-bold text-v-blue-deep underline">
          رایگان بسازید
        </Link>
      </p>
    </form>
  );
}
