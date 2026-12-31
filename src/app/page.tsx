import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Leaf,
  PackageCheck,
  Sprout,
  Truck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { getFAQPageSchema } from "@/lib/seo";

const homeTitle = `Homemade Pickles & Amla Murabba | ${siteConfig.brandName}`;
const homeDescription =
  "Discover traditional Rajasthani homemade pickles, amla murabba and moringa powder from Rajasthan Organics, Chittorgarh. Explore products and order on WhatsApp.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    title: homeTitle,
    description: homeDescription,
    images: [`${siteConfig.siteUrl}/images/editorial/hero-banner.jpg`],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [`${siteConfig.siteUrl}/images/editorial/hero-banner.jpg`],
  },
};

const TRUST_ITEMS = [
  {
    icon: Home,
    title: "Homemade",
    description:
      "Prepared in small batches inspired by traditional home-style Rajasthani recipes.",
  },
  {
    icon: Sprout,
    title: "Farm-Sourced",
    description:
      "Moringa and key ingredients cultivated on our farm in Chittorgarh, Rajasthan.",
  },
  {
    icon: PackageCheck,
    title: "Hygienic packing",
    description:
      "Sealed in food-grade jars and moisture-protected packs to preserve freshness.",
  },
  {
    icon: Truck,
    title: "Pan-India dispatch",
    description:
      "Generally within 7 days for standard locations and up to 15 days for remote areas.",
  },
];

const HOME_FAQS = [
  {
    question: "How do I place an order at Rajasthan Organics?",
    answer:
      "Select your preferred product and pack size on our website, then click Order on WhatsApp. Share your delivery address and PIN code on WhatsApp (+91 7597901057) to confirm availability, delivery charges, and payment.",
  },
  {
    question: "Are delivery charges included in the product price?",
    answer:
      "No, delivery charges are extra and depend on your delivery PIN code, parcel weight, and destination. Our team confirms the shipping amount on WhatsApp before dispatch.",
  },
  {
    question: "Do you offer bulk or wholesale packs above 2kg?",
    answer:
      "Yes! Larger packets and bulk orders are available on request for families, events, retailers, and restaurants. Visit our Bulk Orders or Wholesale page to enquire on WhatsApp.",
  },
  {
    question: "Where is Rajasthan Organics located?",
    answer:
      "We operate from Chittorgarh, Rajasthan, India, with our own agricultural farm where we cultivate moringa and prepare traditional homemade pickles and amla products.",
  },
];

