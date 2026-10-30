"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Puck, type Data } from "@measured/puck";
import "@measured/puck/puck.css";
import { puckConfig } from "@/components/puck/puck.config";
import { resolveShop } from "@/lib/shops";

const emptyData: Data = {
  content: [],
  root: { props: { title: "صفحه اصلی" } },
};

type SaveState = "idle" | "saving" | "saved" | "error";

const saveStateLabels: Record<SaveState, string> = {
  idle: "",
  saving: "در حال انتشار…",
  saved: "منتشر شد ✓",
  error: "انتشار ناموفق بود!",
};

export default function BuilderPage() {
  const params = useParams<{ shopId: string; pageId: string }>();
  const { shopId, pageId } = params;
  const shop = resolveShop(shopId);

  // کلیدِ داده بارگذاری‌شده را نگه می‌داریم تا وضعیت «در حال بارگذاری»
  // از روی خود state مشتق شود و نیازی به setState همگام در effect نباشد
  const [loaded, setLoaded] = useState<{ key: string; data: Data } | null>(null);
  const [saveState, setSaveState] = useState<SaveState>("idle");

  useEffect(() => {
    const key = `${shopId}/${pageId}`;
    let cancelled = false;
    fetch(`/api/pages/${shopId}/${pageId}`)
      .then(async (res) => (res.ok ? ((await res.json()) as Data) : emptyData))
      .then((data) => {
        if (!cancelled) setLoaded({ key, data });
      })
      .catch(() => {
        // سرویس صفحه در دسترس نیست؛ با صفحه خالی ادامه بده تا ادیتور بلاک نشود
        if (!cancelled) setLoaded({ key, data: emptyData });
      });
    return () => {
      cancelled = true;
    };
  }, [shopId, pageId]);

  const key = `${shopId}/${pageId}`;
  const initialData = loaded && loaded.key === key ? loaded.data : emptyData;
  const isLoading = !loaded || loaded.key !== key;

  const handlePublish = useCallback(
    async (data: Data) => {
      setSaveState("saving");
      try {
        const res = await fetch(`/api/pages/${shopId}/${pageId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(await res.text());
        setSaveState("saved");
      } catch {
        setSaveState("error");
      }
    },
    [shopId, pageId]
  );

  if (isLoading) {
    return (
      <div className="p-10 text-center" dir="rtl">
        در حال بارگذاری موتور صفحه‌ساز…
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full" dir="ltr">
      <Puck config={puckConfig} data={initialData} onPublish={handlePublish} />
      <div
        dir="rtl"
        className="fixed bottom-4 left-4 z-[99999] flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-sm shadow-lg backdrop-blur"
      >
        {saveState !== "idle" && (
          <span
            className={
              saveState === "error"
                ? "font-medium text-red-600"
                : saveState === "saved"
                  ? "font-medium text-emerald-600"
                  : "text-slate-500"
            }
          >
            {saveStateLabels[saveState]}
          </span>
        )}
        {shop && (
          <Link
            href={`/store/${shop.slug}/${pageId}`}
            target="_blank"
            className="font-medium text-indigo-600 hover:underline"
          >
            مشاهده در ویتترین ↗
          </Link>
        )}
      </div>
    </div>
  );
}
