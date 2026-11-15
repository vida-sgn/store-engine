/* eslint-disable @next/next/no-img-element -- تصاویر محصول از بک‌اند می‌آیند */
"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { useAdmin } from "@/components/admin/session";
import { Badge, Button, Card, Field, FormError, Input, ListState, Modal, PageHeader, Textarea } from "@/components/admin/ui";
import type { DataResponse } from "@/lib/admin/api";
import { fa, faDateTime, toman } from "@/lib/admin/format";
import { paymentStatus, statusTones, type Order, type OrderMeta } from "@/lib/admin/types";

const dangerStatuses = new Set(["cancelled", "returned"]);

export default function OrderDetailPage({ params }: PageProps<"/admin/[shopId]/orders/[id]">) {
  const { id } = use(params);
  const { request, tenant, basePath, can } = useAdmin();
  const queryClient = useQueryClient();
  const [target, setTarget] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [paying, setPaying] = useState(false);
  const [ref, setRef] = useState("");
  const [tracking, setTracking] = useState<string | null>(null);

  const key = ["order", tenant, id];
  const order = useQuery({ queryKey: key, queryFn: () => request<DataResponse<Order>>(`/admin/orders/${id}`) });
  const meta = useQuery({ queryKey: ["orders-meta", tenant], queryFn: () => request<DataResponse<OrderMeta>>("/admin/orders/meta"), staleTime: Infinity });
  const label = (status: string) => meta.data?.data.statuses.find((s) => s.key === status)?.label ?? status;

  const onDone = (res: DataResponse<Order>) => {
    queryClient.setQueryData(key, res);
    queryClient.invalidateQueries({ queryKey: ["orders", tenant] });
    queryClient.invalidateQueries({ queryKey: ["dashboard", tenant] });
    setTarget(null);
    setPaying(false);
    setNote("");
    setRef("");
    setTracking(null);
  };
  const changeStatus = useMutation({ mutationFn: () => request<DataResponse<Order>>(`/admin/orders/${id}/status`, { method: "PUT", body: { status: target, note } }), onSuccess: onDone });
  const confirmPayment = useMutation({ mutationFn: () => request<DataResponse<Order>>(`/admin/orders/${id}/payment`, { method: "POST", body: { ref } }), onSuccess: onDone });
  const saveDetails = useMutation({
    mutationFn: () => request<DataResponse<Order>>(`/admin/orders/${id}`, { method: "PUT", body: { tracking_code: tracking ?? "", note: order.data?.data.note ?? "" } }),
    onSuccess: onDone,
  });

  const o = order.data?.data;
  if (!o) return <ListState loading={order.isPending} error={order.error} empty={false} onRetry={() => order.refetch()} />;
  const canManage = can("order.manage");
  const a = o.address;

  return (
    <>
      <Link href={`${basePath}/orders`} className="mb-3 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800">
        <ArrowRight className="size-4" />
        همه سفارش‌ها
      </Link>
      <PageHeader
        title={`سفارش #${fa(Number(o.number)).replace(/٬/g, "")}`}
        description={`ثبت‌شده در ${faDateTime(o.created_at)}`}
        actions={
          <>
            <Badge tone={statusTones[o.status]}>{o.status_label}</Badge>
            <Badge tone={paymentStatus[o.payment_status].tone}>{paymentStatus[o.payment_status].label}</Badge>
          </>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          {canManage && (o.next_statuses.length || o.payment_status === "unpaid") ? (
            <Card title="اقدام بعدی">
              <div className="flex flex-wrap gap-2">
                {o.payment_status === "unpaid" && !dangerStatuses.has(o.status) ? <Button onClick={() => setPaying(true)}>تأیید پرداخت</Button> : null}
                {o.next_statuses.map((s) => (
                  <Button key={s} variant={dangerStatuses.has(s) ? "danger" : "outline"} onClick={() => setTarget(s)}>
                    {dangerStatuses.has(s) ? label(s).replace(" شده", "") + " سفارش" : `تغییر به «${label(s)}»`}
                  </Button>
                ))}
              </div>
            </Card>
          ) : null}

          <Card title={`اقلام سفارش (${fa(o.item_count)} قلم)`}>
            <ul className="flex flex-col divide-y divide-slate-100">
              {o.items?.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-3 text-sm">
                  {item.image ? <img src={item.image} alt="" className="size-14 shrink-0 rounded-lg object-cover ring-1 ring-slate-200" /> : <span className="size-14 shrink-0 rounded-lg bg-slate-100" />}
                  <div className="flex min-w-0 flex-1 flex-col">
                    {item.product_id ? (
                      <Link href={`${basePath}/products/${item.product_id}`} className="truncate font-medium hover:text-indigo-700">
                        {item.title}
                      </Link>
                    ) : (
                      <span className="truncate font-medium">{item.title}</span>
                    )}
                    {item.variant_label ? <span className="text-xs text-slate-500">{item.variant_label}</span> : null}
                  </div>
                  <span className="shrink-0 text-xs text-slate-500">
                    {fa(item.quantity)} × {fa(item.unit_price)}
                  </span>
                  <strong className="shrink-0 whitespace-nowrap">{toman(item.total)}</strong>
                </li>
              ))}
            </ul>
            <dl className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">جمع کالاها</dt><dd>{toman(o.subtotal)}</dd></div>
              {o.discount_total ? (
                <div className="flex justify-between text-rose-600"><dt>تخفیف{o.discount_code ? ` (${o.discount_code})` : ""}</dt><dd>− {toman(o.discount_total)}</dd></div>
              ) : null}
              <div className="flex justify-between"><dt className="text-slate-500">ارسال ({o.carrier_name || "—"})</dt><dd>{o.shipping_total ? toman(o.shipping_total) : "رایگان"}</dd></div>
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold"><dt>مبلغ نهایی</dt><dd>{toman(o.total)}</dd></div>
            </dl>
          </Card>

          <Card title="تاریخچه سفارش">
            <ol className="flex flex-col gap-4">
              {o.events?.map((e, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-indigo-500" />
                  <div className="flex flex-col">
                    <span className="font-medium">{e.to_label}</span>
                    {e.note ? <span className="text-slate-600">{e.note}</span> : null}
                    <span className="text-xs text-slate-500">
                      {faDateTime(e.created_at)}
                      {e.user_name ? ` · ${e.user_name}` : ""}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card title="مشتری">
            <div className="flex flex-col gap-1 text-sm">
              <Link href={`${basePath}/customers?q=${o.customer_mobile}`} className="font-medium hover:text-indigo-700">
                {o.customer_name || "بدون نام"}
              </Link>
              <span dir="ltr" className="text-right text-slate-500">{o.customer_mobile}</span>
            </div>
          </Card>
          <Card title="نشانی تحویل">
            <address className="flex flex-col gap-1 text-sm leading-7 text-slate-700 not-italic">
              <strong>{a.receiver}</strong>
              <span>
                {a.state}، {a.city}، {a.address}
                {a.plaque ? `، پلاک ${a.plaque}` : ""}
                {a.unit ? `، واحد ${a.unit}` : ""}
              </span>
              {a.postal_code ? <span>کد پستی: <span dir="ltr">{a.postal_code}</span></span> : null}
              <span dir="ltr" className="text-right text-slate-500">{a.phone}</span>
            </address>
          </Card>
          <Card title="پرداخت و ارسال">
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">روش پرداخت</dt><dd>{o.payment_method_label}</dd></div>
              {o.payment_ref ? <div className="flex justify-between gap-3"><dt className="text-slate-500">شماره پیگیری</dt><dd className="truncate">{o.payment_ref}</dd></div> : null}
              {o.paid_at ? <div className="flex justify-between"><dt className="text-slate-500">زمان پرداخت</dt><dd>{faDateTime(o.paid_at)}</dd></div> : null}
              <div className="flex justify-between"><dt className="text-slate-500">روش ارسال</dt><dd>{o.carrier_name || "—"}</dd></div>
            </dl>
            <div className="mt-4 flex items-end gap-2 border-t border-slate-100 pt-4">
              <Field label="کد رهگیری مرسوله" className="flex-1">
                <Input dir="ltr" value={tracking ?? o.tracking_code} onChange={(e) => setTracking(e.target.value)} disabled={!canManage} />
              </Field>
              {canManage ? (
                <Button variant="outline" loading={saveDetails.isPending} disabled={tracking == null || tracking === o.tracking_code} onClick={() => saveDetails.mutate()}>
                  ذخیره
                </Button>
              ) : null}
            </div>
            <FormError message={saveDetails.error?.message} />
          </Card>
          {o.note ? (
            <Card title="یادداشت سفارش">
              <p className="text-sm leading-7 text-slate-700">{o.note}</p>
            </Card>
          ) : null}
        </div>
      </div>

      <Modal
        open={target != null}
        onClose={() => {
          setTarget(null);
          changeStatus.reset();
        }}
        title={target ? `تغییر وضعیت به «${label(target)}»` : ""}
        footer={
          <>
            <Button variant="outline" onClick={() => setTarget(null)}>
              انصراف
            </Button>
            <Button variant={target && dangerStatuses.has(target) ? "danger" : "primary"} loading={changeStatus.isPending} onClick={() => changeStatus.mutate()}>
              تأیید
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          {target && dangerStatuses.has(target) ? <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-sm leading-6 text-amber-800">کالاهای این سفارش به انبار برمی‌گردند{o.payment_status === "paid" ? " و پرداخت «برگشت وجه» علامت می‌خورد (بازگرداندن پول را خودتان انجام دهید)" : ""}. این وضعیت پایانی است.</p> : null}
          <Field label="یادداشت (اختیاری)">
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="در تاریخچه سفارش ثبت می‌شود" />
          </Field>
          <FormError message={changeStatus.error?.message} />
        </div>
      </Modal>

      <Modal
        open={paying}
        onClose={() => {
          setPaying(false);
          confirmPayment.reset();
        }}
        title="تأیید پرداخت سفارش"
        footer={
          <>
            <Button variant="outline" onClick={() => setPaying(false)}>
              انصراف
            </Button>
            <Button loading={confirmPayment.isPending} onClick={() => confirmPayment.mutate()}>
              پرداخت دریافت شد
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-7 text-slate-600">
            مبلغ <strong>{toman(o.total)}</strong> با روش «{o.payment_method_label}» دریافت شده است؟
          </p>
          <Field label="شماره پیگیری یا فیش (اختیاری)">
            <Input value={ref} onChange={(e) => setRef(e.target.value)} />
          </Field>
          <FormError message={confirmPayment.error?.message} />
        </div>
      </Modal>
    </>
  );
}
