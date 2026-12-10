"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, Leaf } from "lucide-react";
import { Product, getLowestPrice } from "@/data/products";
import { buildProductWhatsAppMessage } from "@/lib/whatsapp";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
  location?: string;
}

export function ProductCard({
  product,
  location = "product_card",
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const lowestPrice = getLowestPrice(product);
  const weightOptions = product.sizes.map((s) => s.label).join(" · ");
  const waMessage = buildProductWhatsAppMessage({
    productName: product.name,
    customTemplate: product.whatsappCustomMessage,
  });

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs md:hover:-translate-y-1 md:hover:shadow-lg active:scale-[0.98] motion-safe:transition-all motion-safe:duration-200">
      {/* Product Image */}
      <Link
        href={`/product/${product.slug}`}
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

        {(product.isBestseller || product.offerLabel) && (
          <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 rounded-full bg-forest/95 text-white text-[10px] sm:text-[11px] font-medium tracking-wide px-2.5 py-1 shadow-xs">
            {product.offerLabel || "Bestseller"}
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf mb-1 truncate">
          {product.primaryCategoryName}
        </span>

        <Link
          href={`/product/${product.slug}`}
          className="group-hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-sm"
        >
          <h3 className="font-serif text-[15px] sm:text-lg font-semibold text-charcoal leading-snug mb-1 line-clamp-2 transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs sm:text-sm text-muted line-clamp-1 mb-3">
          {product.shortDescription}
        </p>

        {/* Price & Sizes */}
        <div className="mt-auto pt-2.5 border-t border-border/60">
          <div className="flex items-baseline justify-between gap-1 mb-0.5">
            <span className="text-base font-bold text-forest">
              From ₹{lowestPrice}
            </span>
            <span className="text-[11px] text-muted font-medium">
              {product.availability}
            </span>
          </div>
          <p className="text-[11px] text-muted mb-3 truncate">
            Sizes:{" "}
            <span className="text-charcoal font-medium">{weightOptions}</span>
          </p>

          {/* Actions: Sleek single-row Order on WhatsApp + compact Info ("i") button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <WhatsAppButton
              message={waMessage}
              label="Order"
              location={location}
              productName={product.name}
              variant="primary"
              className="flex-1 min-w-0 min-h-[40px] sm:min-h-[44px] py-2 px-2.5 sm:px-3.5 text-xs sm:text-sm whitespace-nowrap"
            />
            <Link
              href={`/product/${product.slug}`}
              aria-label={`View info for ${product.name}`}
              title={`Info — ${product.name}`}
              className="inline-flex items-center justify-center gap-1 min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 rounded-full border border-forest/30 bg-cream/60 text-forest hover:bg-forest hover:text-white text-xs font-semibold transition-colors duration-200 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
            >
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Info</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
