import type { Metadata } from "next";
import Link from "next/link";
import { Handshake, MapPin, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppEnquiryForm } from "@/components/WhatsAppEnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const title = `Distributor & Retailer Partnership | ${siteConfig.brandName}`;
const description =
  "Partner with Rajasthan Organics as a retailer, reseller, or regional distributor for homemade Rajasthani pickles, amla murabba, and moringa powder.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/distributor-partnership" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/distributor-partnership`,
    title,
    description,
  },
};

export default function DistributorPartnershipPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-14">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          {
            name: "Distributor Partnership",
            url: "/distributor-partnership",
          },
        ])}
      />

      <div className="max-w-3xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          Grow Together · {siteConfig.contact.address}
        </p>
        <h1 className="font-serif text-fluid-hero font-bold text-forest mb-3">
          Distributor &amp; Retailer Partnership
        </h1>
        <p className="text-base text-muted leading-relaxed">
          We welcome enquiries from regional distributors, retail store owners,
          and natural-food resellers interested in carrying {siteConfig.brandName}{" "}
          products in their city.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <Handshake className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Direct Farm-to-Market Brand
              </h2>
              <p className="text-sm text-muted mt-1">
                Connect directly with our Chittorgarh team for batch
                availability, packing options, and regional supply discussions.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Rajasthan &amp; Pan-India Enquiries
              </h2>
              <p className="text-sm text-muted mt-1">
                Share your city, store network, and product interest on WhatsApp
                so we can discuss feasibility and dispatch logistics.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Transparent Communication
              </h2>
              <p className="text-sm text-muted mt-1">
                Learn more about{" "}
                <Link href="/our-farm" className="underline text-forest font-medium">
                  Our Farm
                </Link>{" "}
                and{" "}
                <Link
                  href="/quality-and-preparation"
                  className="underline text-forest font-medium"
                >
                  Quality &amp; Preparation
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-border p-6 sm:p-8 shadow-xs">
          <h2 className="font-serif text-2xl font-bold text-forest mb-1.5">
            Partner With Us on WhatsApp
          </h2>
          <p className="text-sm text-muted mb-5">
            Submit your business profile below to start a structured WhatsApp
            conversation.
          </p>
          <WhatsAppEnquiryForm mode="distributor" />
        </div>
      </div>
    </div>
  );
}

