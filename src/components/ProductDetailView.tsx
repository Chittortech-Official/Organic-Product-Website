"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Package, ShieldCheck, MessageCircle } from "lucide-react";
import { Product } from "@/data/products";
import { buildProductWhatsAppMessage } from "@/lib/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

export function ProductDetailView({ product }: { product: Product }) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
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
              alt={activeImage.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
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

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-charcoal">
            <div className="rounded-xl bg-white border border-border/80 p-3 flex items-center gap-2.5">
              <Package className="w-4 h-4 text-leaf shrink-0" />
              <span>Small-batch preparation</span>
            </div>
            <div className="rounded-xl bg-white border border-border/80 p-3 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-leaf shrink-0" />
              <span>Sealed food-grade pack</span>
            </div>
            <div className="rounded-xl bg-white border border-border/80 p-3 flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-leaf shrink-0" />
              <span>Direct WhatsApp support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description Sections (6 structured sections) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl bg-white border border-border p-6">
            <h2 className="font-serif text-xl font-bold text-forest mb-2.5">
              1. Product Overview
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {product.overview}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-border p-6">
            <h2 className="font-serif text-xl font-bold text-forest mb-2.5">
              2. Ingredients
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {product.ingredientsNote}
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-border p-6">
            <h2 className="font-serif text-xl font-bold text-forest mb-2.5">
              3. Preparation Information
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {product.preparationInfo}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-border p-6">
              <h2 className="font-serif text-lg font-bold text-forest mb-2">
                4. Packaging Details
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                {product.packagingDetails}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-border p-6">
              <h2 className="font-serif text-lg font-bold text-forest mb-2">
                5. Storage Instructions
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                {product.storageInstructions}
              </p>
            </div>
          </div>
        </div>

        {/* 6. Frequently Asked Questions */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-white border border-border p-6">
            <h2 className="font-serif text-xl font-bold text-forest mb-4">
              6. Frequently Asked Questions
            </h2>
            <div className="divide-y divide-border">
              {product.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 text-left text-sm font-semibold text-charcoal hover:text-forest cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-sm text-muted leading-relaxed">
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

      {/* Sticky Mobile Bottom WhatsApp Order Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted truncate">
              {product.name} ({selectedSize.label})
            </p>
            <p className="text-lg font-bold text-forest leading-tight">
              ₹{selectedSize.price}
            </p>
          </div>
          <WhatsAppButton
            message={waMessage}
            label="Order on WhatsApp"
            location="product_sticky_mobile_bar"
            productName={product.name}
            size={selectedSize.label}
            variant="primary"
            className="shrink-0 py-2.5 px-5 text-sm"
          />
        </div>
      </div>
    </div>
  );
}

