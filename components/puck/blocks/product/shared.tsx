"use client";

import { PackageSearch } from "lucide-react";

/** وقتی بلاک صفحه محصول بیرون از قالب محصول گذاشته شود، به‌جای خطا راهنما نشان می‌دهد */
export function NeedsContext({ label }: { label: string }) {
  return (
    <div className="my-4 flex items-center gap-3 rounded-2xl border border-dashed border-zinc-300 bg-white p-5 text-sm text-zinc-500">
      <PackageSearch className="size-6 shrink-0 text-zinc-400" />
      بلاک «{label}» فقط در قالب صفحه محصول داده می‌گیرد.
    </div>
  );
}

export const booleanField = (label: string) => ({
  type: "radio" as const,
  label,
  options: [
    { label: "نمایش", value: true },
    { label: "مخفی", value: false },
  ],
});
