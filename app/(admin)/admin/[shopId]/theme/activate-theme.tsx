"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ThemeId } from "@/lib/themes";

export function ActivateTheme({ shopId, themeId, active }: { shopId: string; themeId: ThemeId; active: boolean }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "saving" | "error">("idle");

  if (active) {
    return <span className="flex-1 rounded-xl bg-indigo-50 px-4 py-2.5 text-center text-sm font-medium text-indigo-700">تم فعال</span>;
  }

  const activate = async () => {
    setState("saving");
    try {
      const res = await fetch(`/api/theme/${shopId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ themeId }),
      });
      if (!res.ok) throw new Error(await res.text());
      setState("idle");
      router.refresh();
    } catch {
      setState("error");
    }
  };

  return (
    <button
      type="button"
      onClick={activate}
      disabled={state === "saving"}
      className="flex-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-60"
    >
      {state === "saving" ? "در حال ذخیره…" : state === "error" ? "خطا؛ دوباره امتحان کنید" : "فعال‌سازی"}
    </button>
  );
}
