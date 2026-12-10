import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: `About Us — Homemade Food Brand | ${siteConfig.brandName}`,
  description:
    "Learn about Rajasthan Organics, our approach to traditional Indian homemade pickles, spices, and natural food products, and our commitment to quality.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ])}
      />

      {/* Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
            About {siteConfig.brandName}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest leading-tight mb-5">
            A Taste of Tradition, From Our Home to Yours.
          </h1>
          <p className="text-base text-muted leading-relaxed mb-4">
            {siteConfig.brandName} is a homemade and traditional Indian food
            brand focused on familiar pantry staples—crafted with attention to
            ingredients, taste, and everyday quality.
          </p>
          <p className="text-base text-muted leading-relaxed mb-6">
            Instead of an impersonal checkout, we keep ordering personal and
            simple: browse our range online and connect with us directly on
            WhatsApp for sizes, availability, and delivery details.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-deep text-white text-sm font-medium px-6 py-3 transition-colors"
            >
              <span>Shop All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <WhatsAppButton
              label="Chat on WhatsApp"
              location="about_page"
              variant="outline"
            />
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-md">
          <Image
            src="/images/editorial/homemade-collection.jpg"
            alt="Traditional Indian homemade pickles and spices"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Story & Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-border p-7">
          <h2 className="font-serif text-2xl font-bold text-forest mb-3">
            Our Brand Story &amp; Inspiration
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Inspired by traditional Indian home kitchens—where seasonal amla,
            raw mangoes, lemons, and whole spices are carefully prepared in
            small batches—{siteConfig.brandName} aims to bring honest, familiar
            flavours to modern households.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-border p-7">
          <h2 className="font-serif text-2xl font-bold text-forest mb-3">
            Our Products
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Our collection spans homemade pickles (Amla, Mango, Turmeric, Lemon,
            Green Chilli, and Mixed Vegetable) alongside everyday kitchen spices
            such as Turmeric Powder, Red Chilli Powder, and Traditional Spice
            Mix.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-border p-7">
          <h2 className="font-serif text-2xl font-bold text-forest mb-3">
            Our Approach to Quality
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            We focus on clean preparation, careful ingredient selection, and
            sealed food-grade packaging. Every product page clearly lists
            available sizes, prices, and storage guidance so you know what to
            expect.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-border p-7">
          <h2 className="font-serif text-2xl font-bold text-forest mb-3">
            Our Commitment to Customers
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-muted">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-leaf shrink-0 mt-1" />
              <span>Transparent product details and straightforward pricing.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-leaf shrink-0 mt-1" />
              <span>Direct, helpful communication on WhatsApp before you order.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-leaf shrink-0 mt-1" />
              <span>Careful packaging to keep jars and spice packs secure.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

