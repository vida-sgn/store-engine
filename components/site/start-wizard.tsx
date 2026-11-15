/* eslint-disable @next/next/no-img-element -- تصاویر نمونه قالب‌ها محلی‌اند */
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check as CheckIcon, CheckCircle2, Loader2 } from "lucide-react";
import { platform, PlatformError } from "@/lib/site/platform";
import type { ShowcaseTheme } from "@/lib/site/showcase";
import { cn } from "@/lib/utils";
import { FormAlert, SubmitButton, TextField } from "./form";
import { Pill } from "./ui";

type Step = "shop" | "mobile" | "code" | "done";

interface Challenge {
  mobile: string;
  expires_in: number;
  resend_in: number;
  /** فقط در محیط لوکال بک‌اند پر می‌شود */
  debug_code?: string;
}

type SlugState = { status: "idle" | "checking" | "ok" } | { status: "bad"; message: string };

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);
const stepLabels = ["فروشگاه", "شماره موبایل", "تأیید"];

/**
 * ثبت‌نام و ساخت فروشگاه در سه قدم: نام، نشانی و قالب؛ شماره موبایل؛ کد تأیید.
 * با تأیید کد، فروشگاه ساخته می‌شود و مالک همان لحظه در پنل مدیریتش وارد شده است.
 */
