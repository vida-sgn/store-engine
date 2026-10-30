"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Puck, Data } from "@measured/puck";
import "@measured/puck/puck.css";
import { puckConfig } from "@/components/puck/puck.config";

export default function BuilderPage() {
  const params = useParams<{ shopId: string; pageId: string }>();
  const storageKey = `puck-data-${params.shopId}-${params.pageId}`;

  const [initialData, setInitialData] = useState<Data>({
    content: [],
    root: { props: { title: "صفحه اصلی" } },
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setInitialData(JSON.parse(saved));
    setIsLoaded(true);
  }, [storageKey]);

  const handlePublish = async (data: Data) => {
    localStorage.setItem(storageKey, JSON.stringify(data));
    alert("چیدمان صفحه با موفقیت به صورت JSON ذخیره شد!");
    console.log("Generated SDUI JSON:", data);
  };

  if (!isLoaded) {
    return <div className="p-10 text-center">در حال بارگذاری موتور صفحه‌ساز...</div>;
  }

  return (
    <div className="h-screen w-full" dir="ltr">
      <Puck config={puckConfig} data={initialData} onPublish={handlePublish} />
    </div>
  );
}