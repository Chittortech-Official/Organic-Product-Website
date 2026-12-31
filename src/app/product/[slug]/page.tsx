import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { siteConfig } from "@/config/site";
import { ProductDetailView } from "@/components/ProductDetailView";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema, getFAQPageSchema, getProductSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const canonicalUrl = `${siteConfig.siteUrl}/product/${product.slug}`;
  const ogImage = `${siteConfig.siteUrl}${product.images[0].src}`;

  return {
    title: product.seo.title,
    description: product.seo.metaDescription,
    keywords: [product.seo.primaryKeyword, ...product.seo.secondaryKeywords],
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: product.seo.title,
      description: product.seo.metaDescription,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: product.seo.title,
      description: product.seo.metaDescription,
      images: [ogImage],
    },
  };
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);

  return (
    <>
      <JsonLd data={getProductSchema(product)} />
      {product.faqs.length > 0 && (
        <JsonLd data={getFAQPageSchema(product.faqs)} />
      )}
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Shop All", url: "/shop" },
          {
            name: product.primaryCategoryName,
            url: `/category/${product.primaryCategorySlug}`,
          },
          { name: product.name, url: `/product/${product.slug}` },
        ])}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted mb-5 sm:mb-6">
        <ol className="flex flex-wrap items-center gap-2">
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
          <li>
            <Link
              href={`/category/${product.primaryCategorySlug}`}
              className="hover:text-forest"
            >
              {product.primaryCategoryName}
            </Link>
          </li>
          <li>/</li>
          <li className="text-charcoal font-medium">{product.name}</li>
        </ol>
      </nav>

      <ProductDetailView product={product} />

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-border">
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1">
                You May Also Like
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
                Related Products
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold text-forest hover:text-leaf"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {related.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                location="related_products"
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-14 pb-24 lg:pb-14">
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-muted">
            Loading product details...
          </div>
        }
      >
        <ProductContent params={params} />
      </Suspense>
    </div>
  );
}