export function StartWizard({ themes, initialTheme }: { themes: ShowcaseTheme[]; initialTheme: string }) {
  const [step, setStep] = useState<Step>("shop");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugState, setSlugState] = useState<SlugState>({ status: "idle" });
  const [themeId, setThemeId] = useState(themes.some((t) => t.id === initialTheme) ? initialTheme : themes[0].id);
  const [ownerName, setOwnerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [resendIn, setResendIn] = useState(0);
  const [error, setError] = useState<PlatformError | null>(null);
  const [busy, setBusy] = useState(false);
  const [host, setHost] = useState("");

  useEffect(() => {
    // نشانی کامل فروشگاه با دامنه همین سایت نشان داده می‌شود؛ فقط در مرورگر معلوم است
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHost(window.location.host);
  }, []);

  useEffect(() => {
    if (resendIn <= 0) return;
    const id = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [resendIn]);

  // آزاد بودن نشانی کمی بعد از آخرین ضربه کلید از بک‌اند پرسیده می‌شود
  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    const id = setTimeout(async () => {
      setSlugState({ status: "checking" });
      try {
        const res = await platform<{ available: boolean; message: string }>(`/shops/check?slug=${encodeURIComponent(slug)}`);
        if (!cancelled) setSlugState(res.available ? { status: "ok" } : { status: "bad", message: res.message });
      } catch {
        if (!cancelled) setSlugState({ status: "idle" });
      }
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [slug]);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(e instanceof PlatformError ? e : new PlatformError("unknown", "خطای ناشناخته"));
    } finally {
      setBusy(false);
    }
  };

  const requestCode = () =>
    run(async () => {
      const res = await platform<Challenge>("/otp/request", { mobile });
      setChallenge(res);
      setMobile(res.mobile);
      setResendIn(res.resend_in);
      setCode("");
      setStep("code");
    });

  const submitShop = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (title.trim().length < 2) return setError(new PlatformError("validation", "", { title: "نام فروشگاه را وارد کنید" }));
    if (slugState.status !== "ok") return setError(new PlatformError("validation", "", { slug: slugState.status === "bad" ? slugState.message : "نشانی فروشگاه را وارد کنید" }));
    setStep("mobile");
  };

  const submitMobile = (e: FormEvent) => {
    e.preventDefault();
    void requestCode();
  };

  const submitCode = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      try {
        await platform("/shops", { mobile, code, title, slug, owner_name: ownerName });
      } catch (err) {
        // نشانی در این فاصله گرفته شده یا نام نامعتبر است: به قدم اول برمی‌گردیم؛ کد همچنان معتبر می‌ماند
        if (err instanceof PlatformError && (err.fields.slug || err.fields.title)) setStep("shop");
        throw err;
      }
      // قالب انتخابی فروشگاه؛ اگر ذخیره نشود فروشگاه با قالب پیش‌فرض بالا می‌آید و از پنل قابل تغییر است
      await fetch(`/api/theme/${slug}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ themeId }) }).catch(() => undefined);
      setStep("done");
    });
  };

  const general = error && !Object.keys(error.fields).length ? error.message : null;
  const address = `${host}/store/${slug}`;

  if (step === "done") {
    return (
      <div role="status" className="flex flex-col items-center gap-5 rounded-[32px] border border-v-line bg-white p-8 text-center md:p-12">
        <CheckCircle2 className="size-16 text-[#3f9c1c]" strokeWidth={1.5} />
        <h2 className="text-2xl font-black">فروشگاه «{title}» ساخته شد</h2>
        <p className="max-w-md text-sm leading-7 text-v-muted">
          شما همین حالا در پنل مدیریت وارد شده‌اید. اولین محصول را اضافه کنید، روش ارسال را تعریف کنید و نشانی فروشگاه را برای مشتری‌ها بفرستید.
        </p>
        <span dir="ltr" className="rounded-full bg-v-sand px-5 py-2.5 text-sm font-bold">
          {address}
        </span>
        <div className="flex flex-wrap justify-center gap-3">
          <Pill href={`/admin/${slug}`} size="lg" shine>
            ورود به پنل مدیریت
            <ArrowLeft className="size-5" />
          </Pill>
          <Pill href={`/store/${slug}`} target="_blank" variant="outline" size="lg">
            دیدن فروشگاه
          </Pill>
        </div>
        <p className="text-xs text-v-muted">
          دفعه‌های بعد از <Link href="/login" className="font-bold text-v-blue-deep underline">ورود به پنل</Link> با همین شماره موبایل وارد شوید.
        </p>
      </div>
    );
  }

  const current = step === "shop" ? 0 : step === "mobile" ? 1 : 2;

  return (
    <div className="rounded-[32px] border border-v-line bg-white p-6 md:p-10">
      <ol aria-label="مراحل ثبت‌نام" className="mb-8 flex items-center gap-2 text-sm">
        {stepLabels.map((label, i) => (
          <li key={label} aria-current={i === current ? "step" : undefined} className="flex flex-1 items-center gap-2">
            <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-sm font-black", i < current ? "bg-v-lime" : i === current ? "bg-v-ink text-white" : "bg-v-sand text-v-muted")}>
              {i < current ? <CheckIcon className="size-4" strokeWidth={3} /> : fa(i + 1)}
            </span>
            <span className={cn("max-sm:hidden", i === current ? "font-bold" : "text-v-muted")}>{label}</span>
            {i < stepLabels.length - 1 ? <span className="h-px flex-1 bg-v-line" /> : null}
          </li>
        ))}
      </ol>

      {step === "shop" ? (
        <form onSubmit={submitShop} className="flex flex-col gap-6" noValidate>
          <TextField label="نام فروشگاه" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثلاً گل‌فروشی رز" autoFocus error={error?.fields.title} />
          <label className="flex flex-col gap-2 text-sm">
            <span className="font-bold">نشانی فروشگاه</span>
            <span dir="ltr" className={cn("flex h-13 items-center rounded-2xl border bg-white ps-4 text-base focus-within:ring-4", slugState.status === "bad" || error?.fields.slug ? "border-[#c2410c] focus-within:ring-[#c2410c]/15" : "border-v-ink/15 focus-within:border-v-blue focus-within:ring-v-blue/15")}>
              <span className="shrink-0 text-v-muted max-sm:hidden">{host}/store/</span>
              <input
                value={slug}
                onChange={(e) => {
                  const next = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
                  setSlug(next);
                  setSlugState({ status: "idle" });
                }}
                placeholder="rose-shop"
                aria-label="نشانی فروشگاه با حروف انگلیسی"
                aria-invalid={slugState.status === "bad"}
                autoCapitalize="none"
                spellCheck={false}
                className="h-full min-w-0 flex-1 bg-transparent font-bold outline-none placeholder:font-normal placeholder:text-v-muted/60"
              />
              <span className="grid w-12 shrink-0 place-items-center" aria-hidden>
                {slugState.status === "checking" ? <Loader2 className="size-5 animate-spin text-v-muted" /> : slugState.status === "ok" ? <CheckIcon className="size-5 text-[#3f9c1c]" strokeWidth={3} /> : null}
              </span>
            </span>
            <span aria-live="polite" className={cn("text-xs", slugState.status === "bad" || error?.fields.slug ? "text-[#c2410c]" : slugState.status === "ok" ? "text-[#2f6b0f]" : "text-v-muted")}>
              {error?.fields.slug ?? (slugState.status === "bad" ? slugState.message : slugState.status === "ok" ? "این نشانی آزاد است" : "حروف کوچک انگلیسی، عدد و خط تیره؛ مثل rose-shop")}
            </span>
          </label>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-bold">قالب فروشگاه</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {themes.map((theme) => (
                <label key={theme.id} className={cn("flex cursor-pointer flex-col overflow-hidden rounded-2xl border-2 transition-colors", theme.id === themeId ? "border-v-blue" : "border-v-line hover:border-v-ink/30")}>
                  <input type="radio" name="theme" value={theme.id} checked={theme.id === themeId} onChange={() => setThemeId(theme.id)} className="sr-only" />
                  <img src={theme.images[0]} alt="" className="h-20 w-full object-cover" />
                  <span className="flex flex-col gap-0.5 p-3">
                    <span className="flex items-center gap-2 text-sm font-bold">
                      <span className="size-2.5 rounded-full" style={{ background: theme.brand }} />
                      {theme.name}
                    </span>
                    <span className="text-xs text-v-muted">{theme.storeType}</span>
                  </span>
                </label>
              ))}
            </div>
            <span className="text-xs text-v-muted">قالب را بعداً هم می‌توانید از پنل عوض کنید.</span>
          </fieldset>
          <SubmitButton>
            ادامه
            <ArrowLeft className="size-5" />
          </SubmitButton>
        </form>
      ) : null}

      {step === "mobile" ? (
        <form onSubmit={submitMobile} className="flex flex-col gap-6" noValidate>
          <TextField label="نام شما" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} autoComplete="name" autoFocus help="در پنل مدیریت و تاریخچه سفارش‌ها نشان داده می‌شود" />
          <TextField label="شماره موبایل" dir="ltr" inputMode="tel" autoComplete="tel" placeholder="09xxxxxxxxx" value={mobile} onChange={(e) => setMobile(e.target.value)} error={error?.fields.mobile} help="کد تأیید به این شماره پیامک می‌شود و با همین شماره وارد پنل می‌شوید" className="text-center tracking-widest" />
          <FormAlert message={general} />
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep("shop")} className="v-pill grid size-14 shrink-0 place-items-center rounded-full border border-v-ink/15" aria-label="بازگشت به مشخصات فروشگاه">
              <ArrowRight className="size-5" />
            </button>
            <SubmitButton loading={busy} className="flex-1">
              دریافت کد تأیید
            </SubmitButton>
          </div>
        </form>
      ) : null}

      {step === "code" ? (
        <form onSubmit={submitCode} className="flex flex-col gap-6" noValidate>
          <p className="text-sm leading-7 text-v-muted">
            کد تأیید به <strong dir="ltr" className="text-v-ink">{mobile}</strong> فرستاده شد.{" "}
            <button type="button" onClick={() => setStep("mobile")} className="font-bold text-v-blue-deep underline">
              تغییر شماره
            </button>
          </p>
          <TextField
            label="کد تأیید"
            dir="ltr"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/[^\d۰-۹]/g, "").slice(0, 8))}
            className="text-center text-2xl tracking-[0.5em]"
          />
          {challenge?.debug_code ? (
            <p className="rounded-2xl bg-[#fff3c4] px-4 py-3 text-xs leading-6 text-[#6b4e00]">
              محیط توسعه: پیامک واقعی ارسال نمی‌شود. کد تأیید <strong dir="ltr">{challenge.debug_code}</strong> است.
            </p>
          ) : null}
          <FormAlert message={general} />
          <SubmitButton loading={busy} disabled={code.length < 4}>
            تأیید و ساخت فروشگاه
          </SubmitButton>
          <button type="button" disabled={busy || resendIn > 0} onClick={requestCode} className="text-sm font-bold text-v-blue-deep disabled:font-normal disabled:text-v-muted">
            {resendIn > 0 ? `ارسال دوباره کد تا ${fa(resendIn)} ثانیه دیگر` : "ارسال دوباره کد"}
          </button>
        </form>
      ) : null}
    </div>
  );
}
