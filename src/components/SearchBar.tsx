"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { products, getLowestPrice } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedProduct } from "@/i18n/catalog-hi";

const QUICK_SUGGESTIONS_EN = [
  "Amla Pickle",
  "Mango Pickle",
  "Turmeric Pickle",
  "Moringa Powder",
  "Amla Murabba",
  "Lemon Pickle",
];

const QUICK_SUGGESTIONS_HI = [
  "आँवला अचार",
  "आम का अचार",
  "कच्ची हल्दी",
  "सहजन पाउडर",
  "आँवला मुरब्बा",
  "नींबू का अचार",
];

export function SearchBar({
  onNavigate,
  className = "",
}: {
  onNavigate?: () => void;
  className?: string;
}) {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter((p) => {
        const hi = getLocalizedProduct(p, "hi");
        return (
          p.name.toLowerCase().includes(trimmed) ||
          p.hindiName.toLowerCase().includes(trimmed) ||
          hi.name.toLowerCase().includes(trimmed) ||
          p.shortDescription.toLowerCase().includes(trimmed) ||
          hi.shortDescription.toLowerCase().includes(trimmed) ||
          p.primaryCategoryName.toLowerCase().includes(trimmed) ||
          p.productType.toLowerCase().includes(trimmed)
        );
      })
    : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    onNavigate?.();
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/shop");
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} role="search" className="relative flex items-center">
        <Search className="w-4 h-4 text-muted absolute left-3.5 pointer-events-none" />
        <input
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder={t(
            "Search pickles, amla, spices...",
            "अचार, आँवला, सहजन खोजें..."
          )}
          aria-label={t("Search products", "उत्पाद खोजें")}
          className="w-full rounded-full border border-border bg-white pl-10 pr-9 py-2 text-sm text-charcoal placeholder:text-muted/80 focus:outline-none focus:border-forest transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 text-muted hover:text-charcoal"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {open && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl bg-white border border-border shadow-xl overflow-hidden">
          {!trimmed ? (
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
                {t("Popular Searches", "लोकप्रिय खोजें")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(locale === "hi"
                  ? QUICK_SUGGESTIONS_HI
                  : QUICK_SUGGESTIONS_EN
                ).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setQuery(item);
                      setOpen(true);
                    }}
                    className="rounded-full bg-cream hover:bg-leaf-soft text-charcoal hover:text-forest text-xs px-3 py-1.5 transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : matches.length > 0 ? (
            <div className="max-h-80 overflow-y-auto divide-y divide-border/60">
              {matches.slice(0, 6).map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={() => {
                    setOpen(false);
                    onNavigate?.();
                  }}
                  className="flex items-center gap-3 p-3 hover:bg-cream/80 transition-colors"
                >
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-cream shrink-0">
                    <Image
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-charcoal truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted truncate">
                      {product.primaryCategoryName} ·{" "}
                      {getLowestPrice(product) !== null
                        ? `From ₹${getLowestPrice(product)}`
                        : "Price on WhatsApp"}
                    </p>
                  </div>
                </Link>
              ))}
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full py-2.5 text-center text-xs font-semibold text-forest hover:bg-leaf-soft/60 transition-colors cursor-pointer"
              >
                View all results for &ldquo;{query.trim()}&rdquo;
              </button>
            </div>
          ) : (
            <div className="p-5 text-center">
              <p className="text-sm font-medium text-charcoal mb-1">
                No products found. Please try another search.
              </p>
              <p className="text-xs text-muted">
                Try searching for Amla Pickle, Mango Pickle, or Turmeric Powder.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

