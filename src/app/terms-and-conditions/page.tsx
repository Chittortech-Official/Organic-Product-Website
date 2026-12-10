import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${siteConfig.brandName}`,
  description: `Terms and Conditions for ${siteConfig.brandName}.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
        Terms &amp; Conditions
      </h1>
      <p className="text-sm text-muted leading-relaxed">
        Welcome to {siteConfig.brandName}. Product descriptions, available pack
        sizes, and indicative prices displayed on this website are for showcase
        purposes. Final availability, applicable shipping charges, and order
        confirmation are communicated directly via WhatsApp.
      </p>
      <p className="text-sm text-muted leading-relaxed">
        All homemade pickles and spices are prepared in small batches; seasonal
        availability may apply to select varieties.
      </p>
    </div>
  );
}

