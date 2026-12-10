import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Leaf,
  PackageCheck,
  Quote,
  Truck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: `Homemade Pickles, Spices & Traditional Food Products | ${siteConfig.brandName}`,
  description:
    "Explore homemade Indian pickles, amla products, traditional spices, moringa powder and natural food products at Rajasthan Organics. Order directly on WhatsApp.",
  alternates: {
    canonical: "/",
  },
};

const TRUST_ITEMS = [
  {
    icon: Home,
    title: "Homemade",
    description:
      "Prepared in small batches inspired by traditional home-style Indian recipes.",
  },
  {
    icon: Leaf,
    title: "No preservatives",
    description:
      "Made with carefully selected everyday ingredients and traditional spices.",
  },
  {
    icon: PackageCheck,
    title: "Hygienic packing",
    description:
      "Sealed in food-grade jars and moisture-protected packs to preserve freshness.",
  },
  {
    icon: Truck,
    title: "Fast delivery",
    description:
      "Quick dispatch coordination and personal order updates directly on WhatsApp.",
  },
];

const OUR_PROMISE_CARDS = [
  {
    title: "Small-Batch Attention",
    quote:
      "Every batch of pickle and spice is prepared in manageable quantities so aroma, texture, and taste remain consistent.",
    tag: "Preparation",
  },
  {
    title: "Honest Ingredients",
    quote:
      "We focus on familiar kitchen staples—raw mango, amla, lemon, turmeric, moringa, and whole spices—without unnecessary clutter.",
    tag: "Ingredients",
  },
  {
    title: "Direct WhatsApp Care",
    quote:
      "Ask about jar sizes, spice blends, or pin-code delivery directly on WhatsApp before you order—real people, clear answers.",
    tag: "Customer Care",
  },
];

const SPECIAL_COLLECTIONS = [
  {
    title: "Pickle Collection",
    description:
      "Amla, raw mango, lemon, turmeric, green chilli, and mixed vegetable homemade pickles.",
    href: "/category/homemade-pickles",
    image: "/images/products/traditional-mango-pickle.jpg",
    alt: "Pickle Collection by Rajasthan Organics",
  },
  {
    title: "Traditional Spice Collection",
    description:
      "Everyday golden turmeric powder, crimson red chilli powder, and aromatic spice blends.",
    href: "/category/spices-and-masalas",
    image: "/images/products/homemade-turmeric-powder.jpg",
    alt: "Traditional Spice Collection by Rajasthan Organics",
  },
  {
    title: "Amla Collection",
    description:
      "Traditional Indian gooseberry preparations led by our Homemade Amla Pickle.",
    href: "/category/amla-products",
    image: "/images/products/homemade-amla-pickle.jpg",
    alt: "Amla Collection by Rajasthan Organics",
  },
  {
    title: "Natural Powders & Combos",
    description:
      "Moringa leaf powder and curated assortments—enquire on WhatsApp for custom packs.",
    href: "/product/moringa-powder",
    image: "/images/products/moringa-powder.jpg",
    alt: "Moringa Powder and Natural Collections by Rajasthan Organics",
  },
];

