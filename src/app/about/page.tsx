import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sprout,
  Sun,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { T } from "@/components/T";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const aboutTitle = `About Us — Chittorgarh Farm & Heritage | ${siteConfig.brandName}`;
const aboutDescription =
  "Rooted in Chittorgarh, Rajasthan. Discover how Rajasthan Organics grows Moringa and natural produce on our farm, sun-dries Amla, and crafts homemade organic pickles.";

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/about`,
    title: aboutTitle,
    description: aboutDescription,
    images: [`${siteConfig.siteUrl}/images/editorial/farm-harvest.jpg`],
  },
  twitter: {
    card: "summary_large_image",
    title: aboutTitle,
    description: aboutDescription,
    images: [`${siteConfig.siteUrl}/images/editorial/farm-harvest.jpg`],
  },
};

const BRAND_PILLARS = [
  "Traditional Rajasthani heritage",
  "Organic farming & natural ingredients",
  "Freshly prepared homemade products",
  "Authentic traditional recipes",
  "Quality, purity & customer trust",
];

const FARM_TO_HOME_STEPS = [
  {
    step: "01",
    icon: Sprout,
    title: "Grown & Selected with Care",
    description:
      "Naturally grown agricultural ingredients, including Moringa and seasonal produce sourced directly from our own farming activities wherever available.",
  },
  {
    step: "02",
    icon: Sun,
    title: "Traditional Sun-Drying & Prep",
    description:
      "Amla, raw turmeric, and agricultural ingredients are carefully washed, hand-prepared, and dried using time-honoured traditional methods.",
  },
  {
    step: "03",
    icon: Leaf,
    title: "Small-Batch Homemade Recipes",
    description:
      "Prepared by hand in small batches with traditional spices and no intentional adulteration or unnecessary mixing—preserving authentic Rajasthani taste.",
  },
  {
    step: "04",
    icon: PackageCheck,
    title: "Clean Packing to Your Family",
    description:
      "Sealed in food-grade packaging with careful handling and delivered from our farm in Chittorgarh straight to Indian households.",
  },
];

const PURITY_COMMITMENTS = [
  "Carefully selected farm-sourced and traditional agricultural ingredients.",
  "No intentional adulteration or unnecessary mixing.",
  "Traditional preparation techniques passed down through Indian kitchens.",
  "Careful raw-material selection and hand-prepared small batches.",
  "Consistent focus on freshness, hygiene, and quality control.",
  "Honest product information, clear pack sizes, and transparent pricing.",
  "Dedicated customer satisfaction and direct WhatsApp support.",
];

const INGREDIENT_SHOWCASE = [
  {
    name: "Moringa Leaf Powder",
    note: "Grown & shade-dried from farm moringa",
    image: "/images/products/moringa-powder.jpg",
    href: "/product/moringa-powder",
  },
  {
    name: "Amla Pickle & Murabba",
    note: "Hand-prepared & sun-cured seasonal amla",
    image: "/images/products/homemade-amla-pickle.jpg",
    href: "/product/homemade-amla-pickle",
  },
  {
    name: "Raw Mango (Kairi) Pickle",
    note: "Traditional Rajasthani spice-coated kairi",
    image: "/images/products/traditional-mango-pickle.jpg",
    href: "/product/traditional-mango-pickle",
  },
  {
    name: "Raw Turmeric Pickle",
    note: "Fresh kachi haldi & traditional spices",
    image: "/images/products/homemade-turmeric-pickle.jpg",
    href: "/product/homemade-turmeric-pickle",
  },
];

export default function AboutPage() {
  const telHref = `tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`;
  const mailHref = `mailto:${siteConfig.contact.email}`;

  return (
    <div>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ])}
      />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-forest-deep text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/editorial/farm-harvest.jpg"
            alt="Agricultural farm with moringa trees and green crops in Rajasthan — Rajasthan Organics"
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={CREAM_BLUR_DATA_URL}
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/75 to-forest-deep/35 md:bg-gradient-to-r md:from-forest-deep/95 md:via-forest-deep/80 md:to-forest-deep/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-xs border border-white/25 px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase text-mustard-soft mb-4">
              <MapPin className="w-3.5 h-3.5 text-mustard shrink-0" />
              <span>
                <T
                  en="Rajasthan Govt. Approved Startup · Women-Led · Chittorgarh"
                  hi="राजस्थान सरकार द्वारा अनुमोदित स्टार्टअप · महिला उद्यम · चित्तौड़गढ़"
                />
              </span>
            </span>

            <h1 className="font-serif text-fluid-hero font-bold tracking-tight text-white mb-4">
              <T
                en="Rooted in Rajasthan. Grown with Nature. Prepared with Love. Delivered to Your Home."
                hi="राजस्थान की मिट्टी से जुड़ा। प्रकृति के साथ उगाया गया। प्रेम से तैयार। सीधे आपके घर तक।"
              />
            </h1>

            <p className="text-base sm:text-lg text-cream/90 leading-relaxed mb-7 max-w-2xl">
              <T
                en="Rajasthan Organics is a Rajasthan Government Approved Startup and a proudly women-led enterprise under the leadership of Mrs. Vijaylakshmi Sharma. Based in Chittorgarh, Rajasthan, we are dedicated to preserving traditional Rajasthani food heritage and bringing authentic homemade food products directly to your home."
                hi="राजस्थान ऑर्गेनिक्स राजस्थान सरकार द्वारा अनुमोदित एक स्टार्टअप एवं श्रीमती विजयलक्ष्मी शर्मा के नेतृत्व में संचालित महिला उद्यम है। चित्तौड़गढ़, राजस्थान में स्थापित हमारा उद्यम राजस्थान की पारंपरिक खाद्य विरासत को संरक्षित करने और प्रामाणिक घरेलू खाद्य उत्पाद सीधे आपके घर तक पहुँचाने के लिए समर्पित है।"
              />
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-mustard hover:bg-mustard/90 text-forest-deep font-semibold text-sm sm:text-base px-7 min-h-[48px] shadow-sm transition-colors"
              >
                <span>
                  <T en="Explore Our Products" hi="हमारे उत्पाद देखें" />
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppButton
                label="Chat on WhatsApp"
                location="about_hero"
                variant="outlineLight"
                className="w-full sm:w-auto min-h-[48px] px-7 text-sm sm:text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Identity & Pillars */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
                Our Brand Identity
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest mb-4">
                The Taste of Rajasthan. The Purity of Nature.
              </h2>
              <p className="text-base text-muted leading-relaxed mb-6">
                {siteConfig.brandName} was built with a simple belief: families
                deserve homemade foods rooted in real soil, honest ingredients,
                and traditional preparation—not mass-produced shortcuts.
              </p>

              <ul className="space-y-2.5">
                {BRAND_PILLARS.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-3 text-sm sm:text-base font-medium text-charcoal"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-leaf shrink-0" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-md bg-cream">
              <Image
                src="/images/editorial/homemade-collection.jpg"
                alt="Traditional homemade pickles and natural ingredients by Rajasthan Organics"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={CREAM_BLUR_DATA_URL}
                className="object-cover object-center"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Our Own Farm – Our Biggest Strength */}
      <section className="bg-white border-y border-border/80 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1 relative aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-md bg-cream">
                <Image
                  src="/images/editorial/amla-drying.jpg"
                  alt="Traditional sun-drying of fresh amla, raw turmeric, and spices in Rajasthan courtyard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  placeholder="blur"
                  blurDataURL={CREAM_BLUR_DATA_URL}
                  className="object-cover object-center"
                />
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
                  Our Biggest Strength
                </p>
                <h2 className="font-serif text-fluid-h2 font-bold text-forest mb-4">
                  Our Own Farm &amp; Traditional Preparation
                </h2>
                <p className="text-base text-muted leading-relaxed mb-4">
                  Unlike brands that simply buy ready-made products from random
                  suppliers, {siteConfig.brandName} is connected directly to
                  real agriculture. We have a large agricultural farm where we
                  cultivate natural ingredients—including{" "}
                  <strong className="text-charcoal">Moringa</strong> and other
                  agricultural produce.
                </p>
                <p className="text-base text-muted leading-relaxed mb-5">
                  We also prepare and dry{" "}
                  <strong className="text-charcoal">Amla</strong> and seasonal
                  ingredients through careful traditional processes. Wherever
                  available, we source raw materials directly from our farming
                  activities, sort them carefully, and prepare our pickles,
                  murabba, and powders by hand with dedication and hard work.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="rounded-2xl bg-cream/80 border border-border/80 p-3.5">
                    <p className="font-serif text-base font-bold text-forest">
                      Farm-Grown Produce
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      Moringa &amp; agricultural ingredients cultivated on our
                      land
                    </p>
                  </div>
                  <div className="rounded-2xl bg-cream/80 border border-border/80 p-3.5">
                    <p className="font-serif text-base font-bold text-forest">
                      Sun-Dried &amp; Hand-Made
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      Traditional drying &amp; small-batch homemade preparation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ingredient & Product Showcase Strip */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1">
                From Our Harvest &amp; Kitchen
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest">
                Amla, Moringa &amp; Traditional Pickles
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold text-forest hover:text-leaf shrink-0"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {INGREDIENT_SHOWCASE.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group rounded-2xl bg-white border border-border/80 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-square w-full bg-cream overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.name} — ${siteConfig.brandName}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL={CREAM_BLUR_DATA_URL}
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-4">
                  <h3 className="font-serif text-sm sm:text-base font-bold text-forest mb-0.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-muted line-clamp-2">{item.note}</p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. Farm-to-Home Journey ("From Our Farm to Your Family") */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
              From Our Farm to Your Family
            </p>
            <h2 className="font-serif text-fluid-h2 font-bold text-forest mb-3">
              Our Products — From Farm to Your Home
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Every jar and pack follows a careful, transparent journey—with no
              intentional adulteration and a focus on authentic Rajasthani
              flavours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FARM_TO_HOME_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-border p-6 shadow-xs flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-serif text-xl font-bold text-border">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-forest mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 5. Supporting Farmers, Growing Together */}
      <section className="bg-forest text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-xs font-medium text-mustard-soft mb-4">
                  <HeartHandshake className="w-4 h-4 text-mustard" />
                  <span>Community &amp; Agriculture</span>
                </div>
                <h2 className="font-serif text-fluid-h2 font-bold text-white mb-4">
                  Supporting Farmers, Growing Together
                </h2>
                <p className="text-base text-cream/90 leading-relaxed mb-4">
                  We believe farmers are the foundation of India&apos;s food
                  system. Beyond our own cultivation, our goal is to stand with
                  local farmers, encourage responsible agricultural practices,
                  and promote natural farming across our region.
                </p>
                <p className="text-base text-cream/85 leading-relaxed">
                  Our long-term vision is to create better opportunities for
                  agricultural communities and build a trustworthy, direct
                  connection between the people who grow food and the families
                  who enjoy it.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                <div className="rounded-2xl bg-white/8 border border-white/15 p-5">
                  <h3 className="font-serif text-lg font-semibold text-mustard-soft mb-1">
                    Encouraging Natural Farming
                  </h3>
                  <p className="text-sm text-cream/80">
                    Supporting responsible, soil-respecting agricultural
                    practices in Rajasthan.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/8 border border-white/15 p-5">
                  <h3 className="font-serif text-lg font-semibold text-mustard-soft mb-1">
                    Trustworthy Farm-to-Home Link
                  </h3>
                  <p className="text-sm text-cream/80">
                    Creating fair value for growers and honest homemade food for
                    customers.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Our Commitment to Purity & Quality + Rajasthan Heritage */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Purity Commitments */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-border p-6 sm:p-9 shadow-xs">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-full bg-leaf-soft text-forest flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-forest">
                  Our Commitment to Purity &amp; Quality
                </h2>
              </div>
              <p className="text-sm text-muted mb-5">
                Every batch prepared at {siteConfig.brandName} follows clear,
                honest standards:
              </p>
              <ul className="space-y-3">
                {PURITY_COMMITMENTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-leaf shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Rajasthan Heritage Story Card */}
            <div className="lg:col-span-5 rounded-3xl bg-cream-dark/80 border border-border p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
                  Our Rajasthan Heritage
                </p>
                <h2 className="font-serif text-2xl font-bold text-forest mb-4">
                  From Chittorgarh to Homes Across India
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed mb-4">
                  Rajasthan is known for its rich culture, traditions,
                  hospitality, and authentic food heritage. From sun-cured
                  pickles to time-honoured kitchen recipes, food here is
                  prepared with patience and pride.
                </p>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  Operating from Chittorgarh, {siteConfig.brandName} aims to
                  preserve these traditional flavours and carry them to modern
                  households across India.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-border">
                <p className="font-serif text-lg font-bold text-forest italic">
                  &ldquo;The Taste of Rajasthan. The Purity of Nature.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. Contact Information & Direct Actions */}
      <section className="bg-white border-t border-border py-14 sm:py-18">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="rounded-3xl bg-cream border border-border p-6 sm:p-10 text-center shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
                Connect With Us
              </p>
              <h2 className="font-serif text-fluid-h2 font-bold text-forest mb-3">
                {siteConfig.brandName} — {siteConfig.contact.address}
              </h2>
              <p className="text-sm sm:text-base text-muted max-w-xl mx-auto mb-6">
                Have questions about our farm-grown Moringa, Amla products,
                homemade pickles, or bulk orders? Reach out directly:
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-charcoal mb-7">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-leaf" />
                  {siteConfig.contact.address}
                </span>
                <span className="hidden sm:inline text-border">|</span>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-1.5 hover:text-forest transition-colors"
                >
                  <Phone className="w-4 h-4 text-leaf" />
                  {siteConfig.contact.phoneDisplay}
                </a>
                <span className="hidden sm:inline text-border">|</span>
                <a
                  href={mailHref}
                  className="inline-flex items-center gap-1.5 hover:text-forest transition-colors"
                >
                  <Mail className="w-4 h-4 text-leaf" />
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  location="about_contact_section"
                  variant="primary"
                  fullWidth
                  className="min-h-[48px]"
                />
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-deep text-white font-medium text-sm px-5 min-h-[48px] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Us</span>
                </a>
                <a
                  href={mailHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-forest text-forest hover:bg-forest hover:text-white font-medium text-sm px-5 min-h-[48px] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
