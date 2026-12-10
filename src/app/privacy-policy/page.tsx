import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.brandName}`,
  description: `Privacy Policy for ${siteConfig.brandName}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
        Privacy Policy
      </h1>
      <p className="text-sm text-muted leading-relaxed">
        {siteConfig.brandName} operates this website as a product showcase. We do
        not require customer accounts, logins, or online payments on this site.
      </p>
      <p className="text-sm text-muted leading-relaxed">
        When you click a WhatsApp button or submit the enquiry form, you are
        redirected to WhatsApp to communicate directly with our team. Any
        information you share in that conversation is used solely to answer your
        product enquiry and coordinate your order.
      </p>
      <p className="text-sm text-muted leading-relaxed">
        For questions regarding this policy, please contact us at{" "}
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="text-forest underline"
        >
          {siteConfig.contact.email}
        </a>
        .
      </p>
    </div>
  );
}

