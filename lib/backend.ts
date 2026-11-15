/**
 * دسترسی سمت سرور Next.js به بک‌اند Go (برای SSR ویتترین).
 * مرورگر مستقیم از مسیر /backend (rewrite) صحبت می‌کند؛ این ماژول فقط در Server Component و
 * Route Handler استفاده می‌شود.
 */

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8088";
const TIMEOUT_MS = 4000;

export interface BackendResult<T> {
  /** وضعیت HTTP؛ صفر یعنی بک‌اند در دسترس نبود */
  status: number;
  data: T | null;
  /** کد خطای بک‌اند (مثل tenant_not_found) */
  code?: string;
  message?: string;
}

interface Options {
  method?: "GET" | "PUT" | "POST" | "DELETE";
  /** بدنه خام JSON */
  body?: string;
  /** کوکی نشست مرورگر برای مسیرهای محافظت‌شده */
  cookie?: string | null;
}

export async function backendFetch<T>(tenant: string, path: string, options: Options = {}): Promise<BackendResult<T>> {
  const headers: Record<string, string> = { "X-Tenant": tenant };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.cookie) headers.Cookie = options.cookie;
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body,
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const payload = res.status === 204 ? null : await res.json().catch(() => null);
    if (!res.ok) return { status: res.status, data: null, code: payload?.error?.code, message: payload?.error?.message };
    return { status: res.status, data: payload as T };
  } catch {
    return { status: 0, data: null, code: "unreachable", message: "ارتباط با بک‌اند برقرار نشد" };
  }
}

/** این فروشگاه در بک‌اند وجود ندارد یا بک‌اند خاموش است؛ صدازننده به داده نمونه برمی‌گردد */
export function isUnavailable(result: BackendResult<unknown>): boolean {
  return result.status === 0 || result.code === "tenant_not_found";
}