export default function HomePage() {
  const homepageCategories = categories.filter((c) => c.showOnHomepage);
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <div>
      <JsonLd data={getFAQPageSchema(HOME_FAQS)} />

      {/* Section 1: Hero Banner */}
      <section className="relative overflow-hidden bg-forest-deep text-white min-h-[440px] md:min-h-[520px] flex items-center">
        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-xs border border-white/25 px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase text-mustard-soft mb-4 animate-fade-up">
              <CheckCircle2 className="w-3.5 h-3.5 text-mustard shrink-0" />
              <span>Chittorgarh, Rajasthan · Farm-to-Home</span>
            </span>

            <h1
              style={{ animationDelay: "100ms" }}
              className="font-serif text-fluid-hero font-bold tracking-tight text-white mb-4 animate-fade-up"
            >
              Traditional Rajasthani Homemade Pickles &amp; Farm-to-Home Food
              Products
            </h1>

            <p
              style={{ animationDelay: "200ms" }}
              className="text-base sm:text-lg text-cream/90 leading-relaxed mb-7 max-w-xl animate-fade-up"
            >
              Rajasthan Organics brings traditional homemade food products and
              authentic Rajasthani flavours to your family. Based in
              Chittorgarh, Rajasthan, we are committed to carefully selected
              ingredients, traditional preparation and direct customer service.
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

      {/* Mobile Horizontal Snap Category Strip */}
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
                    alt={cat.imageAlt}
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent"
        />
      </section>

      {/* Section 2: Shop by Category */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-8">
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
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf transition-colors min-h-[44px] px-2 shrink-0"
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
                className="group rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs md:hover:-translate-y-1 md:hover:shadow-lg active:scale-[0.98] motion-safe:transition-all motion-safe:duration-200 flex flex-col h-full"
              >
                <div className="relative aspect-square w-full bg-cream overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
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
      <section className="bg-cream-dark/55 border-y border-border/70 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
                  Customer Favourites
                </p>
                <h2 className="font-serif text-fluid-h2 font-bold text-forest">
                  Bestselling Products
                </h2>
              </div>
              <Link
                href="/shop?filter=bestsellers"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf transition-colors min-h-[44px] px-2 shrink-0"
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

      {/* Section 4: Our Farm & Traditional Preparation */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-md border border-border bg-cream">
              <Image
                src="/images/editorial/farm-harvest.jpg"
                alt="Agricultural farm with moringa trees in Chittorgarh, Rajasthan — Rajasthan Organics"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={CREAM_BLUR_DATA_URL}
                className="object-cover object-center"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
                Our Farm in Chittorgarh
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest mb-4">
                From Our Farm to Your Home.
              </h2>
              <p className="text-base text-muted leading-relaxed mb-6">
                We cultivate moringa and agricultural ingredients on our own
                farm in Chittorgarh, Rajasthan, sun-dry amla through careful
                traditional methods, and prepare small-batch pickles and murabba
                by hand—without buying ready-made products from random
                suppliers.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/our-farm"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-deep text-white text-sm sm:text-base font-medium px-6 min-h-[48px] transition-colors"
                >
                  <span>Explore Our Farm</span>
                  <ArrowRight className="w-4 h-4 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
                </Link>
                <Link
                  href="/quality-and-preparation"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest/30 text-forest hover:bg-forest hover:text-white text-sm sm:text-base font-medium px-6 min-h-[48px] transition-colors"
                >
                  <span>How We Prepare</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 5: Quality & Packaging Trust Strip */}
      <section className="bg-white border-y border-border/70 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
                Quality &amp; Packaging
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
                <Reveal key={item.title} delayMs={idx * 80}>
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

      {/* Section 6: Retail, Bulk & Wholesale Orders */}
      <section className="bg-cream-dark/55 border-b border-border/70 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-white border border-border p-6 shadow-xs flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-leaf mb-2">
                  Retail &amp; Family Packs
                </span>
                <h2 className="font-serif text-xl font-bold text-forest mb-2">
                  How to Order
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
                  Pick your pack size (500g, 1kg, 2kg, or 5kg), tap WhatsApp, and
                  share your PIN code. Delivery charges are extra and confirmed
                  before dispatch.
                </p>
                <Link
                  href="/shipping-information"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf"
                >
                  <span>Delivery &amp; Return Policy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="rounded-2xl bg-white border border-border p-6 shadow-xs flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-leaf mb-2">
                  Events &amp; Large Packs
                </span>
                <h2 className="font-serif text-xl font-bold text-forest mb-2">
                  Bulk &amp; Gifting Enquiries
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
                  Need larger packs above 2kg, combo packs, or festive hampers?
                  Explore our proposed assortments and confirm custom pricing on
                  WhatsApp.
                </p>
                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                  <Link href="/bulk-orders" className="text-forest hover:text-leaf">
                    Bulk Orders →
                  </Link>
                  <Link href="/gift-hampers" className="text-forest hover:text-leaf">
                    Gift Hampers →
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-border p-6 shadow-xs flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-leaf mb-2">
                  B2B Supply
                </span>
                <h2 className="font-serif text-xl font-bold text-forest mb-2">
                  Wholesale &amp; Distributors
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
                  Grocery stores, organic shops, restaurants, and retailers can
                  connect directly on WhatsApp for wholesale enquiries and
                  partnership terms.
                </p>
                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                  <Link href="/wholesale" className="text-forest hover:text-leaf">
                    Wholesale →
                  </Link>
                  <Link
                    href="/distributor-partnership"
                    className="text-forest hover:text-leaf"
                  >
                    Distributors →
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 7: Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <Reveal>
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
              Common Questions
            </p>
            <h2 className="font-serif text-fluid-h2 font-bold text-forest">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-border divide-y divide-border/80 shadow-xs">
            {HOME_FAQS.map((faq) => (
              <div key={faq.question} className="p-5 sm:p-6">
                <h3 className="font-serif text-base sm:text-lg font-bold text-forest mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Section 8: WhatsApp CTA */}
      <section className="bg-forest text-white py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-xs font-medium text-mustard-soft mb-4">
              <Leaf className="w-3.5 h-3.5 text-mustard" />
              <span>Chittorgarh, Rajasthan</span>
            </div>
            <h2 className="font-serif text-fluid-h2 font-bold mb-4">
              Interested in Our Homemade Products?
            </h2>
            <p className="text-base sm:text-lg text-cream/90 leading-relaxed mb-8 max-w-2xl mx-auto">
              Explore our collection and connect with us directly on WhatsApp
              for product details, availability, and delivery charges.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <WhatsAppButton
                label="Chat With Us on WhatsApp"
                location="homepage_bottom_cta"
                variant="primary"
                className="w-full sm:w-auto min-h-[48px] px-7 text-base"
              />
              <Link
                href="/homemade-pickles-chittorgarh"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-white/40 hover:bg-white hover:text-forest text-white font-medium text-base px-7 min-h-[48px] transition-colors"
              >
                Chittorgarh Local Info
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
