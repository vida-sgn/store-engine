"use client";

import { Render, Data } from "@measured/puck";
import { puckConfig } from "./puck.config";

export function RenderPuck({ data }: { data: Data }) {
  return <Render config={puckConfig} data={data} />;
}