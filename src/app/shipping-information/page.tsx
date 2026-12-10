import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: `Shipping Information | ${siteConfig.brandName}`,
  description: `Shipping and delivery enquiry information for ${siteConfig.brandName}.`,
  alternates: { canonical: "/shipping-information" },
};

export default function ShippingInfoPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
        Shipping Information
      </h1>
      <p className="text-sm text-muted leading-relaxed">
        All orders are coordinated directly through WhatsApp so we can confirm
        stock, pack securely, and share exact dispatch timelines and delivery
        charges for your pin code.
      </p>
      <p className="text-sm text-muted leading-relaxed">
        Pickles and spices are packed in sealed food-grade containers to help
        prevent leakage during transit.
      </p>
      <WhatsAppButton
        label="Check Delivery for Your Pin Code"
        location="shipping_page"
      />
    </div>
  );
}

