"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiError, type DataResponse } from "@/lib/admin/api";
import { useStore } from "./store-context";

export interface Customer {
  id: number;
  name: string;
  mobile: string;
  email: string;
}

type State = { status: "loading" } | { status: "guest" } | { status: "ready"; customer: Customer } | { status: "error"; message: string };

/** مشتری واردشده ویتترین؛ نشست همان کوکی HttpOnly بک‌اند است. */
export function useCustomer() {
  const { shopSlug } = useStore();
  const [state, setState] = useState<State>({ status: "loading" });

  const reload = useCallback(async () => {
    try {
      const res = await api<DataResponse<{ user: Customer }>>(shopSlug, "/auth/me");
      setState({ status: "ready", customer: res.data.user });
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) setState({ status: "guest" });
      else setState({ status: "error", message: error instanceof Error ? error.message : "خطای ناشناخته" });
    }
  }, [shopSlug]);

  useEffect(() => {
    // بارگذاری اولیه وضعیت ورود؛ نتیجه با setState داخل reload ثبت می‌شود
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload();
  }, [reload]);

  const logout = useCallback(async () => {
    await api(shopSlug, "/auth/logout", { method: "POST" }).catch(() => undefined);
    setState({ status: "guest" });
  }, [shopSlug]);

  return { state, reload, logout };
}
