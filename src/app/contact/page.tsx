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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Contact Us", url: "/contact" },
        ])}
      />

      <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left mb-7 sm:mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-leaf mb-1">
          Get in Touch · {siteConfig.contact.address}
        </p>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest mb-2">
          Contact {siteConfig.brandName}
        </h1>
        <p className="text-sm sm:text-base text-muted leading-relaxed">
          Have a question about our 100% Organic pickles, amla murabba, moringa
          powder, or bulk orders? Reach out directly on WhatsApp or send an
          enquiry below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Direct Business Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl sm:rounded-3xl bg-forest text-white p-6 sm:p-7 shadow-sm text-center lg:text-left">
            <h2 className="font-serif text-xl sm:text-2xl font-bold mb-1.5">
              Quickest Way to Order
            </h2>
            <p className="text-xs sm:text-sm text-cream/85 leading-relaxed mb-4">
              Message us on WhatsApp for instant pack sizes, pricing, bulk
              rates, and delivery charges for your pin code.
            </p>
            <WhatsAppButton
              label="Contact Us on WhatsApp"
              location="contact_page_card"
              variant="primary"
              fullWidth
              className="py-3"
            />
          </div>

          <div className="rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-7 space-y-4">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-forest text-center lg:text-left">
              Business Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="flex items-start gap-3">
                <Phone className="w-4.5 h-4.5 text-leaf shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    WhatsApp &amp; Phone
                  </p>
                  <a
                    href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                    className="text-sm font-semibold text-charcoal hover:text-forest"
                  >
                    {siteConfig.whatsapp.displayNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4.5 h-4.5 text-leaf shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-sm font-semibold text-charcoal hover:text-forest break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4.5 h-4.5 text-leaf shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Support Hours
                  </p>
                  <p className="text-sm text-charcoal">
                    {siteConfig.contact.operatingHours}
                  </p>
                </div>
              </div>

              {siteConfig.contact.address && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-4.5 h-4.5 text-leaf shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Location
                    </p>
                    <p className="text-sm text-charcoal">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-8 shadow-xs">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest mb-1.5 text-center lg:text-left">
            Send an Enquiry
          </h2>
          <p className="text-xs sm:text-sm text-muted mb-5 text-center lg:text-left">
            Fill in your details below to start a pre-filled WhatsApp message
            with our team.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

