import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: `Homemade Pickles, Spices & Traditional Food Products | ${siteConfig.brandName}`,
  description:
    "Explore homemade Indian pickles, amla products, traditional spices and carefully prepared food products at Aangan Naturals. Discover traditional flavours and contact us to order.",
  alternates: {
    canonical: "/",
  },
};

const WHY_CHOOSE_ITEMS = [
  {
    icon: Sparkles,
    title: "Carefully Selected Ingredients",
    description:
      "Each batch begins with thoughtfully sourced seasonal produce and whole Indian spices.",
  },
  {
    icon: Utensils,
    title: "Traditional Preparation",
    description:
      "Prepared in small batches inspired by classic home-style Indian recipes.",
  },
  {
    icon: ShieldCheck,
    title: "Focus on Quality",
    description:
      "Attention to cleanliness, balanced flavour, and consistent preparation in every jar.",
  },
  {
    icon: PackageCheck,
    title: "Attractive Packaging",
    description:
      "Sealed food-grade jars and packs designed to keep pantry essentials fresh.",
  },
  {
    icon: MessageCircle,
    title: "Convenient WhatsApp Ordering",
    description:
      "No complex checkouts—enquire about sizes, prices, and availability directly on WhatsApp.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Responsive, personal assistance for product questions and order coordination.",
  },
];

const SPECIAL_COLLECTIONS = [
  {
    title: "Pickle Collection",
    description:
      "Amla, raw mango, lemon, turmeric, green chilli, and mixed vegetable homemade pickles.",
    href: "/category/homemade-pickles",
    image: "/images/products/traditional-mango-pickle.jpg",
    alt: "Pickle Collection by Aangan Naturals",
  },
  {
    title: "Traditional Spice Collection",
    description:
      "Everyday golden turmeric powder, crimson red chilli powder, and aromatic spice blends.",
    href: "/category/spices-and-masalas",
    image: "/images/products/homemade-turmeric-powder.jpg",
    alt: "Traditional Spice Collection",
  },
  {
    title: "Amla Collection",
    description:
      "Traditional Indian gooseberry preparations led by our Homemade Amla Pickle.",
    href: "/category/amla-products",
    image: "/images/products/homemade-amla-pickle.jpg",
    alt: "Amla Collection",
  },
  {
    title: "Special Combo Collection",
    description:
      "Curated assortments of pickles and spices—enquire on WhatsApp for custom packs.",
    href: "/category/special-collections",
    image: "/images/products/traditional-spice-mix.jpg",
    alt: "Special Combo Collection",
  },
];

