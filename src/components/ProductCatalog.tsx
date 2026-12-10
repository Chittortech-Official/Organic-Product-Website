"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Product, getLowestPrice } from "@/data/products";
import { categories } from "@/data/categories";
import { ProductCard } from "./ProductCard";

interface ProductCatalogProps {
  initialProducts: Product[];
  initialCategory?: string;
  initialQuery?: string;
  initialFilter?: string;
  hideCategoryFilter?: boolean;
}

type SortOption = "featured" | "new" | "price-asc" | "price-desc";
type PriceRangeOption = "all" | "under-200" | "200-350" | "above-350";

export function ProductCatalog({
  initialProducts,
  initialCategory = "all-products",
  initialQuery = "",
  initialFilter = "all",
  hideCategoryFilter = false,
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<PriceRangeOption>("all");
  const [availability, setAvailability] = useState<string>("all");
  const [productType, setProductType] = useState<string>("all");
  const [quickFilter, setQuickFilter] = useState<string>(initialFilter);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    // Search query
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.primaryCategoryName.toLowerCase().includes(q) ||
          p.productType.toLowerCase().includes(q)
      );
    }

    // Category
    if (!hideCategoryFilter && selectedCategory !== "all-products") {
      list = list.filter((p) => p.categorySlugs.includes(selectedCategory));
    }

    // Quick filter (bestsellers / offers)
    if (quickFilter === "bestsellers") {
      list = list.filter((p) => p.isBestseller);
    } else if (quickFilter === "offers") {
      list = list.filter((p) => p.isSpecialOffer);
    }

    // Product type
    if (productType !== "all") {
      list = list.filter((p) => p.productType === productType);
    }

    // Availability
    if (availability !== "all") {
      list = list.filter((p) => p.availability === availability);
    }

    // Price range (based on starting price)
    if (priceRange === "under-200") {
      list = list.filter((p) => getLowestPrice(p) < 200);
    } else if (priceRange === "200-350") {
      list = list.filter((p) => {
        const min = getLowestPrice(p);
        return min >= 200 && min <= 350;
      });
    } else if (priceRange === "above-350") {
      list = list.filter((p) => getLowestPrice(p) > 350);
    }

    // Sorting
    if (sortBy === "featured") {
      list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    } else if (sortBy === "new") {
      list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    } else if (sortBy === "price-asc") {
      list.sort((a, b) => getLowestPrice(a) - getLowestPrice(b));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => getLowestPrice(b) - getLowestPrice(a));
    }

    return list;
  }, [
    initialProducts,
    searchQuery,
    hideCategoryFilter,
    selectedCategory,
    quickFilter,
    productType,
    availability,
    priceRange,
    sortBy,
  ]);

  function resetAllFilters() {
    setSelectedCategory(initialCategory);
    setPriceRange("all");
    setAvailability("all");
    setProductType("all");
    setQuickFilter("all");
    setSortBy("featured");
    setSearchQuery("");
  }

  const hasActiveFilters =
    (!hideCategoryFilter && selectedCategory !== "all-products") ||
    priceRange !== "all" ||
    availability !== "all" ||
    productType !== "all" ||
    quickFilter !== "all" ||
    searchQuery.trim() !== "";

  return (
    <div>
      {/* Top Toolbar: Filter Toggle, Search Input, Result Count, Sort */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-border">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-charcoal hover:border-forest transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-forest" />
            <span>{mobileFiltersOpen ? "Hide Filters" : "Filter Products"}</span>
          </button>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name..."
            aria-label="Filter products by name"
            className="rounded-full border border-border bg-white px-4 py-2 text-sm text-charcoal placeholder:text-muted focus:outline-none focus:border-forest w-52 sm:w-64"
          />

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-leaf hover:text-forest cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-4">
          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-semibold text-charcoal">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-medium text-muted">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-border bg-white px-3.5 py-2 text-sm text-charcoal focus:outline-none focus:border-forest cursor-pointer"
            >
              <option value="featured">Featured Products</option>
              <option value="new">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Expandable Filter Panel */}
      {mobileFiltersOpen && (
        <div className="rounded-2xl bg-white border border-border p-5 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 shadow-xs">
          {!hideCategoryFilter && (
            <div>
              <label
                htmlFor="filter-category"
                className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
              >
                Category
              </label>
              <select
                id="filter-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-border bg-cream/50 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-forest"
              >
                <option value="all-products">All Products</option>
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="filter-price"
              className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
            >
              Price Range (Starting)
            </label>
            <select
              id="filter-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRangeOption)}
              className="w-full rounded-xl border border-border bg-cream/50 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-forest"
            >
              <option value="all">All Prices</option>
              <option value="under-200">Under ₹200</option>
              <option value="200-350">₹200 – ₹350</option>
              <option value="above-350">Above ₹350</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-type"
              className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
            >
              Product Type
            </label>
            <select
              id="filter-type"
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              className="w-full rounded-xl border border-border bg-cream/50 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-forest"
            >
              <option value="all">All Types</option>
              <option value="Pickle">Pickles</option>
              <option value="Spice">Spices</option>
              <option value="Masala">Masalas</option>
              <option value="Natural Powder">Natural Powders</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-availability"
              className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
            >
              Availability
            </label>
            <select
              id="filter-availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full rounded-xl border border-border bg-cream/50 px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-forest"
            >
              <option value="all">All</option>
              <option value="In Stock">In Stock</option>
              <option value="Made to Order">Made to Order</option>
              <option value="Seasonal">Seasonal</option>
            </select>
          </div>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              location="catalog_grid"
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-border p-10 text-center max-w-lg mx-auto my-8">
          <p className="font-serif text-xl font-semibold text-forest mb-2">
            No products found. Please try another search.
          </p>
          <p className="text-sm text-muted mb-5">
            Try clearing your active filters or searching for Amla Pickle, Mango
            Pickle, or Turmeric Powder.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="rounded-full bg-forest hover:bg-forest-deep text-white text-sm font-medium px-6 py-2.5 transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}

