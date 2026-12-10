import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/data/blog";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Food Journal & Traditional Kitchen Guides | ${siteConfig.brandName}`,
  description:
    "Read guides on traditional Indian pickles, amla food products, storing homemade pickles properly, and choosing Indian spices.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Journal", url: "/blog" },
        ])}
      />

      <div className="max-w-2xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          Kitchen Stories &amp; Guides
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-3">
          {siteConfig.brandName} Food Journal
        </h1>
        <p className="text-base text-muted leading-relaxed">
          Practical guides on traditional Indian pickles, everyday spices, and
          keeping homemade pantry staples fresh.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="group rounded-2xl bg-white border border-border overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="relative aspect-[16/9] w-full bg-cream overflow-hidden block"
            >
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-103 transition-transform duration-500"
              />
            </Link>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-3 text-xs text-muted mb-2">
                <span className="font-semibold text-leaf">{post.category}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <Link href={`/blog/${post.slug}`}>
                <h2 className="font-serif text-xl font-bold text-charcoal group-hover:text-forest mb-2 transition-colors">
                  {post.title}
                </h2>
              </Link>
              <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf"
              >
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

