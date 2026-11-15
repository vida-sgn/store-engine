"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button, Field, FormError, Input } from "@/components/admin/ui";
import { api, ApiError, type DataResponse } from "@/lib/admin/api";
import { fa } from "@/lib/admin/format";

type Step = "mobile" | "password" | "code";

interface MobileStatus {
  mobile: string;
  exists: boolean;
  has_password: boolean;
}

interface Challenge {
  mobile: string;
  expires_in: number;
  resend_in: number;
  /** فقط در محیط لوکال بک‌اند پر می‌شود */
  debug_code?: string;
}

/**
 * ورود مثل مثلث مارکت: اول شماره موبایل؛ اگر حساب رمز دارد رمز پرسیده می‌شود وگرنه کد
 * یک‌بارمصرف پیامک می‌شود. از صفحه رمز هم می‌توان «ورود با کد» را انتخاب کرد.
 * هم پنل مدیریت و هم ویتترین (ورود مشتری) از همین فرم استفاده می‌کنند.
 */
export function LoginForm({
  tenant,
  target,
  onDone,
  variant = "primary",
}: {
  tenant: string;
  /** آدرسی که بعد از ورود با بارگذاری کامل باز می‌شود (پنل مدیریت) */
  target?: string;
  /** به‌جای انتقال، بعد از ورود صدا زده می‌شود (ورود میان صفحه تسویه) */
  onDone?: () => void;
  /** primary رنگ پنل مدیریت و brand رنگ برند فروشگاه */
  variant?: "primary" | "brand";
}) {
  const link = variant === "brand" ? "text-brand-text" : "text-indigo-600";
  const [step, setStep] = useState<Step>("mobile");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [resendIn, setResendIn] = useState(0);
  const [error, setError] = useState<ApiError | null>(null);
  const [busy, setBusy] = useState(false);
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (resendIn <= 0) return;
    const id = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [resendIn]);

  useEffect(() => {
    if (step === "code") codeRef.current?.focus();
  }, [step]);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(e instanceof ApiError ? e : new ApiError(0, "unknown", "خطای ناشناخته"));
    } finally {
      setBusy(false);
    }
  };

  const sendCode = (to: string) =>
    run(async () => {
      const res = await api<DataResponse<Challenge>>(tenant, "/auth/otp/request", { method: "POST", body: { mobile: to } });
      setChallenge(res.data);
      setResendIn(res.data.resend_in);
      setCode("");
      setStep("code");
    });

  const submitMobile = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const res = await api<DataResponse<MobileStatus>>(tenant, "/auth/check", { method: "POST", body: { mobile } });
      setMobile(res.data.mobile);
      if (res.data.has_password) {
        setStep("password");
        return;
      }
      const sent = await api<DataResponse<Challenge>>(tenant, "/auth/otp/request", { method: "POST", body: { mobile: res.data.mobile } });
      setChallenge(sent.data);
      setResendIn(sent.data.resend_in);
      setStep("code");
    });
  };

  const finish = () => {
    if (onDone) onDone();
    else if (target) window.location.assign(target);
  };

  const submitPassword = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      await api(tenant, "/auth/login", { method: "POST", body: { mobile, password } });
      finish();
    });
  };

  const submitCode = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      await api(tenant, "/auth/otp/verify", { method: "POST", body: { mobile, code } });
      finish();
    });
  };

  const back = () => {
    setStep("mobile");
    setError(null);
    setPassword("");
    setCode("");
  };
  const fieldError = (name: string) => error?.fields[name];
  const generalError = error && Object.keys(error.fields).length === 0 ? error.message : null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {step !== "mobile" ? (
        <button type="button" onClick={back} className="mb-4 flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800">
          <ArrowRight className="size-4" />
          <span dir="ltr">{mobile}</span>
          <span>· تغییر شماره</span>
        </button>
      ) : null}

      {step === "mobile" ? (
        <form onSubmit={submitMobile} className="flex flex-col gap-4">
          <Field label="شماره موبایل" error={fieldError("mobile")}>
            <Input dir="ltr" inputMode="tel" autoComplete="tel" autoFocus value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="09xxxxxxxxx" aria-invalid={Boolean(fieldError("mobile"))} className="h-12 text-center text-base tracking-widest" />
          </Field>
          <FormError message={generalError} />
          <Button type="submit" variant={variant} loading={busy} className="h-12">
            ادامه
          </Button>
        </form>
      ) : null}

      {step === "password" ? (
        <form onSubmit={submitPassword} className="flex flex-col gap-4">
          <Field label="رمز عبور">
            <Input type="password" autoComplete="current-password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)} className="h-12" />
          </Field>
          <FormError message={generalError} />
          <Button type="submit" variant={variant} loading={busy} disabled={!password} className="h-12">
            ورود
          </Button>
          <button type="button" disabled={busy} onClick={() => sendCode(mobile)} className={`text-sm hover:underline disabled:opacity-50 ${link}`}>
            ورود با کد یک‌بارمصرف
          </button>
        </form>
      ) : null}

      {step === "code" ? (
        <form onSubmit={submitCode} className="flex flex-col gap-4">
          <Field label="کد تأیید پیامک‌شده" help={challenge ? `کد تا ${fa(Math.round(challenge.expires_in / 60))} دقیقه معتبر است` : undefined}>
            <Input
              ref={codeRef}
              dir="ltr"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/[^\d۰-۹]/g, "").slice(0, 8))}
              className="h-12 text-center text-xl tracking-[0.5em]"
            />
          </Field>
          {challenge?.debug_code ? (
            <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs leading-6 text-amber-800">
              محیط توسعه: پیامک واقعی ارسال نمی‌شود. کد ورود <strong dir="ltr">{challenge.debug_code}</strong> است (در لاگ بک‌اند هم چاپ شده).
            </p>
          ) : null}
          <FormError message={generalError} />
          <Button type="submit" variant={variant} loading={busy} disabled={code.length < 4} className="h-12">
            تأیید و ورود
          </Button>
          <button type="button" disabled={busy || resendIn > 0} onClick={() => sendCode(mobile)} className={`text-sm hover:underline disabled:text-slate-400 disabled:no-underline ${link}`}>
            {resendIn > 0 ? `ارسال دوباره کد تا ${fa(resendIn)} ثانیه دیگر` : "ارسال دوباره کد"}
          </button>
        </form>
      ) : null}
    </div>
  );
}
