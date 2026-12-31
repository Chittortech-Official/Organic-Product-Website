import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const canonicalUrl = `${siteConfig.siteUrl}/blog/${post.slug}`;
  const ogImage = `${siteConfig.siteUrl}${post.coverImage}`;

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.seoTitle,
      description: post.metaDescription,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.metaDescription,
      images: [ogImage],
    },
  };
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedProducts = products.filter((p) =>
    post.relatedProductSlugs.includes(p.slug)
  );

  return (
    <>
      <JsonLd data={getArticleSchema(post)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Journal", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ])}
      />

      <nav aria-label="Breadcrumb" className="text-xs text-muted mb-5 sm:mb-6">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-forest">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/blog" className="hover:text-forest">
              Journal
            </Link>
          </li>
          <li>/</li>
          <li className="text-charcoal font-medium">{post.title}</li>
        </ol>
      </nav>

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted mb-3">
          <span className="font-semibold uppercase tracking-wider text-leaf">
            {post.category}
          </span>
          <span>·</span>
          <span>{post.readTime}</span>
          <span>·</span>
          <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          <span>·</span>
          <span>By {post.author}</span>
        </div>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest leading-tight mb-4">
          {post.title}
        </h1>
        <p className="text-sm sm:text-lg text-muted leading-relaxed">
          {post.excerpt}
        </p>
      </header>

      <div className="relative aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-border mb-8 sm:mb-10">
        <Image
          src={post.coverImage}
          alt={post.coverAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      <div className="space-y-8 text-sm sm:text-base text-charcoal leading-relaxed">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest mb-3">
              {section.heading}
            </h2>
            <div className="space-y-4 text-muted">
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-border">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest mb-5 sm:mb-6">
            Featured Products Mentioned
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                location="blog_related"
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 py-8 sm:py-16">
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-muted">
            Loading article...
          </div>
        }
      >
        <BlogArticleContent params={params} />
      </Suspense>
    </article>
  );
}
