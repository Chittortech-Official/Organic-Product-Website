import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema, getFAQPageSchema } from "@/lib/seo";

const title = `Frequently Asked Questions | ${siteConfig.brandName}`;
const description =
  "Find answers about WhatsApp ordering, pack sizes, delivery charges, 7–15 day timelines, pickle storage, and bulk orders at Rajasthan Organics.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faqs" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/faqs`,
    title,
    description,
  },
};

const ALL_FAQS = [
  {
    question: "How do I order products from Rajasthan Organics?",
    answer:
      "Browse our products, select your preferred packaging size, and click Order on WhatsApp. Share your delivery address and PIN code on WhatsApp (+91 7597901057) to confirm availability, delivery charges, and payment.",
  },
  {
    question: "Are delivery charges included in the displayed prices?",
    answer:
      "No. Delivery charges are extra and depend on your delivery PIN code, parcel weight, and destination. Our team shares the exact shipping charge on WhatsApp before confirming dispatch.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Estimated delivery is generally within 7 days for standard locations and up to 15 days for remote or distant locations, depending on courier service and logistical conditions.",
  },
  {
    question: "What is your Return & Refund Policy for food products?",
    answer:
      "Once delivered and accepted, food items are generally non-returnable for change of mind. If a product arrives genuinely damaged, defective, or incorrect, contact support promptly. After verification, approved cases may receive a refund of up to 50% of the product amount (subject to applicable Indian consumer laws).",
  },
  {
    question: "How should I store homemade pickles at home?",
    answer:
      "Keep jars tightly closed in a cool, dry cupboard away from direct sunlight and stove steam, and always use a completely clean, dry spoon when serving.",
  },
  {
    question: "Do you supply bulk orders above 2kg or wholesale quantities?",
    answer:
      "Yes! Larger packets and bulk supplies are available on request for events, families, grocery stores, and restaurants. Visit our Bulk Orders or Wholesale page to enquire on WhatsApp.",
  },
  {
    question: "Where are Rajasthan Organics products prepared?",
    answer:
      "We operate from Chittorgarh, Rajasthan, India, with our own agricultural farm where we grow moringa and prepare small-batch homemade pickles and amla products.",
  },
];

export default function FaqsPage() {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-14 space-y-10">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "FAQs", url: "/faqs" },
        ])}
      />
      <JsonLd data={getFAQPageSchema(ALL_FAQS)} />

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-1.5">
          Help Center
        </p>
        <h1 className="font-serif text-fluid-hero font-bold text-forest mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-base text-muted">
          Quick answers on WhatsApp ordering, packaging sizes, shipping
          charges, storage, and bulk enquiries.
        </p>
      </div>

      <div className="rounded-3xl bg-white border border-border divide-y divide-border/80 shadow-xs">
        {ALL_FAQS.map((faq) => (
          <div key={faq.question} className="p-5 sm:p-7">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-forest mb-2">
              {faq.question}
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-cream-dark/75 border border-border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-forest">
            Still have a question?
          </h2>
          <p className="text-sm text-muted mt-1">
            Read our{" "}
            <Link
              href="/shipping-information"
              className="underline font-medium text-forest"
            >
              Shipping &amp; Return Policy
            </Link>{" "}
            or message us directly on WhatsApp.
          </p>
        </div>
        <WhatsAppButton
          label="Ask on WhatsApp"
          location="faqs_page"
          variant="primary"
          className="shrink-0"
        />
      </div>
    </div>
  );
}

