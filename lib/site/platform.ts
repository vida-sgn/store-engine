/** درخواست‌های مرورگر به مسیرهای سطح پلتفرم بک‌اند (بدون فروشگاه): ثبت‌نام، بررسی نشانی، تماس */

export class PlatformError extends Error {
  constructor(
    public code: string,
    message: string,
    public fields: Record<string, string> = {}
  ) {
    super(message);
  }
}

export async function platform<T>(path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/backend/api/v1/platform${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: "same-origin",
    });
  } catch {
    throw new PlatformError("network", "ارتباط با سرور برقرار نشد؛ کمی بعد دوباره تلاش کنید");
  }
  if (res.status === 204) return undefined as T;
  const payload = await res.json().catch(() => null);
  if (!res.ok) throw new PlatformError(payload?.error?.code ?? "unknown", payload?.error?.message ?? "خطای ناشناخته", payload?.error?.fields ?? {});
  return payload.data as T;
}
