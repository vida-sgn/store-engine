"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { QueryClient, QueryClientProvider, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, ApiError, type DataResponse } from "@/lib/admin/api";

export interface AdminUser {
  id: number;
  name: string;
  mobile: string;
  email: string;
  is_staff: boolean;
  has_password: boolean;
  roles: string[];
  permissions: string[];
}

interface Session {
  /** اسلاگ فروشگاه؛ در هدر X-Tenant فرستاده می‌شود */
  tenant: string;
  shopTitle: string;
  /** پیشوند مسیرهای پنل: /admin/{shopId} */
  basePath: string;
  user: AdminUser;
  can: (permission: string) => boolean;
  logout: () => Promise<void>;
  /** درخواست به API همین فروشگاه */
  request: <T>(path: string, options?: Parameters<typeof api>[2]) => Promise<T>;
}

const SessionContext = createContext<Session | null>(null);

export function useAdmin(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error("useAdmin باید داخل AdminProvider استفاده شود");
  return session;
}

function Guard({ tenant, shopTitle, basePath, children }: { tenant: string; shopTitle: string; basePath: string; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const loginUrl = `${basePath}/login?next=${encodeURIComponent(pathname ?? basePath)}`;
  const queryClient = useQueryClient();

  // خروج: نشست سمت سرور باطل و کش داده‌های پنل پاک می‌شود تا کاربر بعدی چیزی از قبلی نبیند
  const logout = useCallback(async () => {
    await api(tenant, "/auth/logout", { method: "POST" }).catch(() => undefined);
    queryClient.clear();
    router.replace(`${basePath}/login`);
  }, [tenant, basePath, queryClient, router]);

  const me = useQuery({
    queryKey: ["me", tenant],
    queryFn: () => api<DataResponse<{ user: AdminUser }>>(tenant, "/auth/me"),
    retry: false,
    staleTime: 60_000,
  });

  const request = useCallback(
    async <T,>(path: string, options?: Parameters<typeof api>[2]) => {
      try {
        return await api<T>(tenant, path, options);
      } catch (error) {
        // نشست وسط کار منقضی شده: کاربر به صفحه ورود برمی‌گردد
        if (error instanceof ApiError && error.status === 401) router.replace(loginUrl);
        throw error;
      }
    },
    [tenant, router, loginUrl]
  );

  const user = me.data?.data.user;
  const session = useMemo<Session | null>(() => {
    if (!user) return null;
    const granted = new Set(user.permissions);
    return {
      tenant,
      shopTitle,
      basePath,
      user,
      can: (permission) => granted.has("*") || granted.has(permission),
      logout,
      request,
    };
  }, [user, tenant, shopTitle, basePath, request, logout]);

  const unauthorized = me.error instanceof ApiError && me.error.status === 401;
  useEffect(() => {
    if (unauthorized) router.replace(loginUrl);
  }, [unauthorized, router, loginUrl]);

  if (me.isPending) {
    return <div className="grid min-h-screen place-items-center bg-slate-50 text-sm text-slate-500">در حال بررسی ورود…</div>;
  }
  if (me.error) {
    if (unauthorized) {
      return <div className="grid min-h-screen place-items-center bg-slate-50 text-sm text-slate-500">در حال انتقال به صفحه ورود…</div>;
    }
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 p-6">
        <div className="max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <p className="font-bold text-slate-800">پنل مدیریت در دسترس نیست</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">{me.error.message}</p>
          <button type="button" onClick={() => me.refetch()} className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white">
            تلاش دوباره
          </button>
        </div>
      </div>
    );
  }
  if (!session || !session.user.is_staff) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 p-6">
        <div className="max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <p className="font-bold text-slate-800">این حساب به پنل مدیریت دسترسی ندارد</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">با شماره‌ای وارد شوید که مدیر فروشگاه برایش نقش تعریف کرده است.</p>
          <button
            type="button"
            onClick={logout}
            className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white"
          >
            ورود با حساب دیگر
          </button>
        </div>
      </div>
    );
  }
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

/** نشست ادمین و کش داده‌ها؛ بدون ورود معتبر، محتوای پنل اصلاً رندر نمی‌شود. */
export function AdminProvider(props: { tenant: string; shopTitle: string; basePath: string; children: ReactNode }) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1, staleTime: 10_000 } } }));
  return (
    <QueryClientProvider client={client}>
      <Guard {...props} />
    </QueryClientProvider>
  );
}
