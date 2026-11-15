"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { ResourcePage } from "@/components/admin/resource-page";
import { useAdmin } from "@/components/admin/session";
import { findResource } from "@/lib/admin/resources";

/** صفحه مشترک همه منابع ساده (دسته‌بندی، برند، روش ارسال، …)؛ منبع از روی آدرس پیدا می‌شود. */
export default function ResourceRoute({ params }: PageProps<"/admin/[shopId]/[resource]">) {
  const { resource: key } = use(params);
  const { can } = useAdmin();
  const resource = findResource(key);
  if (!resource) notFound();
  if (!can(resource.view)) {
    return <p className="py-20 text-center text-sm text-slate-500">نقش شما به «{resource.title}» دسترسی ندارد.</p>;
  }
  // key باعث می‌شود با رفتن از یک منبع به منبع دیگر، جستجو و صفحه از نو شروع شود
  return <ResourcePage key={resource.key} resource={resource} />;
}