export default function HomePage() {
  const homepageCategories = categories.filter((c) => c.showOnHomepage);
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div>
      {/* Section 1: Full-Bleed Hero Banner with Ken Burns & Staggered Fade-Up */}
      <section className="relative overflow-hidden bg-forest-deep text-white min-h-[500px] md:min-h-[580px] flex items-end md:items-center">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/editorial/hero-banner.jpg"
            alt="Glass jars of traditional Indian homemade pickles, fresh amla, raw mangoes, and spices — Rajasthan Organics"
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={CREAM_BLUR_DATA_URL}
            className="object-cover object-center animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/70 to-forest-deep/25 md:bg-gradient-to-r md:from-forest-deep/95 md:via-forest-deep/75 md:to-forest-deep/25" />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-xs border border-white/25 px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase text-mustard-soft mb-4 animate-fade-up">
              <CheckCircle2 className="w-3.5 h-3.5 text-mustard shrink-0" />
              <span>{siteConfig.tagline}</span>
            </span>

            <h1
              style={{ animationDelay: "100ms" }}
              className="font-serif text-fluid-hero font-bold tracking-tight text-white mb-4 animate-fade-up"
            >
              Discover Homemade Pickles, Traditional Spices &amp; Natural Food
              Products
            </h1>

            <p
              style={{ animationDelay: "200ms" }}
              className="text-base sm:text-lg text-cream/90 leading-relaxed mb-7 max-w-xl animate-fade-up"
            >
              Carefully prepared homemade pickles, traditional spices, and
              natural food products made with attention to ingredients, taste,
              and quality.
            </p>

            <div
              style={{ animationDelay: "300ms" }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 animate-fade-up"
            >
              <Link
                href="/shop"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-mustard hover:bg-mustard/90 active:scale-[0.98] text-forest-deep font-semibold text-base px-7 min-h-[48px] shadow-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
              </Link>
              <WhatsAppButton
                label="Order on WhatsApp"
                location="homepage_hero"
                variant="outlineLight"
                className="w-full sm:w-auto min-h-[48px] px-7 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Horizontal Snap Category Strip with Edge Fade Cue */}
      <section
        aria-label="Quick category navigation"
        className="md:hidden relative bg-white border-b border-border/80 py-4 pb-6"
      >
        <div className="flex items-start gap-3.5 overflow-x-auto px-5 pr-12 snap-x snap-mandatory no-scrollbar">
          {homepageCategories.map((cat, idx) => (
            <Reveal key={cat.slug} delayMs={idx * 45}>
              <Link
                href={`/category/${cat.slug}`}
                className="snap-start flex flex-col items-center gap-2 shrink-0 w-[76px] text-center active:scale-95 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-xl py-1"
              >
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-mustard/50 bg-cream shadow-xs">
                  <Image
                    src={cat.image}
                    alt={`${cat.name} — ${siteConfig.brandName}`}
                    fill
                    sizes="64px"
                    placeholder="blur"
                    blurDataURL={CREAM_BLUR_DATA_URL}
                    className="object-cover object-center"
                  />
                </div>
                <span className="text-xs font-medium text-charcoal leading-tight line-clamp-2">
                  {cat.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        {/* Visible Right Edge Scroll Cue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent"
        />
      </section>

      {/* Section 2: Shop by Category */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-8 md:mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
                Browse Our Pantry
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest">
                Shop by Category
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf transition-colors min-h-[44px] px-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {homepageCategories.map((category, idx) => (
            <Reveal key={category.slug} delayMs={(idx % 4) * 70}>
              <Link
                href={`/category/${category.slug}`}
                className="group rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs md:hover:-translate-y-1 md:hover:shadow-lg active:scale-[0.98] motion-safe:transition-all motion-safe:duration-200 flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
              >
                <div className="relative aspect-square w-full bg-cream overflow-hidden">
                  <Image
                    src={category.image}
                    alt={`${category.name} — ${siteConfig.brandName}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL={CREAM_BLUR_DATA_URL}
                    className="object-cover object-center motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
                  <h3 className="font-serif text-fluid-h3 font-semibold text-charcoal group-hover:text-forest transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1 line-clamp-2">
                    {category.shortDescription}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 3: Bestselling Products */}
      <section className="bg-cream-dark/55 border-y border-border/70 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-8 md:mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
                  Household Favourites
                </p>
                <h2 className="font-serif text-fluid-h2 font-bold text-forest">
                  Bestselling Products
                </h2>
              </div>
              <Link
                href="/shop?filter=bestsellers"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf transition-colors min-h-[44px] px-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
              >
                <span>See All</span>
                <ArrowRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {bestsellers.map((product, idx) => (
              <Reveal key={product.id} delayMs={idx * 75}>
                <ProductCard
                  product={product}
                  location="homepage_bestsellers"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Our Homemade Collection */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-md border border-border bg-cream">
              <Image
                src="/images/editorial/homemade-collection.jpg"
                alt="Traditional Indian homemade pickles, amla, raw mango, and spices — Rajasthan Organics"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={CREAM_BLUR_DATA_URL}
                className="object-cover object-center"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
                Our Homemade Collection
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest mb-4">
                Traditional Taste, Made with Care.
              </h2>
              <p className="text-base text-muted leading-relaxed mb-7">
                Explore our collection of traditional homemade products,
                carefully presented for customers who appreciate familiar Indian
                flavours and quality food products. From tangy amla and raw
                mango pickles to everyday aromatic spices and moringa powder,
                every item is crafted for your family table.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/shop"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-deep text-white text-sm sm:text-base font-medium px-6 min-h-[48px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                >
                  <span>Browse Full Collection</span>
                  <ArrowRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
                </Link>
                <Link
                  href="/category/homemade-pickles"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest/30 text-forest hover:bg-forest hover:text-white text-sm sm:text-base font-medium px-6 min-h-[48px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                >
                  <span>Explore Pickles</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 5: Trust Strip — Why Choose Us (4 items, gold icon circles) */}
      <section className="bg-white border-y border-border/70 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
                Our Standards
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest">
                Why Choose {siteConfig.brandName}?
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 90}>
                  <div className="h-full rounded-2xl bg-cream/70 border border-border/80 p-6 flex flex-col items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-mustard text-forest-deep flex items-center justify-center shrink-0 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-forest mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Featured Products */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-8 md:mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
                Curated Selection
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest">
                Featured Products
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf transition-colors min-h-[44px] px-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
            >
              <span>Shop All</span>
              <ArrowRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 75}>
              <ProductCard product={product} location="homepage_featured" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 7: Special Collections */}
      <section className="bg-cream-dark/55 border-y border-border/70 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
                Thoughtfully Grouped
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest">
                Special Collections
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {SPECIAL_COLLECTIONS.map((col, idx) => (
              <Reveal key={col.title} delayMs={idx * 75}>
                <Link
                  href={col.href}
                  className="group rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs md:hover:-translate-y-1 md:hover:shadow-lg transition-all duration-200 flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                >
                  <div className="relative aspect-[4/3] w-full bg-cream overflow-hidden">
                    <Image
                      src={col.image}
                      alt={col.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      placeholder="blur"
                      blurDataURL={CREAM_BLUR_DATA_URL}
                      className="object-cover object-center motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-500"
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
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Our Promise / Verified Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
              {siteConfig.verifiedReviews.length > 0
                ? "Customer Stories"
                : "Our Promise"}
            </p>
            <h2 className="font-serif text-fluid-h2 font-bold text-forest">
              {siteConfig.verifiedReviews.length > 0
                ? "What Our Customers Say"
                : `The ${siteConfig.brandName} Promise`}
            </h2>
          </div>
        </Reveal>

        {siteConfig.verifiedReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.verifiedReviews.map((review, idx) => (
              <Reveal key={review.id} delayMs={idx * 80}>
                <blockquote className="rounded-2xl bg-white border border-border p-6 shadow-xs h-full flex flex-col">
                  <Quote className="w-5 h-5 text-mustard mb-3" />
                  <p className="text-sm sm:text-base text-charcoal leading-relaxed mb-4 flex-1">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <footer className="text-xs font-semibold text-forest">
                    — {review.author}
                    {review.location ? `, ${review.location}` : ""}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OUR_PROMISE_CARDS.map((card, idx) => (
              <Reveal key={card.title} delayMs={idx * 80}>
                <div className="rounded-2xl bg-white border border-border p-6 shadow-xs h-full flex flex-col">
                  <span className="inline-block self-start rounded-full bg-mustard-soft text-mustard-dark text-[11px] font-semibold uppercase tracking-wider px-3 py-1 mb-3">
                    {card.tag}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-forest mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed flex-1">
                    {card.quote}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Section 9: About Our Brand */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 md:pb-24">
        <Reveal>
          <div className="rounded-3xl bg-white border border-border p-7 sm:p-12 lg:p-14 text-center max-w-4xl mx-auto shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
              About Our Brand
            </p>
            <h2 className="font-serif text-fluid-h2 font-bold text-forest mb-4">
              A Taste of Tradition, From Our Home to Yours.
            </h2>
            <p className="text-base text-muted leading-relaxed mb-7 max-w-2xl mx-auto">
              {siteConfig.brandName} brings together familiar Indian
              flavours—from small-batch homemade pickles like amla, mango, and
              lemon to everyday turmeric, red chilli, moringa powder, and
              traditional spice blends. Browse our range and connect with us
              directly on WhatsApp.
            </p>
            <Link
              href="/about"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest text-forest hover:bg-forest hover:text-white text-sm sm:text-base font-medium px-7 min-h-[48px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
            >
              <span>Read Our Story</span>
              <ArrowRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Section 10: Contact and WhatsApp CTA */}
      <section className="bg-forest text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <h2 className="font-serif text-fluid-h2 font-bold mb-4">
              Interested in Our Products?
            </h2>
            <p className="text-base sm:text-lg text-cream/90 leading-relaxed mb-8 max-w-2xl mx-auto">
              Explore our collection and connect with us directly on WhatsApp
              for product details, availability, and ordering.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <WhatsAppButton
                label="Chat With Us on WhatsApp"
                location="homepage_bottom_cta"
                variant="primary"
                className="w-full sm:w-auto min-h-[48px] px-7 text-base"
              />
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-white/40 hover:bg-white hover:text-forest text-white font-medium text-base px-7 min-h-[48px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
              >
                Contact Details
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
