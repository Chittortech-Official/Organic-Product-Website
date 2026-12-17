import { siteConfig } from "@/config/site";
import { Product } from "@/data/products";
import { BlogPost } from "@/data/blog";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    sameAs: (
      [
        siteConfig.social.instagram,
        siteConfig.social.facebook,
        siteConfig.social.youtube,
      ] as string[]
    ).filter((u) => Boolean(u) && u !== "#"),
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.siteUrl}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http")
        ? item.url
        : `${siteConfig.siteUrl}${item.url}`,
    })),
  };
}

export function getProductSchema(product: Product) {
  const prices = product.sizes
    .map((s) => s.price)
    .filter((p): p is number => typeof p === "number");
  const inStock = product.availability === "In Stock";

  const baseSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.overview,
    image: product.images.map((img) => `${siteConfig.siteUrl}${img.src}`),
    brand: {
      "@type": "Brand",
      name: siteConfig.brandName,
    },
    category: product.primaryCategoryName,
  };

  if (prices.length === 0) {
    return baseSchema;
  }

  return {
    ...baseSchema,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: prices.length,
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/LimitedAvailability",
      url: `${siteConfig.siteUrl}/product/${product.slug}`,
    },
  };
}

export function getArticleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `${siteConfig.siteUrl}${post.coverImage}`,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/blog/${post.slug}`,
  };
}

