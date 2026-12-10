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
import { buildProductWhatsAppMessage } from "@/lib/whatsapp";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { WhatsAppButton } from "./WhatsAppButton";

export function ProductDetailView({ product }: { product: Product }) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [openSection, setOpenSection] = useState<string | null>("overview");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedSize = product.sizes[selectedSizeIndex] || product.sizes[0];
  const activeImage = product.images[selectedImageIndex] || product.images[0];

  const waMessage = buildProductWhatsAppMessage({
    productName: product.name,
    selectedSize: selectedSize.label,
    selectedPrice: selectedSize.price,
  });

  return (
    <div className="space-y-14">
      {/* Top 2-Column Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-white border border-border shadow-xs">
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
            {(product.isBestseller || product.offerLabel) && (
              <span className="absolute top-4 left-4 rounded-full bg-forest text-white text-xs font-medium px-3 py-1.5 shadow-xs">
                {product.offerLabel || "Bestseller"}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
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

        {/* Right: Product Info & WhatsApp Ordering */}
        <div className="lg:col-span-6">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-leaf">
            <Link
              href={`/category/${product.categorySlugs[0]}`}
              className="hover:underline"
            >
              {product.primaryCategoryName}
            </Link>
            <span>·</span>
            <span>{product.productType}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-3">
            {product.name}
          </h1>

          <p className="text-base text-muted leading-relaxed mb-5">
            {product.shortDescription}
          </p>

          {/* Price & Availability */}
          <div className="flex items-baseline gap-4 pb-5 mb-6 border-b border-border">
            <span className="text-3xl font-bold text-forest">
              ₹{selectedSize.price}
            </span>
            <span className="text-sm text-muted">
              for {selectedSize.label}
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-leaf-soft text-forest text-xs font-semibold px-3 py-1">
              <Check className="w-3.5 h-3.5" />
              {product.availability}
            </span>
          </div>

          {/* Size Selector */}
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
              Select Weight / Size
            </p>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size, idx) => {
                const isSelected = idx === selectedSizeIndex;
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`rounded-xl border px-4 py-2.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-forest bg-forest text-white shadow-xs"
                        : "border-border bg-white text-charcoal hover:border-forest"
                    }`}
                  >
                    <span className="block text-sm font-semibold">
                      {size.label}
                    </span>
                    <span
                      className={`block text-xs ${
                        isSelected ? "text-cream/85" : "text-muted"
                      }`}
                    >
                      ₹{size.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary WhatsApp CTA */}
          <div className="rounded-2xl bg-white border border-border p-5 mb-6 shadow-xs">
            <WhatsAppButton
              message={waMessage}
              label={`Order on WhatsApp (${selectedSize.label})`}
              location="product_detail"
              productName={product.name}
              size={selectedSize.label}
              variant="primary"
              fullWidth
              className="py-3.5 text-base"
            />
            <p className="text-xs text-muted text-center mt-3">
              Clicking above opens WhatsApp with a pre-filled enquiry for{" "}
              <span className="font-medium text-charcoal">
                {product.name} ({selectedSize.label})
              </span>
              .
            </p>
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

