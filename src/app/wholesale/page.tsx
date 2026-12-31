import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Store, UtensilsCrossed } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppEnquiryForm } from "@/components/WhatsAppEnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const title = `Wholesale Pickle Supplier Rajasthan | ${siteConfig.brandName}`;
const description =
  "Enquire with Rajasthan Organics for wholesale homemade pickles, amla murabba, and moringa powder for grocery stores, restaurants, and retailers via WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/wholesale" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/wholesale`,
    title,
    description,
  },
};

export default function WholesalePage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-14">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Wholesale", url: "/wholesale" },
        ])}
      />

      <div className="max-w-3xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          B2B Wholesale Supply · Chittorgarh, Rajasthan
        </p>
        <h1 className="font-serif text-fluid-hero font-bold text-forest mb-3">
          Wholesale Homemade Pickles &amp; Amla Products
        </h1>
        <p className="text-base text-muted leading-relaxed">
          {siteConfig.brandName} supplies small-batch homemade pickles, Amla
          Murabba, and farm-grown Moringa Powder to grocery stores, organic food
          shops, restaurants, caterers, and corporate gifting buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <Store className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Grocery &amp; Natural Food Stores
              </h2>
              <p className="text-sm text-muted mt-1">
                Stock customer favourites including Amla Pickle, Raw Mango
                (Kairi) Pickle, Lemon Pickle, Mirchi Pickle, and Moringa Powder.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <UtensilsCrossed className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Hotels, Restaurants &amp; Catering
              </h2>
              <p className="text-sm text-muted mt-1">
                Enquire directly for larger 5kg+ packs tailored to commercial
                kitchens and Rajasthani thali dining.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <Building2 className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Looking for Distributorship?
              </h2>
              <p className="text-sm text-muted mt-1">
                Visit our{" "}
                <Link
                  href="/distributor-partnership"
                  className="underline text-forest font-medium"
                >
                  Distributor Partnership page
                </Link>{" "}
                for city/regional enquiries.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-border p-6 sm:p-8 shadow-xs">
          <h2 className="font-serif text-2xl font-bold text-forest mb-1.5">
            Wholesale WhatsApp Enquiry
          </h2>
          <p className="text-sm text-muted mb-5">
            Share your business details and estimated quantities to connect with
            us directly on WhatsApp.
          </p>
          <WhatsAppEnquiryForm mode="wholesale" />
        </div>
      </div>
    </div>
  );
}

