import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const waHref = buildWhatsAppUrl(siteConfig.whatsapp.defaultMessage);
  const hasSocial = Boolean(
    siteConfig.social.instagram ||
      siteConfig.social.facebook ||
      siteConfig.social.youtube
  );

  return (
    <footer className="bg-forest-deep text-cream/90 border-t border-forest">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-24 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 text-center lg:text-left">
          {/* Column 1: Brand */}
          <div className="col-span-2 lg:col-span-1 pb-5 border-b border-white/15 lg:border-b-0 lg:pb-0 flex flex-col items-center lg:items-start">
            <Link
              href="/"
              className="inline-flex items-center gap-2 mb-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-lg"
            >
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/25 bg-cream shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt={`${siteConfig.brandName} logo`}
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <span className="font-serif text-xl font-bold text-white">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-cream/80 leading-relaxed max-w-sm">
              {siteConfig.tagline} Homemade pickles, traditional Indian spices,
              and natural food products.
            </p>
            {siteConfig.fssaiNumber && (
              <p className="mt-2.5 text-xs font-medium text-mustard-soft">
                FSSAI Reg. No.: {siteConfig.fssaiNumber}
              </p>
            )}
          </div>

          {/* Column 2: Shop Links */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="font-serif text-base font-semibold text-white mb-2">
              Shop
            </h3>
            <ul className="space-y-0.5 text-xs sm:text-sm text-cream/80 w-full">
              <li>
                <Link
                  href="/shop"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  href="/category/homemade-pickles"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Homemade Pickles
                </Link>
              </li>
              <li>
                <Link
                  href="/category/amla-products"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Amla Products
                </Link>
              </li>
              <li>
                <Link
                  href="/product/amla-murabba"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Amla Murabba
                </Link>
              </li>
              <li>
                <Link
                  href="/product/moringa-powder"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Moringa Powder
                </Link>
              </li>
              <li>
                <Link
                  href="/pickle-combo-packs"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Combo Packs &amp; Hampers
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-orders"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Bulk &amp; Wholesale
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Help & Policies */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="font-serif text-base font-semibold text-white mb-2">
              Explore &amp; Policies
            </h3>
            <ul className="space-y-0.5 text-xs sm:text-sm text-cream/80 w-full">
              <li>
                <Link
                  href="/our-farm"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Our Farm
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Food Journal
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping-information"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Shipping &amp; Return Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/homemade-pickles-chittorgarh"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Chittorgarh Local
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="flex items-center justify-center lg:justify-start min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="col-span-2 lg:col-span-1 pt-5 border-t border-white/15 lg:border-t-0 lg:pt-0 flex flex-col items-center lg:items-start">
            <h3 className="font-serif text-base font-semibold text-white mb-2">
              Contact{hasSocial ? " & Social" : ""}
            </h3>
            <ul className="space-y-0.5 text-xs sm:text-sm text-cream/85 mb-3">
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center lg:justify-start gap-2 min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  <Phone className="w-4 h-4 text-mustard shrink-0" />
                  <span>{siteConfig.whatsapp.displayNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center justify-center lg:justify-start gap-2 min-h-[40px] hover:text-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                >
                  <Mail className="w-4 h-4 text-mustard shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>

            {hasSocial && (
              <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1">
                {siteConfig.social.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Rajasthan Organics on Instagram"
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-mustard hover:text-forest-deep hover:border-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                )}
                {siteConfig.social.facebook && (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Rajasthan Organics on Facebook"
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-mustard hover:text-forest-deep hover:border-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                )}
                {siteConfig.social.youtube && (
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Subscribe to Rajasthan Organics on YouTube"
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-mustard hover:text-forest-deep hover:border-mustard transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
                      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                      <path d="m10 15 5-3-5-3v6Z" />
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ChittorTech Parent Company & Group Brand Strip */}
        <div className="mt-8 rounded-2xl bg-white/5 border border-white/12 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-left">
          <div className="flex items-start gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-cream border border-white/15 shrink-0">
              <Image
                src="/images/logo.jpg"
                alt={`${siteConfig.brandName} logo`}
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {siteConfig.brandName} —{" "}
                <span className="text-mustard-soft">
                  A Subsidiary of ChittorTech
                </span>
              </p>
              <p className="text-xs text-cream/75 leading-relaxed mt-0.5 max-w-xl">
                Bringing Traditional Rajasthani Homemade Foods &amp; Farm
                Produce from Chittorgarh. ChittorTech — Parent Company
                (Technology | Innovation | Business Development).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
            <span className="text-xs text-cream/75">
              Other Group Brand:{" "}
              <strong className="text-white">Visit Chittorgarh</strong>{" "}
              <span className="text-cream/65">(Heritage Tourism)</span>
            </span>
            <span className="rounded-lg bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-semibold text-white">
              ChittorTech
            </span>
            <a
              href="https://www.visitchittorgarh.in"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white/10 hover:bg-mustard hover:text-forest-deep border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
            >
              Visit Chittorgarh
            </a>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/70 text-center sm:text-left">
          <p>© 2026 {siteConfig.brandName}. All rights reserved.</p>
          <p>
            Product showcase &amp; direct WhatsApp ordering, no online payment
            required on site.
          </p>
        </div>
      </div>
    </footer>
  );
}
