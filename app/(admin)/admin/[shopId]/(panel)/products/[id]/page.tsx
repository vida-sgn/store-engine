"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { ProductForm } from "@/components/admin/product-form";
import { useAdmin } from "@/components/admin/session";
import { ListState } from "@/components/admin/ui";
import type { DataResponse } from "@/lib/admin/api";
import type { Product } from "@/lib/admin/types";

export default function EditProductPage({ params }: PageProps<"/admin/[shopId]/products/[id]">) {
  const { id } = use(params);
  const { request, tenant } = useAdmin();
  const product = useQuery({ queryKey: ["product", tenant, id], queryFn: () => request<DataResponse<Product>>(`/admin/products/${id}`), gcTime: 0 });
  if (!product.data) return <ListState loading={product.isPending} error={product.error} empty={false} onRetry={() => product.refetch()} />;
  // key تضمین می‌کند فرم با داده تازه سرور از نو ساخته شود
  return <ProductForm key={product.data.data.id} product={product.data.data} />;
}
