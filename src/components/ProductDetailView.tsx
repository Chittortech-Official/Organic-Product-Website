"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  HelpCircle,
  Leaf,
  MessageCircle,
  Package,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import { Product } from "@/data/products";
import {
  buildBulkWhatsAppMessage,
  buildProductWhatsAppMessage,
} from "@/lib/whatsapp";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { WhatsAppButton } from "./WhatsAppButton";

export function ProductDetailView({ product }: { product: Product }) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [policyError, setPolicyError] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("overview");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedSize = product.sizes[selectedSizeIndex] || product.sizes[0];
  const activeImage = product.images[selectedImageIndex] || product.images[0];

  const waMessage = buildProductWhatsAppMessage({
    productName: product.name,
    selectedSize: selectedSize.label,
    selectedPrice: selectedSize.price,
  });
  const bulkWaMessage = buildBulkWhatsAppMessage(product.name);

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* Top 2-Column Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-square w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-border shadow-xs">
            <Image
              src={activeImage.src}
              alt={`${product.name} — Rajasthan Organics`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL={CREAM_BLUR_DATA_URL}
              className="object-cover object-center"
            />
            {(product.isOrganic || product.isBestseller || product.offerLabel) && (
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-1.5 sm:gap-2">
                {product.isOrganic && (
                  <span className="rounded-full bg-leaf text-white text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-xs">
                    100% Organic
                  </span>
                )}
                {(product.isBestseller || product.offerLabel) && (
                  <span className="rounded-full bg-forest text-white text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-xs">
                    {product.offerLabel || "Bestseller"}
                  </span>
                )}
              </div>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    idx === selectedImageIndex
                      ? "border-forest ring-2 ring-forest/20"
                      : "border-border hover:border-forest/50"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Unified Order Card */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <div className="mb-1.5 flex items-center justify-center lg:justify-start gap-2 text-[11px] font-semibold uppercase tracking-wider text-leaf">
            <Link
              href={`/category/${product.categorySlugs[0]}`}
              className="hover:underline"
            >
              {product.primaryCategoryName}
            </Link>
            <span>·</span>
            <span>{product.productType}</span>
          </div>

          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest leading-tight mb-2">
            {product.name}
          </h1>

          <p className="text-sm sm:text-base text-muted leading-relaxed mb-4 max-w-md mx-auto lg:mx-0">
            {product.shortDescription}
          </p>

          {/* Unified Price, Packaging, Order & Bulk Card */}
          <div className="rounded-2xl bg-white border border-border p-4 sm:p-5 mb-4 shadow-xs space-y-4">
            {/* Price & Availability Row */}
            <div className="pb-3.5 border-b border-border/80 text-center lg:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 items-center">
                <div className="flex items-baseline justify-center lg:justify-start gap-2">
                  {typeof selectedSize.price === "number" ? (
                    <>
                      <span className="text-2xl sm:text-3xl font-bold text-forest">
                        ₹{selectedSize.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-muted">
                        / {selectedSize.label}
                      </span>
                    </>
                  ) : (
                    <span className="text-lg sm:text-xl font-bold text-forest">
                      Price on WhatsApp ({selectedSize.label})
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-leaf-soft text-forest text-[11px] font-semibold px-2.5 py-1 shrink-0">
                  <Check className="w-3 h-3" />
                  {product.availability}
                </span>
              </div>
              <p className="text-[11px] text-muted mt-1.5">
                + Delivery charges extra (confirmed by pin code on WhatsApp)
              </p>
            </div>

            {/* Size Selector */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted mb-2">
                Select Packaging Size
              </p>
              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((size, idx) => {
                  const isSelected = idx === selectedSizeIndex;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={`rounded-xl border px-2.5 py-2 text-center transition-all cursor-pointer ${
                        isSelected
                          ? "border-forest bg-forest text-white shadow-xs ring-2 ring-forest/15"
                          : "border-border bg-cream/40 text-charcoal hover:border-forest"
                      }`}
                    >
                      <span className="block text-sm font-bold leading-tight">
                        {size.label}
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          isSelected ? "text-mustard-soft" : "text-muted"
                        }`}
                      >
                        {typeof size.price === "number"
                          ? `₹${size.price.toLocaleString("en-IN")}`
                          : "Enquire"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Policy Summary & Acknowledgement Checkbox before Order */}
            <div
              className={`rounded-xl border p-3 text-left transition-colors ${
                policyError && !policyAccepted
                  ? "border-red-400 bg-red-50/70"
                  : "border-border/80 bg-cream/60"
              }`}
            >
              <p className="text-[11px] text-muted leading-relaxed mb-2">
                <strong className="text-charcoal">Order Note:</strong> Delivery
                charges are extra. Food items are generally non-returnable after
                delivery; approved genuine damage/defect claims may be eligible
                for up to 50% product refund (subject to Indian consumer laws).
              </p>
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={policyAccepted}
                  onChange={(e) => {
                    setPolicyAccepted(e.target.checked);
                    if (e.target.checked) setPolicyError(false);
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-border text-forest focus:ring-forest accent-forest shrink-0 cursor-pointer"
                />
                <span className="text-xs text-charcoal leading-snug">
                  I agree to the{" "}
                  <Link
                    href="/shipping-information"
                    target="_blank"
                    className="font-semibold text-forest underline hover:text-leaf"
                  >
                    Shipping, Return &amp; Refund Policy
                  </Link>
                  .
                </span>
              </label>
              {policyError && !policyAccepted && (
                <p className="text-[11px] font-medium text-red-700 mt-1.5">
                  Please tick the policy acknowledgement box above to proceed.
                </p>
              )}
            </div>

            {/* Primary WhatsApp CTA */}
            {policyAccepted ? (
              <WhatsAppButton
                message={waMessage}
                label={`Order on WhatsApp (${selectedSize.label})`}
                location="product_detail"
                productName={product.name}
                size={selectedSize.label}
                variant="primary"
                fullWidth
                className="py-3 text-sm sm:text-base font-semibold"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPolicyError(true)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp/85 hover:bg-whatsapp text-white font-semibold text-sm sm:text-base py-3 px-5 min-h-[44px] shadow-sm transition-colors cursor-pointer"
              >
                <span>Order on WhatsApp ({selectedSize.label})</span>
              </button>
            )}

            {/* Compact Bulk (>2kg) Strip inside same card */}
            {product.bulkAvailable && (
              <div className="pt-3 border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-xs text-muted">
                  <span className="font-semibold text-forest">
                    Above 2kg / Bulk?
                  </span>{" "}
                  Larger packs available on request.
                </p>
                <WhatsAppButton
                  message={bulkWaMessage}
                  label="Contact Us on WhatsApp for Pricing"
                  location="product_detail_bulk"
                  productName={product.name}
                  size="Bulk (>2kg)"
                  variant="outline"
                  className="w-full sm:w-auto text-xs py-2 px-3.5 min-h-[38px]"
                />
              </div>
            )}
          </div>

          {/* Highlights (3-column side-by-side even on mobile) */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center sm:text-left">
            <div className="rounded-xl bg-white border border-border/80 p-2.5 sm:p-3 flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 shadow-2xs">
              <div className="w-7 h-7 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center shrink-0">
                <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-charcoal leading-tight">
                Small-batch made
              </span>
            </div>
            <div className="rounded-xl bg-white border border-border/80 p-2.5 sm:p-3 flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 shadow-2xs">
              <div className="w-7 h-7 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-charcoal leading-tight">
                Sealed fresh pack
              </span>
            </div>
            <div className="rounded-xl bg-white border border-border/80 p-2.5 sm:p-3 flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 shadow-2xs">
              <div className="w-7 h-7 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center shrink-0">
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-charcoal leading-tight">
                WhatsApp support
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact, Interactive Product Details Accordion + FAQs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-white border border-border overflow-hidden shadow-xs divide-y divide-border/80">
          {[
            {
              id: "overview",
              title: "Product Overview",
              icon: Sparkles,
              content: product.overview,
            },
            {
              id: "ingredients",
              title: "Ingredients",
              icon: Leaf,
              content: product.ingredientsNote,
            },
            {
              id: "preparation",
              title: "Preparation",
              icon: Utensils,
              content: product.preparationInfo,
            },
            {
              id: "packaging",
              title: "Packaging & Storage",
              icon: Package,
              content: `${product.packagingDetails} ${product.storageInstructions}`,
            },
            {
              id: "shipping",
              title: "Shelf Life & Shipping",
              icon: ShieldCheck,
              content:
                "Best-before and batch details are printed on every pack. Delivery charges are extra (calculated by pin code and weight) and confirmed directly on WhatsApp.",
            },
          ].map((item) => {
            const Icon = item.icon;
            const isOpen = openSection === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenSection(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 text-left hover:bg-cream/50 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="w-7 h-7 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-serif text-base sm:text-lg font-bold text-forest">
                      {item.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-forest" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-6 pb-4 pt-0.5 text-sm text-muted leading-relaxed animate-fade-in">
                    {item.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Compact FAQs */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-border p-4 sm:p-6 shadow-xs">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-7 h-7 rounded-full bg-leaf-soft text-forest flex items-center justify-center shrink-0">
              <HelpCircle className="w-3.5 h-3.5" />
            </span>
            <h2 className="font-serif text-base sm:text-lg font-bold text-forest">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="divide-y divide-border/80">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-3 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-3 text-left text-sm font-semibold text-charcoal hover:text-forest cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed animate-fade-in">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

