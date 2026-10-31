"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/** پنجره ساده؛ روی موبایل از پایین بالا می‌آید و روی دسکتاپ وسط صفحه است */
export function Modal({
  open,
  title,
  onClose,
  children,
  className,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div dir="rtl" className="fixed inset-0 z-[70] flex items-end justify-center md:items-center">
      <div onClick={onClose} className="absolute inset-0 bg-zinc-950/40" />
      <div
        role="dialog"
        aria-label={title}
        className={cn(
          "relative flex max-h-[90vh] w-full flex-col rounded-t-3xl bg-white shadow-2xl md:max-w-lg md:rounded-3xl",
          className
        )}
      >
        <header className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
          <h2 className="font-bold text-zinc-900">{title}</h2>
          <button type="button" onClick={onClose} aria-label="بستن" className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100">
            <X className="size-5" />
          </button>
        </header>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
