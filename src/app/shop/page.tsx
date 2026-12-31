import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { ProductCatalog } from "@/components/ProductCatalog";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema, getCollectionPageSchema } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string; category?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasQuery = Boolean(params.q || params.filter || params.category);
  const title = `Shop All Homemade Pickles & Foods | ${siteConfig.brandName}`;
  const description =
    "Browse homemade Rajasthani pickles, amla murabba, and farm-grown moringa powder at Rajasthan Organics. Filter by category and order directly on WhatsApp.";

  return {
    title,
    description,
    alternates: {
      canonical: "/shop",
    },
    robots: hasQuery
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      url: `${siteConfig.siteUrl}/shop`,
      title,
      description,
    },
  };
}

async function ShopContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string; category?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";
  const filter = params.filter || "all";
  const category = params.category || "all-products";

  return (
    <>
      {/* Header */}
      <div className="max-w-2xl mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-leaf mb-1">
          {siteConfig.brandName} Collection
        </p>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest mb-1.5">
          {query
            ? `Results for "${query}"`
            : filter === "bestsellers"
            ? "Bestselling Products"
            : filter === "offers"
            ? "Featured Picks"
            : "Shop All Products"}
        </h1>
        <p className="text-sm sm:text-base text-muted">
          Homemade Rajasthani pickles, amla murabba &amp; farm-grown moringa
          powder.
        </p>
      </div>

      {/* Category Quick Pills (single-row horizontal swipe on mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 mb-5">
        <Link
          href="/shop"
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
            category === "all-products" && filter === "all"
              ? "bg-forest text-white border-forest"
              : "bg-white text-charcoal border-border hover:border-forest"
          }`}
        >
          All Products
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium bg-white text-charcoal border border-border hover:border-forest hover:text-forest transition-colors"
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <ProductCatalog
        initialProducts={products}
        initialCategory={category}
        initialQuery={query}
        initialFilter={filter}
      />
    </>
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string; category?: string }>;
}) {
  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-10 sm:py-14">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Shop All", url: "/shop" },
        ])}
      />
      <JsonLd
        data={getCollectionPageSchema({
          name: `Shop All Products — ${siteConfig.brandName}`,
          description:
            "Homemade Rajasthani pickles, amla murabba, and farm-grown moringa powder.",
          url: "/shop",
          products,
        })}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted mb-5">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-forest">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-charcoal font-medium">Shop All</li>
        </ol>
      </nav>

      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-muted">
            Loading products...
          </div>
        }
      >
        <ShopContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
