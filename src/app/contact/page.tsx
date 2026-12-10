import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.brandName}`,
  description:
    "Contact Rajasthan Organics on WhatsApp, phone, or email for homemade pickles, traditional spices, product availability, and ordering details.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Contact Us", url: "/contact" },
        ])}
      />

      <div className="max-w-2xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          Get in Touch
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-3">
          Contact {siteConfig.brandName}
        </h1>
        <p className="text-base text-muted leading-relaxed">
          Have a question about our homemade pickles, spice packs, or bulk
          enquiries? Reach out directly on WhatsApp or use the enquiry form
          below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Business Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-forest text-white p-7 shadow-sm">
            <h2 className="font-serif text-2xl font-bold mb-2">
              Quickest Way to Order
            </h2>
            <p className="text-sm text-cream/85 leading-relaxed mb-5">
              Connect with us on WhatsApp for instant product details, jar
              sizes, pricing, and delivery coordination.
            </p>
            <WhatsAppButton
              label="Contact Us on WhatsApp"
              location="contact_page_card"
              variant="primary"
              fullWidth
              className="py-3"
            />
          </div>

          <div className="rounded-3xl bg-white border border-border p-7 space-y-5">
            <h2 className="font-serif text-xl font-bold text-forest">
              Business Information
            </h2>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  WhatsApp &amp; Phone
                </p>
                <a
                  href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="text-sm font-medium text-charcoal hover:text-forest"
                >
                  {siteConfig.whatsapp.displayNumber}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Email Address
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm font-medium text-charcoal hover:text-forest"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Support Hours
                </p>
                <p className="text-sm text-charcoal">
                  {siteConfig.contact.operatingHours}
                </p>
              </div>
            </div>

            {siteConfig.contact.address && (
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Business Address
                  </p>
                  <p className="text-sm text-charcoal">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-border p-7 sm:p-9 shadow-xs">
          <h2 className="font-serif text-2xl font-bold text-forest mb-2">
            Send an Enquiry
          </h2>
          <p className="text-sm text-muted mb-6">
            Fill in your details below and click &ldquo;Send Enquiry via
            WhatsApp&rdquo; to start a conversation with us.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

