import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const title = `Homemade Pickle Combo Packs | ${siteConfig.brandName}`;
const description =
  "Explore proposed homemade Rajasthani pickle combo packs from Rajasthan Organics—pairing Amla, Raw Mango, Lemon, Mirchi & Turmeric pickles. Enquire on WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pickle-combo-packs" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/pickle-combo-packs`,
    title,
    description,
  },
};

const PROPOSED_COMBOS = [
  {
    name: "Classic Rajasthani Trio Combo",
    items: "Amla Pickle + Raw Mango (Kairi) Pickle + Lemon Pickle",
    suggestedPack: "Proposed: 3 × 500g or 3 × 1kg",
    image: "/images/products/traditional-mango-pickle.jpg",
    message:
      "Hello Rajasthan Organics, I am interested in the proposed Classic Rajasthani Trio Combo (Amla + Raw Mango + Lemon Pickle). Please share available pack sizes and pricing.",
  },
  {
    name: "Amla Wellness Duo",
    items: "Homemade Amla Pickle + Traditional Amla Murabba",
    suggestedPack: "Proposed: 500g Pickle + 1kg Murabba",
    image: "/images/products/homemade-amla-pickle.jpg",
    message:
      "Hello Rajasthan Organics, I am interested in the Amla Duo Combo (Amla Pickle + Amla Murabba). Please share pack options and pricing.",
  },
  {
    name: "Spice & Zest Family Combo",
    items: "Raw Turmeric Pickle + Mirchi Pickle + Raw Mango Pickle",
    suggestedPack: "Proposed: 3 × 500g or 3 × 1kg",
    image: "/images/products/homemade-turmeric-pickle.jpg",
    message:
      "Hello Rajasthan Organics, I am interested in the Spice & Zest Family Combo (Turmeric + Mirchi + Mango Pickle). Please share availability and pricing.",
  },
];

export default function PickleComboPacksPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-14 space-y-10">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Pickle Combo Packs", url: "/pickle-combo-packs" },
        ])}
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          Proposed Assortments · Custom Pricing on WhatsApp
        </p>
        <h1 className="font-serif text-fluid-hero font-bold text-forest mb-3">
          Homemade Pickle Combo Packs
        </h1>
        <p className="text-base text-muted leading-relaxed">
          Combine your favourite Rajasthani pickles, Amla Murabba, and Moringa
          Powder into one parcel. Below are our proposed combo sets—contact us
          on WhatsApp to confirm final pack weights and combo pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROPOSED_COMBOS.map((combo) => (
          <div
            key={combo.name}
            className="rounded-2xl bg-white border border-border overflow-hidden shadow-xs flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full bg-cream">
              <Image
                src={combo.image}
                alt={`${combo.name} — ${siteConfig.brandName}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                placeholder="blur"
                blurDataURL={CREAM_BLUR_DATA_URL}
                className="object-cover object-center"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf mb-1">
                {combo.suggestedPack}
              </span>
              <h2 className="font-serif text-xl font-bold text-forest mb-2">
                {combo.name}
              </h2>
              <p className="text-sm text-muted mb-4 flex-1">{combo.items}</p>
              <WhatsAppButton
                message={combo.message}
                label="Enquire Combo Price on WhatsApp"
                location="combo_packs_page"
                productName={combo.name}
                variant="primary"
                fullWidth
              />
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-2">
        <Link
          href="/shop"
          className="text-sm font-semibold text-forest hover:text-leaf underline"
        >
          Or browse individual jars in Shop All →
        </Link>
      </div>
    </div>
  );
}

