import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Gift } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CREAM_BLUR_DATA_URL } from "@/lib/image-utils";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const title = `Homemade Pickle Gift Hampers | ${siteConfig.brandName}`;
const description =
  "Explore proposed homemade Rajasthani pickle, amla murabba, and moringa gift hampers for weddings, festivals, and corporate gifting. Enquire on WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gift-hampers" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/gift-hampers`,
    title,
    description,
  },
};

const PROPOSED_HAMPERS = [
  {
    name: "Festive Heritage Hamper",
    description:
      "Proposed assortment: Homemade Amla Pickle + Raw Mango Pickle + Amla Murabba in sealed gift-ready jars.",
    occasion: "Diwali, Rakhi & Family Visits",
    image: "/images/editorial/homemade-collection.jpg",
    message:
      "Hello Rajasthan Organics, I am interested in the Festive Heritage Gift Hamper. Please share custom pricing and pack options.",
  },
  {
    name: "Wedding Return Gift Box",
    description:
      "Proposed assortment: Mini/standard jars of traditional Rajasthani pickles tailored to your guest count.",
    occasion: "Weddings & Family Celebrations",
    image: "/images/products/amla-murabba.jpg",
    message:
      "Hello Rajasthan Organics, I would like to enquire about Wedding Return Gift Pickle Hampers. Please share options and bulk pricing.",
  },
  {
    name: "Farm-to-Home Corporate Box",
    description:
      "Proposed assortment: Farm-grown Moringa Powder + Amla Pickle + Lemon Pickle for corporate and team gifting.",
    occasion: "Corporate & Client Gifting",
    image: "/images/products/moringa-powder.jpg",
    message:
      "Hello Rajasthan Organics, I am interested in Corporate Food Gift Hampers. Please share custom pack sizes and pricing.",
  },
];

export default function GiftHampersPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-14 space-y-10">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Gift Hampers", url: "/gift-hampers" },
        ])}
      />

      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          <Gift className="w-3.5 h-3.5" />
          Proposed Gifting Ideas · Custom Pricing on WhatsApp
        </span>
        <h1 className="font-serif text-fluid-hero font-bold text-forest mb-3">
          Rajasthani Homemade Gift Hampers
        </h1>
        <p className="text-base text-muted leading-relaxed">
          Share traditional taste with family, wedding guests, and colleagues.
          Review our proposed hamper concepts below and message us on WhatsApp
          to finalize jar sizes, quantities, and pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROPOSED_HAMPERS.map((hamper) => (
          <div
            key={hamper.name}
            className="rounded-2xl bg-white border border-border overflow-hidden shadow-xs flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full bg-cream">
              <Image
                src={hamper.image}
                alt={`${hamper.name} — ${siteConfig.brandName}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                placeholder="blur"
                blurDataURL={CREAM_BLUR_DATA_URL}
                className="object-cover object-center"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf mb-1">
                {hamper.occasion}
              </span>
              <h2 className="font-serif text-xl font-bold text-forest mb-2">
                {hamper.name}
              </h2>
              <p className="text-sm text-muted mb-4 flex-1">
                {hamper.description}
              </p>
              <WhatsAppButton
                message={hamper.message}
                label="Enquire Hamper Price on WhatsApp"
                location="gift_hampers_page"
                productName={hamper.name}
                variant="primary"
                fullWidth
              />
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-2">
        <Link
          href="/bulk-orders"
          className="text-sm font-semibold text-forest hover:text-leaf underline"
        >
          Planning a large event? Visit Bulk Orders →
        </Link>
      </div>
    </div>
  );
}

