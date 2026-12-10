import Image from "next/image";
import Link from "next/link";
import { Product, getLowestPrice } from "@/data/products";
import { buildProductWhatsAppMessage } from "@/lib/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
  location?: string;
}

export function ProductCard({
  product,
  location = "product_card",
}: ProductCardProps) {
  const lowestPrice = getLowestPrice(product);
  const weightOptions = product.sizes.map((s) => s.label).join(" · ");
  const waMessage = buildProductWhatsAppMessage({
    productName: product.name,
    customTemplate: product.whatsappCustomMessage,
  });

  return (
    <article className="group flex flex-col rounded-xl sm:rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 active:scale-[0.99] transition-all duration-300">
      {/* Product Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-cream block"
      >
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-center group-hover:scale-103 transition-transform duration-500"
        />
        {(product.isBestseller || product.offerLabel) && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 rounded-full bg-forest/95 text-white text-[10px] sm:text-[11px] font-medium tracking-wide px-2 py-0.5 sm:px-2.5 sm:py-1 shadow-xs">
            {product.offerLabel || "Bestseller"}
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-5">
        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-leaf mb-0.5 sm:mb-1 truncate">
          {product.primaryCategoryName}
        </span>

        <Link href={`/product/${product.slug}`} className="group-hover:text-forest">
          <h3 className="font-serif text-sm sm:text-lg font-semibold text-charcoal leading-snug mb-1 sm:mb-1.5 line-clamp-2 transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="hidden sm:line-clamp-2 text-sm text-muted mb-3 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Price & Sizes */}
        <div className="mt-auto pt-2 sm:pt-3 border-t border-border/60">
          <div className="flex items-baseline justify-between gap-1 mb-0.5 sm:mb-1">
            <span className="text-sm sm:text-base font-bold text-forest">
              From ₹{lowestPrice}
            </span>
            <span className="text-[10px] sm:text-xs text-muted font-medium">
              {product.availability}
            </span>
          </div>
          <p className="text-[10px] sm:text-xs text-muted mb-2.5 sm:mb-4 truncate">
            Sizes: <span className="text-charcoal font-medium">{weightOptions}</span>
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:grid sm:grid-cols-2 gap-1.5 sm:gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="inline-flex items-center justify-center rounded-full border border-forest/30 text-forest hover:bg-forest hover:text-white text-[11px] sm:text-sm font-medium py-1.5 sm:py-2 px-2.5 sm:px-3 transition-colors text-center"
            >
              View Details
            </Link>
            <WhatsAppButton
              message={waMessage}
              label="WhatsApp"
              location={location}
              productName={product.name}
              variant="compact"
              className="py-1.5 sm:py-2 text-[11px] sm:text-sm"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
