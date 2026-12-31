import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, PackageCheck, ShieldCheck, Utensils } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const title = `Quality & Preparation Standards | ${siteConfig.brandName}`;
const description =
  "Learn how Rajasthan Organics selects ingredients, prepares homemade pickles and moringa powder in small batches, and packs orders safely in Chittorgarh.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/quality-and-preparation" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/quality-and-preparation`,
    title,
    description,
    images: [`${siteConfig.siteUrl}/images/editorial/homemade-collection.jpg`],
  },
};

const STANDARDS = [
  {
    icon: Utensils,
    title: "Traditional Small-Batch Preparation",
    points: [
      "Prepared in manageable batches for consistent taste and texture.",
      "Coarse-ground whole spices for authentic Rajasthani aroma.",
      "Complete moisture control during pickle preparation.",
    ],
  },
  {
    icon: PackageCheck,
    title: "Food-Grade Sealed Packaging",
    points: [
      "Packed in clean, sealed food-grade jars and moisture-resistant packs.",
      "Extra care taken to prevent leakage or breakage during transit.",
      "Clear pack weight and product details on every order.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Honest & Transparent Standards",
    points: [
      "No intentional adulteration or unnecessary fillers.",
      "FSSAI registration is currently under process—we never publish unverified numbers or certificates.",
      "Direct support on WhatsApp for any ingredient or storage questions.",
    ],
  },
];

export default function QualityAndPreparationPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-14 space-y-12">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Quality & Preparation", url: "/quality-and-preparation" },
        ])}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
            Craft &amp; Care
          </p>
          <h1 className="font-serif text-fluid-hero font-bold text-forest mb-4">
            Quality, Sourcing &amp; Traditional Preparation
          </h1>
          <p className="text-base text-muted leading-relaxed mb-6">
            Every jar of pickle, murabba, and moringa powder from{" "}
            {siteConfig.brandName} follows simple, time-tested kitchen rules:
            careful ingredient selection, thorough drying, small-batch
            preparation, and clean sealed packaging.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full bg-forest hover:bg-forest-deep text-white text-sm font-medium px-6 min-h-[48px] transition-colors"
            >
              Browse Products
            </Link>
            <WhatsAppButton
              label="Ask About Ingredients"
              location="quality_page"
              variant="outline"
            />
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-md bg-cream">
          <Image
            src="/images/editorial/homemade-collection.jpg"
            alt="Homemade pickles and spices prepared by Rajasthan Organics"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            placeholder="blur"
            blurDataURL={CREAM_BLUR_DATA_URL}
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STANDARDS.map((std) => {
          const Icon = std.icon;
          return (
            <div
              key={std.title}
              className="rounded-2xl bg-white border border-border p-6 shadow-xs"
            >
              <div className="w-11 h-11 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-xl font-bold text-forest mb-3">
                {std.title}
              </h2>
              <ul className="space-y-2.5 text-sm text-muted">
                {std.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-leaf shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

