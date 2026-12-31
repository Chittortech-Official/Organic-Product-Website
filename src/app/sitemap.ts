import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const siteUpdatedAt = new Date("2026-12-31T00:00:00Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: siteUpdatedAt, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/shop`, lastModified: siteUpdatedAt, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/our-farm`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/quality-and-preparation`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/bulk-orders`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/wholesale`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/distributor-partnership`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/homemade-pickles-chittorgarh`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/faqs`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/about`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/contact`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: siteUpdatedAt, changeFrequency: "weekly", priority: 0.75 },
    { url: `${baseUrl}/shipping-information`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/terms-and-conditions`, lastModified: siteUpdatedAt, changeFrequency: "monthly", priority: 0.3 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: siteUpdatedAt,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((prod) => ({
    url: `${baseUrl}/product/${prod.slug}`,
    lastModified: siteUpdatedAt,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes];
}
