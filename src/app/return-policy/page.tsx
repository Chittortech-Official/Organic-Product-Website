import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: `Return Policy | ${siteConfig.brandName}`,
  description: `Return and replacement policy for ${siteConfig.brandName}.`,
  alternates: { canonical: "/return-policy" },
};

export default function ReturnPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
        Return &amp; Replacement Policy
      </h1>
      <p className="text-sm text-muted leading-relaxed">
        Because food items are perishable and sealed for hygiene, opened jars or
        packs cannot be returned. However, if a package arrives damaged or
        leaking during transit, please message us on WhatsApp within 24 hours of
        delivery with clear photos so our team can assist you.
      </p>
      <WhatsAppButton
        label="Contact Support on WhatsApp"
        location="return_policy_page"
        variant="outline"
      />
    </div>
  );
}

