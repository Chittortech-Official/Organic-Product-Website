import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Sprout, Sun } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const title = `Our Farm in Chittorgarh | ${siteConfig.brandName}`;
const description =
  "Discover the agricultural farm behind Rajasthan Organics in Chittorgarh, Rajasthan—where we cultivate moringa, sun-dry amla, and prepare homemade pickles.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/our-farm" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/our-farm`,
    title,
    description,
    images: [`${siteConfig.siteUrl}/images/editorial/farm-harvest.jpg`],
  },
};

export default function OurFarmPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Our Farm", url: "/our-farm" },
        ])}
      />

      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
            <MapPin className="w-3.5 h-3.5" />
            Chittorgarh, Rajasthan, India
          </span>
          <h1 className="font-serif text-fluid-hero font-bold text-forest mb-4">
            Our Farm — Where Every Harvest Begins
          </h1>
          <p className="text-base text-muted leading-relaxed mb-4">
            At {siteConfig.brandName}, our work begins in the soil of{" "}
            <strong className="text-charcoal">Chittorgarh, Rajasthan</strong>.
            We maintain our own agricultural farm where we cultivate{" "}
            <strong className="text-charcoal">Moringa</strong> and seasonal
            produce—giving us direct involvement from cultivation to kitchen
            preparation.
          </p>
          <p className="text-base text-muted leading-relaxed mb-6">
            Rather than sourcing unknown finished goods from random middlemen,
            we grow key ingredients ourselves, carefully sort raw materials,
            and sun-dry seasonal produce like amla through traditional methods.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-deep text-white text-sm font-medium px-6 min-h-[48px] transition-colors"
            >
              <span>Explore Farm-to-Home Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <WhatsAppButton
              label="Enquire on WhatsApp"
              location="our_farm_hero"
              variant="outline"
            />
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[16/10] rounded-3xl overflow-hidden border border-border shadow-md bg-cream">
          <Image
            src="/images/editorial/farm-harvest.jpg"
            alt="Agricultural farm in Chittorgarh with moringa trees — Rajasthan Organics"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            placeholder="blur"
            blurDataURL={CREAM_BLUR_DATA_URL}
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Cultivation & Sun-Drying */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white border border-border p-6 sm:p-10 shadow-xs">
        <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-cream">
          <Image
            src="/images/editorial/amla-drying.jpg"
            alt="Sun-drying amla and agricultural ingredients in Rajasthan courtyard"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            placeholder="blur"
            blurDataURL={CREAM_BLUR_DATA_URL}
            className="object-cover object-center"
          />
        </div>
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-fluid-h2 font-bold text-forest">
            Moringa Cultivation &amp; Traditional Amla Drying
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Our moringa leaves are harvested, cleaned, and shade-dried to
            preserve their natural green colour before being ground into fine{" "}
            <Link
              href="/product/moringa-powder"
              className="font-semibold text-forest underline"
            >
              Moringa Leaf Powder
            </Link>
            . Seasonal Indian gooseberries (amla) are sorted by hand and used in
            our{" "}
            <Link
              href="/product/homemade-amla-pickle"
              className="font-semibold text-forest underline"
            >
              Homemade Amla Pickle
            </Link>{" "}
            and{" "}
            <Link
              href="/product/amla-murabba"
              className="font-semibold text-forest underline"
            >
              Amla Murabba
            </Link>
            .
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-start gap-2.5 text-sm text-charcoal">
              <Sprout className="w-4.5 h-4.5 text-leaf shrink-0 mt-0.5" />
              <span>Direct farm cultivation in Chittorgarh, Rajasthan</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-charcoal">
              <Sun className="w-4.5 h-4.5 text-mustard-dark shrink-0 mt-0.5" />
              <span>Traditional shade &amp; sun-drying methods</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-charcoal">
              <CheckCircle2 className="w-4.5 h-4.5 text-leaf shrink-0 mt-0.5" />
              <span>Hand-sorted seasonal produce</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-charcoal">
              <CheckCircle2 className="w-4.5 h-4.5 text-leaf shrink-0 mt-0.5" />
              <span>Supporting local agricultural communities</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

