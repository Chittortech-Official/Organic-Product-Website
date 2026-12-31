"use client";

import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/categories";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedCategory } from "@/i18n/catalog-hi";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";

export function CategoryCard({
  category,
  variant = "desktop",
}: {
  category: Category;
  variant?: "mobile" | "desktop";
}) {
  const { locale } = useLanguage();
  const localized = getLocalizedCategory(category, locale);

  if (variant === "mobile") {
    return (
      <Link
        href={`/category/${category.slug}`}
        className="flex flex-col items-center gap-1.5 shrink-0 w-[78px] snap-start group focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-xl py-1"
      >
        <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-forest/20 group-hover:border-forest transition-colors bg-cream shadow-xs">
          <Image
            src={category.image}
            alt={localized.name}
            fill
            sizes="64px"
            placeholder="blur"
            blurDataURL={CREAM_BLUR_DATA_URL}
            className="object-cover object-center"
          />
        </div>
        <span className="text-[11px] font-medium text-charcoal text-center leading-tight line-clamp-2">
          {localized.name}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/category/${category.slug}`}
      className="group flex flex-col rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
        <Image
          src={category.image}
          alt={localized.name}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          placeholder="blur"
          blurDataURL={CREAM_BLUR_DATA_URL}
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-serif text-base sm:text-lg font-semibold text-forest group-hover:text-leaf transition-colors">
          {localized.name}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-muted line-clamp-2">
          {localized.shortDescription}
        </p>
      </div>
    </Link>
  );
}

