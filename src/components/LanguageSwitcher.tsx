"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`inline-flex items-center rounded-full border border-border bg-white p-0.5 shadow-xs ${
        compact ? "text-[11px]" : "text-xs"
      }`}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`rounded-full font-semibold transition-colors cursor-pointer ${
          compact ? "px-2 py-1 min-h-[28px]" : "px-2.5 py-1 min-h-[32px]"
        } ${
          locale === "en"
            ? "bg-forest text-white"
            : "text-charcoal hover:text-forest"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("hi")}
        aria-pressed={locale === "hi"}
        className={`rounded-full font-semibold transition-colors cursor-pointer ${
          compact ? "px-2 py-1 min-h-[28px]" : "px-2.5 py-1 min-h-[32px]"
        } ${
          locale === "hi"
            ? "bg-forest text-white"
            : "text-charcoal hover:text-forest"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}

