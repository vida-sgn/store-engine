import type { ComponentProps, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/** اجزای فرم وب‌سایت (ثبت‌نام، تماس، ورود) با ظاهر کپسولی سایت */

export const fieldClass =
  "h-13 w-full rounded-2xl border border-v-ink/15 bg-white px-4 text-base text-v-ink outline-none transition placeholder:text-v-muted/60 focus:border-v-blue focus:ring-4 focus:ring-v-blue/15 aria-invalid:border-[#c2410c]";

export function TextField({ label, error, help, className, ...props }: { label: string; error?: string; help?: ReactNode } & ComponentProps<"input">) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <span className="font-bold">{label}</span>
      <input className={cn(fieldClass, className)} aria-invalid={Boolean(error)} {...props} />
      {error ? <span className="text-xs text-[#c2410c]">{error}</span> : help ? <span className="text-xs text-v-muted">{help}</span> : null}
    </label>
  );
}

export function SubmitButton({ loading, children, className, disabled, ...props }: { loading?: boolean } & ComponentProps<"button">) {
  return (
    <button
      type="submit"
      disabled={disabled || loading}
      className={cn("v-pill v-cta flex h-14 items-center justify-center gap-2 rounded-full bg-v-blue px-7 text-base font-bold text-white hover:bg-v-blue-deep disabled:cursor-not-allowed disabled:opacity-60", className)}
      {...props}
    >
      {loading ? <Loader2 className="size-5 animate-spin" /> : null}
      {children}
    </button>
  );
}

export function FormAlert({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-2xl bg-[#ffe9dc] px-4 py-3 text-sm leading-7 text-[#9a3412]">
      {message}
    </p>
  );
}
