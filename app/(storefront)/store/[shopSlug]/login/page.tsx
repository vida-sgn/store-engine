import { redirect } from "next/navigation";

/** ورود مشتری در صفحه حساب انجام می‌شود؛ این آدرس برای لینک‌های /login نگه داشته شده است. */
export default async function StoreLoginPage({ params }: PageProps<"/store/[shopSlug]/login">) {
  const { shopSlug } = await params;
  redirect(`/store/${shopSlug}/account`);
}
