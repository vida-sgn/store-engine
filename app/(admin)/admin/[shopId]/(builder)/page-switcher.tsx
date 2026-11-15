"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

type PageOption = { id: string; label: string };

/** انتخاب صفحه برای طراحی، یا ساختن صفحه جدید (درباره ما، تماس، قوانین و …) */
export function PageSwitcher({ shopId, pages }: { shopId: string; pages: PageOption[] }) {
  const router = useRouter();
  const params = useParams<{ pageId?: string }>();
  const [newPage, setNewPage] = useState("");
  const current = params.pageId ?? "";
  const options = pages.some((p) => p.id === current) || !current ? pages : [...pages, { id: current, label: current }];

  const createPage = (e: React.FormEvent) => {
    e.preventDefault();
    // شناسه صفحه بخشی از آدرس است؛ فقط حروف لاتین، عدد و خط تیره
    const id = newPage.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
    if (!id) return;
    setNewPage("");
    router.push(`/admin/${shopId}/builder/${id}`);
  };

  return (
    <div className="flex items-center gap-2">
      <select
        value={current}
        onChange={(e) => router.push(`/admin/${shopId}/builder/${e.target.value}`)}
        className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-sm text-slate-700"
        aria-label="صفحه در حال طراحی"
      >
        {!current ? <option value="">انتخاب صفحه برای طراحی…</option> : null}
        {options.map((page) => (
          <option key={page.id} value={page.id}>
            {page.label}
          </option>
        ))}
      </select>
      <form onSubmit={createPage} className="flex items-center gap-1">
        <input
          value={newPage}
          onChange={(e) => setNewPage(e.target.value)}
          placeholder="صفحه جدید، مثلاً about"
          dir="ltr"
          className="h-9 w-44 rounded-lg border border-slate-200 px-2 text-left text-sm"
        />
        <button type="submit" className="h-9 rounded-lg bg-slate-900 px-3 text-sm text-white">
          ساختن
        </button>
      </form>
    </div>
  );
}
