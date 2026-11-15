import type { Metadata } from "next";
import { Account } from "@/components/storefront/account";

export const metadata: Metadata = { title: "حساب من" };

export default function AccountPage() {
  return (
    <main className="w-full pb-28 md:pb-4">
      <Account />
    </main>
  );
}
