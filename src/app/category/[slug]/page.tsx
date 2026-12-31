import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { ProductCatalog } from "@/components/ProductCatalog";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema, getCollectionPageSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  const canonicalUrl = `${siteConfig.siteUrl}/category/${category.slug}`;
  const ogImage = `${siteConfig.siteUrl}${category.image}`;

  return {
    title: category.seoTitle,
    description: category.metaDescription,
    alternates: {
      canonical: `/category/${category.slug}`,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: category.seoTitle,
      description: category.metaDescription,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: category.seoTitle,
      description: category.metaDescription,
      images: [ogImage],
    },
  };
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.slug);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Shop All", url: "/shop" },
          { name: category.name, url: `/category/${category.slug}` },
        ])}
      />
      <JsonLd
        data={getCollectionPageSchema({
          name: category.name,
          description: category.metaDescription,
          url: `/category/${category.slug}`,
          products: categoryProducts,
        })}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted mb-4 sm:mb-5">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-forest">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/shop" className="hover:text-forest">
              Shop All
            </Link>
          </li>
          <li>/</li>
          <li className="text-charcoal font-medium">{category.name}</li>
        </ol>
      </nav>

      {/* Category Header */}
      <div className="max-w-3xl mb-6 sm:mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          Category Collection
        </p>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest mb-2.5 sm:mb-3">
          {category.h1}
        </h1>
        <p className="text-sm sm:text-base text-muted leading-relaxed">
          {category.introContent}
        </p>
      </div>

      {/* Category Sibling Links (horizontal scroll on mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 sm:mb-8 no-scrollbar">
        <Link
          href="/shop"
          className="shrink-0 rounded-full px-4 py-1.5 text-xs font-medium bg-white text-charcoal border border-border hover:border-forest transition-colors"
        >
          All Products
        </Link>
        {categories.slice(0, 8).map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium border transition-colors ${
              cat.slug === category.slug
                ? "bg-forest text-white border-forest"
                : "bg-white text-charcoal border-border hover:border-forest"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <ProductCatalog
        initialProducts={categoryProducts}
        initialCategory={category.slug}
        hideCategoryFilter
      />
    </>
  );
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-14">
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-muted">
            Loading category...
          </div>
        }
      >
        <CategoryContent params={params} />
      </Suspense>
    </div>
  );
}
