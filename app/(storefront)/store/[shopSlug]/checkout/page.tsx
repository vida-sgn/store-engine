import type { Metadata } from "next";
import { Checkout } from "@/components/storefront/checkout";

export const metadata: Metadata = { title: "تسویه حساب" };

export default function CheckoutPage() {
  return (
    <main className="w-full pb-28 md:pb-4">
      <Checkout />
    </main>
  );
}