export default function HomePage() {
  const homepageCategories = categories.filter((c) => c.showOnHomepage);
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div>
      {/* Section 1: Unified Responsive Hero Banner (single Image to avoid Next.js Image warnings) */}
      <section className="relative overflow-hidden bg-forest-deep text-white">
        <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-auto md:absolute md:inset-0">
          <Image
            src="/images/editorial/hero-banner.jpg"
            alt="Glass jars of traditional Indian homemade pickles, fresh amla, raw mangoes, and spices on a wooden table"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center md:opacity-50 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/20 to-transparent md:bg-gradient-to-r md:from-forest-deep/95 md:via-forest-deep/80 md:to-forest-deep/35" />
          <span className="md:hidden absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-forest-deep/85 backdrop-blur-sm border border-white/20 px-3 py-1 text-[10px] font-medium tracking-wider uppercase text-mustard-soft animate-fade-in">
            <CheckCircle2 className="w-3 h-3 text-mustard" />
            {siteConfig.tagline}
          </span>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-7 md:py-22 lg:py-28">
          <div className="max-w-2xl animate-fade-up">
            <span className="hidden md:inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-xs font-medium tracking-wider uppercase text-mustard-soft mb-5">
              <CheckCircle2 className="w-3.5 h-3.5 text-mustard" />
              {siteConfig.tagline}
            </span>

            <h1 className="font-serif text-[26px] sm:text-4xl lg:text-[52px] font-bold leading-tight tracking-tight text-white mb-2.5 md:mb-5">
              Discover Homemade Pickles, Traditional Spices &amp; Natural Food
              Products
            </h1>

            <p className="text-sm sm:text-lg text-cream/85 leading-relaxed mb-5 md:mb-8 max-w-xl">
              Discover carefully prepared homemade pickles, traditional spices
              and natural food products made with attention to ingredients,
              taste and quality.
            </p>

            <div className="grid grid-cols-2 gap-2.5 md:flex md:flex-wrap md:items-center md:gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-mustard hover:bg-mustard/90 active:scale-[0.98] text-forest-deep font-semibold text-xs sm:text-base px-3 sm:px-6 py-3 shadow-sm transition-all text-center"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </Link>
              <WhatsAppButton
                label="Contact on WhatsApp"
                location="homepage_hero"
                variant="primary"
                className="py-3 px-3 sm:px-6 text-xs sm:text-base active:scale-[0.98]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Quick Category Story Strip */}
      <section className="md:hidden bg-white border-b border-border/80 py-3.5">
        <div className="flex items-start gap-4 overflow-x-auto px-4 no-scrollbar">
          {homepageCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="flex flex-col items-center gap-1.5 shrink-0 w-18 text-center active:scale-95 transition-transform"
            >
              <div className="relative w-15 h-15 rounded-full overflow-hidden border-2 border-leaf/35 bg-cream shadow-xs">
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  sizes="60px"
                  className="object-cover"
                />
              </div>
              <span className="text-[11px] font-medium text-charcoal leading-tight line-clamp-2">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 2: Shop by Category */}
      <Reveal>
        <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-10 sm:py-18">
          <div className="flex items-end justify-between gap-4 mb-5 sm:mb-9">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-leaf mb-1">
                Browse Our Pantry
              </p>
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-forest">
                Shop by Category
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-forest hover:text-leaf transition-colors shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {homepageCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group rounded-xl sm:rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-square w-full bg-cream overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-2.5 sm:p-4 flex-1 flex flex-col">
                  <h3 className="font-serif text-sm sm:text-lg font-semibold text-charcoal group-hover:text-forest transition-colors leading-snug">
                    {category.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-muted mt-1 line-clamp-2">
                    {category.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Section 3: Bestselling Products */}
      <Reveal>
        <section className="bg-cream-dark/55 border-y border-border/70 py-10 sm:py-18">
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-5 sm:mb-9">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-leaf mb-1">
                  Household Favourites
                </p>
                <h2 className="font-serif text-xl sm:text-3xl font-bold text-forest">
                  Bestselling Products
                </h2>
              </div>
              <Link
                href="/shop?filter=bestsellers"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-forest hover:text-leaf transition-colors shrink-0"
              >
                <span>See All</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {bestsellers.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  location="homepage_bestsellers"
                />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Section 4: Our Homemade Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-md border border-border">
            <Image
              src="/images/editorial/homemade-collection.jpg"
              alt="Traditional Indian homemade pickles, amla, raw mango, and spices arranged on stone"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
              Our Homemade Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight mb-4">
              Traditional Taste, Made with Care.
            </h2>
            <p className="text-base text-muted leading-relaxed mb-6">
              Explore our collection of traditional homemade products, carefully
              presented for customers who appreciate familiar Indian flavours and
              quality food products. From tangy amla and raw mango pickles to
              everyday aromatic spices, every item is crafted for your family
              table.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-deep text-white text-sm font-medium px-6 py-3 transition-colors"
              >
                <span>Browse Full Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/category/homemade-pickles"
                className="inline-flex items-center gap-2 rounded-full border border-forest/30 text-forest hover:bg-forest hover:text-white text-sm font-medium px-6 py-3 transition-colors"
              >
                <span>Explore Pickles</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Us */}
      <section className="bg-white border-y border-border/70 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-11">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
              Our Promise
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
              Why Choose {siteConfig.brandName}?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-cream/60 border border-border/80 p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-leaf-soft text-forest flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Featured Products */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-10 sm:py-18">
        <div className="flex items-end justify-between gap-4 mb-5 sm:mb-9">
          <div>
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-leaf mb-1">
              Curated Selection
            </p>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-forest">
              Featured Products
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-forest hover:text-leaf transition-colors shrink-0"
          >
            <span>Shop All</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              location="homepage_featured"
            />
          ))}
        </div>
      </section>

      {/* Section 7: Special Collections */}
      <section className="bg-cream-dark/55 border-y border-border/70 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
              Thoughtfully Grouped
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
              Special Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SPECIAL_COLLECTIONS.map((col) => (
              <Link
                key={col.title}
                href={col.href}
                className="group rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-cream overflow-hidden">
                  <Image
                    src={col.image}
                    alt={col.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-lg font-semibold text-forest mb-1.5">
                    {col.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-3 flex-1">
                    {col.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-leaf group-hover:text-forest">
                    Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Customer Reviews (renders ONLY when verified reviews are provided in siteConfig) */}
      {siteConfig.verifiedReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.verifiedReviews.map((review) => (
              <blockquote
                key={review.id}
                className="rounded-2xl bg-white border border-border p-6 shadow-xs"
              >
                <p className="text-sm text-charcoal leading-relaxed mb-4">
                  &ldquo;{review.text}&rdquo;
                </p>
                <footer className="text-xs font-semibold text-forest">
                  — {review.author}
                  {review.location ? `, ${review.location}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* Section 9: About Our Brand */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="rounded-3xl bg-white border border-border p-8 sm:p-12 lg:p-14 text-center max-w-4xl mx-auto shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
            About Our Brand
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-forest mb-4">
            A Taste of Tradition, From Our Home to Yours.
          </h2>
          <p className="text-base text-muted leading-relaxed mb-7 max-w-2xl mx-auto">
            {siteConfig.brandName} brings together familiar Indian flavours—from
            small-batch homemade pickles like amla, mango, and lemon to everyday
            turmeric, red chilli, and traditional spice blends. Every product is
            presented simply so you can browse our range and connect with us
            directly on WhatsApp.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-forest text-forest hover:bg-forest hover:text-white text-sm font-medium px-6 py-2.5 transition-colors"
          >
            <span>Read Our Story</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Section 10: Contact and WhatsApp CTA */}
      <section className="bg-forest text-white py-14 sm:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
            Interested in Our Products?
          </h2>
          <p className="text-base sm:text-lg text-cream/85 leading-relaxed mb-8 max-w-2xl mx-auto">
            Explore our collection and connect with us directly on WhatsApp for
            product details, availability and ordering.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <WhatsAppButton
              label="Chat With Us on WhatsApp"
              location="homepage_bottom_cta"
              variant="primary"
              className="py-3.5 px-7 text-base"
            />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/35 hover:bg-white hover:text-forest text-white font-medium text-sm sm:text-base px-6 py-3.5 transition-colors"
            >
              Contact Details
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
