"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Data } from "@measured/puck";
import { RenderPuck } from "@/components/puck/render-puck";

export default function StorefrontPage() {
  const params = useParams<{ shopSlug: string; slug: string[] }>();
  const pageId = params.slug?.[0] || "home";
  const storageKey = `puck-data-${params.shopSlug}-${pageId}`;
  const [pageData, setPageData] = useState<Data | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setPageData(JSON.parse(saved));
    }
  }, [storageKey]);

  if (!pageData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        هنوز چیدمانی برای این صفحه در پنل ادمین منتشر نشده است.
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto">
      <RenderPuck data={pageData} />
    </main>
  );
}