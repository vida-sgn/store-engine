"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FieldInput } from "@/components/admin/form-fields";
import { useAdmin } from "@/components/admin/session";
import { Button, Card, FormError, ListState, PageHeader } from "@/components/admin/ui";
import { ApiError, type DataResponse } from "@/lib/admin/api";
import type { FieldDef, FieldType } from "@/lib/admin/resources";

interface SettingField {
  key: string;
  label: string;
  type: FieldType;
  help?: string;
  value: unknown;
}

interface SettingGroup {
  key: string;
  label: string;
  fields: SettingField[];
}

/**
 * تنظیمات فروشگاه. گروه‌ها و فیلدها را بک‌اند تعریف می‌کند (ماژول setting) و این صفحه فقط
 * رندرشان می‌کند؛ افزودن تنظیم تازه در بک‌اند، بدون تغییر این فایل اینجا دیده می‌شود.
 */
export default function SettingsPage() {
  const { request, tenant, can } = useAdmin();
  const queryClient = useQueryClient();
  const [changes, setChanges] = useState<Record<string, unknown>>({});
  const [saved, setSaved] = useState(false);
  const key = ["settings", tenant];
  const settings = useQuery({ queryKey: key, queryFn: () => request<DataResponse<SettingGroup[]>>("/admin/settings"), enabled: can("setting.manage") });
  const save = useMutation({
    mutationFn: () => request<DataResponse<SettingGroup[]>>("/admin/settings", { method: "PUT", body: { values: changes } }),
    onSuccess: (res) => {
      queryClient.setQueryData(key, res);
      setChanges({});
      setSaved(true);
    },
  });
  if (!can("setting.manage")) return <p className="py-20 text-center text-sm text-slate-500">نقش شما به تنظیمات فروشگاه دسترسی ندارد.</p>;
  const errors = save.error instanceof ApiError ? save.error.fields : {};
  const dirty = Object.keys(changes).length > 0;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate();
      }}
    >
      <PageHeader
        title="تنظیمات فروشگاه"
        actions={
          <>
            {saved && !dirty ? <span className="text-sm text-emerald-600">تنظیمات ذخیره شد</span> : null}
            <Button type="submit" loading={save.isPending} disabled={!dirty}>
              ذخیره تنظیمات
            </Button>
          </>
        }
      />
      {save.error && !Object.keys(errors).length ? (
        <div className="mb-4">
          <FormError message={save.error.message} />
        </div>
      ) : null}
      <ListState loading={settings.isPending} error={settings.error} empty={false} onRetry={() => settings.refetch()} />
      <div className="flex flex-col gap-5">
        {settings.data?.data.map((group) => (
          <Card key={group.key} title={group.label}>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.fields.map((field) => {
                const def: FieldDef = { name: field.key, label: field.label, type: field.type, help: field.help, wide: field.type === "textarea" || field.type === "image" };
                return (
                  <FieldInput
                    key={field.key}
                    def={def}
                    value={field.key in changes ? changes[field.key] : field.value}
                    error={errors[field.key]}
                    onChange={(value) => {
                      setSaved(false);
                      // عدد خالی صفر ذخیره می‌شود؛ بک‌اند برای تنظیم عددی null نمی‌پذیرد
                      setChanges((c) => ({ ...c, [field.key]: field.type === "number" && value == null ? 0 : value }));
                    }}
                  />
                );
              })}
            </div>
          </Card>
        ))}
      </div>
    </form>
  );
}
