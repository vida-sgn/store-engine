"use client";

import { Render, Data } from "@measured/puck";
import { PageDataProvider, type PageData } from "@/components/storefront/page-data";
import { puckConfig } from "./puck.config";

export function RenderPuck({ data, pageData = null }: { data: Data; pageData?: PageData | null }) {
  return (
    <PageDataProvider value={pageData}>
      <Render config={puckConfig} data={data} />
    </PageDataProvider>
  );
}
