"use client";

import { useLanguage } from "@/context/LanguageContext";

export function T({ en, hi }: { en: string; hi: string }) {
  const { locale } = useLanguage();
  return <>{locale === "hi" ? hi : en}</>;
}

