import { siteConfig } from "@/config/site";
import { Product } from "@/data/products";
import { BlogPost } from "@/data/blog";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/logo.jpg`,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chittorgarh",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
    sameAs: (
      [
        siteConfig.social.instagram,
        siteConfig.social.facebook,
        siteConfig.social.youtube,
      ] as string[]
    ).filter((u) => Boolean(u) && u !== "#"),
    parentOrganization: {
      "@type": "Organization",
      name: "ChittorTech",
    },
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
  const pricedSizes = product.sizes.filter(
    (s): s is { label: string; price: number; inStock: boolean } =>
      typeof s.price === "number"
  );
  const inStock = product.availability === "In Stock";
  const productUrl = `${siteConfig.siteUrl}/product/${product.slug}`;
  const images = product.images.map((img) => `${siteConfig.siteUrl}${img.src}`);

  const baseSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.overview,
    image: images,
    brand: {
      "@type": "Brand",
      name: siteConfig.brandName,
    },
    category: product.primaryCategoryName,
    url: productUrl,
  };

  if (pricedSizes.length === 0) {
    return baseSchema;
  }

  const prices = pricedSizes.map((s) => s.price);

  return {
    ...baseSchema,
    offers:
      pricedSizes.length === 1
        ? {
            "@type": "Offer",
            priceCurrency: "INR",
            price: pricedSizes[0].price,
            availability: inStock
              ? "https://schema.org/InStock"
              : "https://schema.org/LimitedAvailability",
            url: productUrl,
          }
        : {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            offerCount: pricedSizes.length,
            availability: inStock
              ? "https://schema.org/InStock"
              : "https://schema.org/LimitedAvailability",
            url: productUrl,
            offers: pricedSizes.map((s) => ({
              "@type": "Offer",
              name: `${product.name} - ${s.label}`,
              priceCurrency: "INR",
              price: s.price,
              availability: s.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
              url: productUrl,
            })),
          },
  };
}

export function getCollectionPageSchema(params: {
  name: string;
  description: string;
  url: string;
  products: Product[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: params.name,
    description: params.description,
    url: `${siteConfig.siteUrl}${params.url}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: params.products.length,
      itemListElement: params.products.map((product, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${siteConfig.siteUrl}/product/${product.slug}`,
        name: product.name,
      })),
    },
  };
}

export function getFAQPageSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getArticleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `${siteConfig.siteUrl}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/icon.svg`,
      },
    },
    mainEntityOfPage: `${siteConfig.siteUrl}/blog/${post.slug}`,
  };
}
