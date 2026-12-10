import Link from "next/link";
import { Leaf, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function Footer() {
  return (
    <footer className="bg-forest-deep text-cream/90 border-t border-forest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-22 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-leaf text-white flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-white">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-sm text-cream/75 leading-relaxed mb-5">
              {siteConfig.tagline} Explore our range of homemade pickles,
              traditional Indian spices, and natural food products.
            </p>
            <WhatsAppButton
              label="Order on WhatsApp"
              location="footer"
              variant="primary"
            />
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/category/homemade-pickles"
                  className="hover:text-white transition-colors"
                >
                  Homemade Pickles
                </Link>
              </li>
              <li>
                <Link
                  href="/category/amla-products"
                  className="hover:text-white transition-colors"
                >
                  Amla Products
                </Link>
              </li>
              <li>
                <Link
                  href="/category/mango-pickles"
                  className="hover:text-white transition-colors"
                >
                  Mango Pickles
                </Link>
              </li>
              <li>
                <Link
                  href="/category/spices-and-masalas"
                  className="hover:text-white transition-colors"
                >
                  Spices &amp; Masalas
                </Link>
              </li>
              <li>
                <Link
                  href="/category/special-collections"
                  className="hover:text-white transition-colors"
                >
                  Special Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Policies */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4">
              Information &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Food Journal &amp; Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping-information"
                  className="hover:text-white transition-colors"
                >
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link
                  href="/return-policy"
                  className="hover:text-white transition-colors"
                >
                  Return Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4">
              Connect With Us
            </h3>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-mustard shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-cream/60">
                    WhatsApp &amp; Phone
                  </span>
                  <a
                    href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.whatsapp.displayNumber}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-mustard shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-cream/60">Email</span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-5">
              <span className="block text-xs text-cream/60 mb-2">
                Follow Us
              </span>
              <div className="flex items-center gap-3 text-xs font-medium">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-cream/25 px-3 py-1.5 hover:bg-white hover:text-forest-deep transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-cream/25 px-3 py-1.5 hover:bg-white hover:text-forest-deep transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-cream/25 px-3 py-1.5 hover:bg-white hover:text-forest-deep transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/60">
          <p>
            © 2026 {siteConfig.brandName}. All rights
            reserved.
          </p>
          <p>
            Product showcase &amp; direct WhatsApp ordering — No online payment
            required on site.
          </p>
        </div>
      </div>
    </footer>
  );
}

