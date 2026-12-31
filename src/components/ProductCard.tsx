"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, Leaf } from "lucide-react";
import { Product, getLowestPrice } from "@/data/products";
import { buildProductWhatsAppMessage } from "@/lib/whatsapp";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedProduct } from "@/i18n/catalog-hi";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
  location?: string;
}

export function ProductCard({
  product,
  location = "product_card",
}: ProductCardProps) {
  const { locale, t } = useLanguage();
  const localized = getLocalizedProduct(product, locale);
  const [imgError, setImgError] = useState(false);
  const lowestPrice = getLowestPrice(product);
  const weightOptions = product.sizes.map((s) => s.label).join(" · ");
  const waMessage =
    locale === "hi"
      ? `नमस्ते राजस्थान ऑर्गेनिक्स, मुझे ${localized.name} के बारे में जानकारी चाहिए। कृपया कीमत और उपलब्ध पैक साइज बताएं।`
      : buildProductWhatsAppMessage({
          productName: product.name,
          customTemplate: product.whatsappCustomMessage,
        });

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs md:hover:-translate-y-1 md:hover:shadow-lg active:scale-[0.98] motion-safe:transition-all motion-safe:duration-200">
      {/* Clean Text Tag Bar Above Image */}
      <div className="px-3 pt-2.5 pb-1.5 flex items-center justify-between gap-1.5 min-h-[28px] bg-white">
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-leaf">
          {localized.productType}
        </span>
        {(product.isBestseller || product.offerLabel) && (
          <span className="text-[10px] sm:text-[11px] font-semibold text-mustard-dark">
            ★ {t(product.offerLabel || "Bestseller", "लोकप्रिय")}
          </span>
        )}
      </div>

      {/* Product Image (clean, unobstructed) */}
      <Link
        href={`/product/${product.slug}`}
        onClick={() =>
          trackEvent("select_item", {
            item_id: product.id,
            item_name: product.name,
            item_category: product.primaryCategoryName,
          })
        }
        className="relative aspect-square w-full overflow-hidden bg-cream block focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
      >
        {!imgError && product.images[0]?.src ? (
          <Image
            src={product.images[0].src}
            alt={`${product.name} — Rajasthan Organics`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            placeholder="blur"
            blurDataURL={CREAM_BLUR_DATA_URL}
            onError={() => setImgError(true)}
            className="object-cover object-center motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-500"
          />
        ) : (
          <div className="absolute inset-0 bg-cream-dark flex flex-col items-center justify-center p-4 text-center">
            <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center mb-2">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="font-serif text-sm font-semibold text-forest">
              {product.name}
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3 sm:p-4.5">
        <span className="hidden sm:block text-[11px] font-semibold uppercase tracking-wider text-leaf mb-1 truncate">
          {localized.primaryCategoryName}
        </span>

        <Link
          href={`/product/${product.slug}`}
          className="group-hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-sm"
        >
          <h3 className="font-serif text-[14px] sm:text-lg font-semibold text-charcoal leading-snug mb-1 line-clamp-2 transition-colors duration-200">
            {localized.name}
          </h3>
        </Link>

        <p className="hidden sm:line-clamp-1 text-xs sm:text-sm text-muted mb-2.5">
          {localized.shortDescription}
        </p>

        {/* Price & Sizes */}
        <div className="mt-auto pt-2 sm:pt-2.5 border-t border-border/60">
          <div className="flex items-center justify-between gap-1.5 mb-1">
            {lowestPrice !== null ? (
              <span className="text-[15px] sm:text-base font-bold text-forest whitespace-nowrap">
                {t(`From ₹${lowestPrice}`, `₹${lowestPrice} से`)}
              </span>
            ) : (
              <span className="text-xs sm:text-sm font-semibold text-forest whitespace-nowrap">
                {t("Enquire Price", "कीमत पूछें")}
              </span>
            )}
            <span className="hidden sm:inline text-[11px] text-muted font-medium whitespace-nowrap">
              {t(product.availability, "उपलब्ध")}
            </span>
          </div>
          <p className="text-[11px] text-muted mb-2.5 sm:mb-3 truncate">
            {weightOptions}
          </p>

          {/* Actions: Sleek single-row Order on WhatsApp + compact Info ("i") button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <WhatsAppButton
              message={waMessage}
              label={t("Order", "ऑर्डर")}
              location={location}
              productName={product.name}
              variant="primary"
              className="flex-1 min-w-0 min-h-[40px] sm:min-h-[44px] py-2 px-2.5 sm:px-3.5 text-xs sm:text-sm whitespace-nowrap"
            />
            <Link
              href={`/product/${product.slug}`}
              aria-label={t(`View info for ${localized.name}`, `${localized.name} की जानकारी देखें`)}
              title={`${t("Info", "जानकारी")} — ${localized.name}`}
              className="inline-flex items-center justify-center gap-1 min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 rounded-full border border-forest/30 bg-cream/60 text-forest hover:bg-forest hover:text-white text-xs font-semibold transition-colors duration-200 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
            >
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>{t("Info", "जानकारी")}</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
