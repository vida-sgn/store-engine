"use client";

/** اجزای پایه رابط پنل مدیریت؛ صفحه‌ها و فرم‌ساز عمومی همه از همین‌ها ساخته می‌شوند. */

import { useEffect, useId, useRef, type ComponentProps, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Loader2, X } from "lucide-react";
import { fa } from "@/lib/admin/format";
import { cn } from "@/lib/utils";

const control =
  "h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-50 disabled:text-slate-400 aria-invalid:border-rose-400";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(control, "h-auto min-h-24 py-2.5 leading-7", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <select className={cn(control, "pe-8", className)} {...props}>
      {children}
    </select>
  );
}

export function Switch({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <label className={cn("flex min-h-10 cursor-pointer items-center gap-3 text-sm text-slate-700", disabled && "cursor-not-allowed opacity-60")}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn("relative h-6 w-11 shrink-0 rounded-full transition", checked ? "bg-indigo-600" : "bg-slate-300")}
      >
        <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow transition-all", checked ? "right-[22px]" : "right-0.5")} />
      </button>
      {label}
    </label>
  );
}

/** برچسب، راهنما و خطای یک فیلد فرم */
export function Field({ label, error, help, required, children, className }: { label: string; error?: string; help?: string; required?: boolean; children: ReactNode; className?: string }) {
  return (
    <label className={cn("flex flex-col gap-1.5 text-sm", className)}>
      <span className="font-medium text-slate-700">
        {label}
        {required ? <span className="text-rose-500"> *</span> : null}
      </span>
      {children}
      {error ? <span className="text-xs text-rose-600">{error}</span> : help ? <span className="text-xs text-slate-500">{help}</span> : null}
    </label>
  );
}

type ButtonVariant = "primary" | "brand" | "outline" | "ghost" | "danger";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-500",
  // رنگ برند فروشگاه؛ برای صفحه‌های ویتترین (ورود مشتری، تسویه)
  brand: "bg-brand text-white hover:brightness-110",
  outline: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
  ghost: "text-slate-600 hover:bg-slate-100",
  danger: "bg-rose-50 text-rose-700 hover:bg-rose-100",
};

export function Button({
  variant = "primary",
  size = "md",
  loading,
  className,
  children,
  disabled,
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant; size?: "sm" | "md"; loading?: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-xl font-medium transition disabled:cursor-not-allowed disabled:opacity-60",
        size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-sm",
        buttonStyles[variant],
        className
      )}
      {...props}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : null}
      {children}
    </button>
  );
}

export function Card({ title, action, children, className }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-slate-200 bg-white", className)}>
      {title || action ? (
        <header className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
          <h2 className="font-bold text-slate-800">{title}</h2>
          {action}
        </header>
      ) : null}
      <div className="p-5">{children}</div>
    </section>
  );
}

export type Tone = "slate" | "green" | "amber" | "red" | "blue" | "violet";

const tones: Record<Tone, string> = {
  slate: "bg-slate-100 text-slate-700",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-rose-50 text-rose-700",
  blue: "bg-sky-50 text-sky-700",
  violet: "bg-violet-50 text-violet-700",
};

export function Badge({ tone = "slate", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap", tones[tone])}>{children}</span>;
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold text-slate-800">{title}</h1>
        {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/** وضعیت‌های بارگذاری، خطا و خالی یک فهرست */
export function ListState({ loading, error, empty, emptyText = "موردی پیدا نشد", onRetry }: { loading: boolean; error?: Error | null; empty: boolean; emptyText?: string; onRetry?: () => void }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500">
        <Loader2 className="size-4 animate-spin" />
        در حال بارگذاری…
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-sm">
        <span className="text-rose-600">{error.message}</span>
        {onRetry ? (
          <Button variant="outline" size="sm" onClick={onRetry}>
            تلاش دوباره
          </Button>
        ) : null}
      </div>
    );
  }
  if (empty) return <p className="py-16 text-center text-sm text-slate-500">{emptyText}</p>;
  return null;
}

export function Pagination({ page, perPage, total, onPage }: { page: number; perPage: number; total: number; onPage: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(total / perPage));
  if (total <= perPage) return null;
  return (
    <nav aria-label="صفحه‌بندی" className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-sm text-slate-600">
      <span>
        {fa((page - 1) * perPage + 1)} تا {fa(Math.min(page * perPage, total))} از {fa(total)}
      </span>
      <div className="flex items-center gap-1">
        <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="صفحه قبل">
          <ChevronRight className="size-4" />
        </Button>
        <span className="px-2">
          {fa(page)} از {fa(pages)}
        </span>
        <Button variant="outline" size="sm" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label="صفحه بعد">
          <ChevronLeft className="size-4" />
        </Button>
      </div>
    </nav>
  );
}

/** پنجره روی صفحه بر پایه <dialog> مرورگر: تله فوکوس و بستن با Escape را خودش دارد */
export function Modal({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={ref}
      dir="rtl"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={cn("m-auto max-h-[90vh] w-[calc(100%-2rem)] overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-900/40", wide ? "max-w-3xl" : "max-w-lg")}
    >
      <div className="flex max-h-[90vh] flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
          <h2 id={titleId} className="font-bold text-slate-800">
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="بستن" className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100">
            <X className="size-4" />
          </button>
        </header>
        <div className="overflow-y-auto p-5">{children}</div>
        {footer ? <footer className="flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-3.5">{footer}</footer> : null}
      </div>
    </dialog>
  );
}

export function ConfirmDialog({ open, title, message, confirmText = "حذف", loading, onConfirm, onClose }: { open: boolean; title: string; message: string; confirmText?: string; loading?: boolean; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            انصراف
          </Button>
          <Button variant="danger" loading={loading} onClick={onConfirm}>
            {confirmText}
          </Button>
        </>
      }
    >
      <p className="text-sm leading-7 text-slate-600">{message}</p>
    </Modal>
  );
}

/** پیام خطای کلی بالای فرم (خطاهای فیلدها زیر خود فیلد نشان داده می‌شوند) */
export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
      {message}
    </p>
  );
}

export const tableStyles = {
  wrap: "overflow-x-auto",
  table: "w-full min-w-[640px] text-sm",
  th: "bg-slate-50 px-4 py-3 text-right text-xs font-medium whitespace-nowrap text-slate-500",
  td: "border-t border-slate-100 px-4 py-3 align-middle text-slate-700",
  row: "transition hover:bg-slate-50/60",
};
