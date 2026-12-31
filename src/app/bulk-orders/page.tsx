import type { Metadata } from "next";
import Link from "next/link";
import { PackageCheck, Users, Utensils } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppEnquiryForm } from "@/components/WhatsAppEnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const title = `Bulk Pickle Orders & Large Packs | ${siteConfig.brandName}`;
const description =
  "Order homemade Rajasthani pickles, amla murabba, and moringa powder in bulk packs above 2kg for families, weddings, and events via WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/bulk-orders" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/bulk-orders`,
    title,
    description,
  },
};

export default function BulkOrdersPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-14">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Bulk Orders", url: "/bulk-orders" },
        ])}
      />

      <div className="max-w-3xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          Bulk &amp; Event Supply
        </p>
        <h1 className="font-serif text-fluid-hero font-bold text-forest mb-3">
          Bulk Orders for Families, Events &amp; Organizations
        </h1>
        <p className="text-base text-muted leading-relaxed">
          Need larger packets above 2kg or 5kg for joint families, weddings,
          community events, or corporate occasions? Send your requirements
          directly on WhatsApp for custom batch availability and pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <PackageCheck className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Larger Pack Sizes on Request
              </h2>
              <p className="text-sm text-muted mt-1">
                In addition to standard 500g, 1kg, 2kg, and 5kg packs, we prepare
                larger bulk quantities based on order schedule.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <Users className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Weddings, Events &amp; Gifting
              </h2>
              <p className="text-sm text-muted mt-1">
                Looking for{" "}
                <Link href="/gift-hampers" className="underline text-forest font-medium">
                  pickle gift hampers
                </Link>{" "}
                or{" "}
                <Link href="/pickle-combo-packs" className="underline text-forest font-medium">
                  combo packs
                </Link>
                ? Share your event date early so we can plan fresh batches.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-border p-5 flex items-start gap-3.5">
            <Utensils className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg font-bold text-forest">
                Direct B2B &amp; Wholesale
              </h2>
              <p className="text-sm text-muted mt-1">
                For retail stores and restaurants, visit our{" "}
                <Link href="/wholesale" className="underline text-forest font-medium">
                  Wholesale page
                </Link>{" "}
                for store-level supply enquiries.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-border p-6 sm:p-8 shadow-xs">
          <h2 className="font-serif text-2xl font-bold text-forest mb-1.5">
            Bulk Order WhatsApp Enquiry
          </h2>
          <p className="text-sm text-muted mb-5">
            Fill in your product and quantity details to open a pre-filled
            WhatsApp enquiry with our team.
          </p>
          <WhatsAppEnquiryForm mode="bulk" />
        </div>
      </div>
    </div>
  );
}

