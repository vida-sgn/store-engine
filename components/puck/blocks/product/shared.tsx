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

/**
 * فیلد بولی بلاک‌های محصول. از Round M سوییچ کپسولی است (نه رادیوی
 * «نمایش/مخفی») و همان مقدار `boolean` قبلی را می‌نویسد.
 */
export { switchField as booleanField } from "../shared";

/**
 * پراپی که Puck به هر کامپوننت می‌دهد: در ادیتور `isEditing: true` و در
 * `<Render>` فروشگاه `false` است. بوم ادیتور یک iframe بدون اسکریپت است و
 * کامپوننت‌ها با درخت React خود ادیتور رندر می‌شوند، پس تنها راه قابل‌اعتماد
 * برای فهمیدن «داخل ادیتور هستیم یا نه» همین پراپ است (نه querySelector روی
 * `[data-puck-entry]` که در سند دیگری است).
 */
export type PuckEditProps = { puck?: { isEditing?: boolean } };
