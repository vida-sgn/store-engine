/**
 * کلاینت API بک‌اند Go برای پنل مدیریت.
 * همه درخواست‌ها از مسیر /backend (rewrite در next.config) می‌روند تا کوکی HttpOnly نشست
 * خودکار همراهشان باشد؛ فروشگاه با هدر X-Tenant مشخص می‌شود.
 */

export interface ListMeta {
  page: number;
  per_page: number;
  total: number;
}

export interface ListResponse<T> {
  data: T[];
  meta: ListMeta;
}

export interface DataResponse<T> {
  data: T;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    /** خطاهای اعتبارسنجی به تفکیک فیلد */
    public fields: Record<string, string> = {}
  ) {
    super(message);
  }
}

type Query = Record<string, string | number | boolean | null | undefined>;

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  query?: Query;
  /** برای آپلود فایل؛ با body با هم استفاده نمی‌شود */
  formData?: FormData;
  signal?: AbortSignal;
}

const API_BASE = "/backend/api/v1";

export async function api<T>(tenant: string, path: string, options: RequestOptions = {}): Promise<T> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(options.query ?? {})) {
    if (value !== undefined && value !== null && value !== "") params.set(key, String(value));
  }
  const url = `${API_BASE}${path}${params.size ? `?${params}` : ""}`;
  const headers: Record<string, string> = { "X-Tenant": tenant };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";

  let res: Response;
  try {
    res = await fetch(url, {
      method: options.method ?? "GET",
      headers,
      body: options.formData ?? (options.body !== undefined ? JSON.stringify(options.body) : undefined),
      credentials: "same-origin",
      signal: options.signal,
    });
  } catch {
    throw new ApiError(0, "network", "ارتباط با سرور برقرار نشد؛ اتصال اینترنت یا روشن بودن بک‌اند را بررسی کنید");
  }
  if (res.status === 204) return undefined as T;

  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    const error = payload?.error;
    throw new ApiError(res.status, error?.code ?? "unknown", error?.message ?? "خطای ناشناخته از سرور", error?.fields ?? {});
  }
  return payload as T;
}
