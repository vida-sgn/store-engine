import { mockProducts, productStatusLabels } from "@/lib/mock-data";

const statusStyles: Record<
  (typeof mockProducts)[number]["status"],
  string
> = {
  active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  draft: "border-amber-200 bg-amber-50 text-amber-700",
  archived: "border-zinc-200 bg-zinc-100 text-zinc-500",
};

export default function AdminProductsPage() {
  return (
    <div dir="rtl" className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">مدیریت محصولات</h1>
          <p className="mt-1 text-sm text-slate-500">
            فعلاً دیتای نمونه؛ پس از اتصال بک‌اند Go همین جدول به API وصل می‌شود.
          </p>
        </div>
        <button
          type="button"
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          + محصول جدید
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-3 text-right font-medium">محصول</th>
              <th className="px-5 py-3 text-right font-medium">قیمت</th>
              <th className="px-5 py-3 text-right font-medium">موجودی</th>
              <th className="px-5 py-3 text-right font-medium">وضعیت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockProducts.map((product) => (
              <tr key={product.id} className="transition hover:bg-slate-50">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-lg">
                      {product.emoji}
                    </span>
                    <span className="font-medium text-slate-800">
                      {product.name}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3 text-slate-700">{product.price}</td>
                <td className="px-5 py-3">
                  <span
                    className={
                      product.stock === 0
                        ? "font-medium text-red-600"
                        : "text-slate-700"
                    }
                  >
                    {product.stock === 0 ? "ناموجود" : `${product.stock} عدد`}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[product.status]}`}
                  >
                    {productStatusLabels[product.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
