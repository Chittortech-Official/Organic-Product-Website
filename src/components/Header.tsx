"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Phone, Search, X, Leaf } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SearchBar } from "./SearchBar";
import { WhatsAppButton } from "./WhatsAppButton";

const PICKLE_LINKS = [
  { label: "All Homemade Pickles", href: "/category/homemade-pickles" },
  { label: "Mango Pickles", href: "/category/mango-pickles" },
  { label: "Amla Pickles", href: "/category/amla-products" },
  { label: "Lemon Pickles", href: "/category/lemon-pickles" },
  { label: "Turmeric Pickles", href: "/category/turmeric-pickles" },
  { label: "Green Chilli Pickles", href: "/category/green-chilli-pickles" },
  { label: "Mixed Vegetable Pickles", href: "/category/mixed-vegetable-pickles" },
];

const SPICE_LINKS = [
  { label: "All Spices & Masalas", href: "/category/spices-and-masalas" },
  { label: "Traditional Spices", href: "/category/traditional-spices" },
  { label: "Homemade Masalas", href: "/category/masalas" },
  { label: "Homemade Turmeric Powder", href: "/product/homemade-turmeric-powder" },
  { label: "Homemade Red Chilli Powder", href: "/product/homemade-red-chilli-powder" },
  { label: "Traditional Spice Mix", href: "/product/traditional-spice-mix" },
];

export function Header() {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % siteConfig.announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentAnnouncement = siteConfig.announcements[announcementIdx];

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-border/80 shadow-[0_1px_12px_rgba(27,67,50,0.04)]">
      {/* Top Announcement Bar */}
      <div className="bg-forest text-white text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 text-center">
        <Link
          key={currentAnnouncement.id}
          href={currentAnnouncement.href || "/shop"}
          className="inline-flex items-center justify-center gap-1.5 hover:underline underline-offset-4 truncate max-w-full animate-fade-in"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-mustard shrink-0" />
          <span className="truncate">{currentAnnouncement.text}</span>
        </Link>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2.5 sm:gap-4 py-2.5 sm:py-3.5">
          {/* Left: Mobile Menu Button + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 lg:flex-initial">
            <button
              type="button"
              onClick={() => {
                setMobileOpen((prev) => !prev);
                setMobileSearchOpen(false);
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-white text-charcoal hover:text-forest active:scale-95 transition-all shrink-0"
            >
              {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>

            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 min-w-0 group"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-forest text-white flex items-center justify-center shadow-xs group-hover:bg-leaf transition-colors shrink-0">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <span className="font-serif text-[17px] sm:text-2xl font-bold text-forest tracking-tight block leading-none truncate">
                  {siteConfig.brandName}
                </span>
                <span className="hidden sm:block text-[11px] uppercase tracking-widest text-muted mt-0.5 truncate">
                  {siteConfig.brandSubtext}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden lg:block flex-1 max-w-md mx-4">
            <SearchBar />
          </div>

          {/* Right Contact + Search Toggle (Mobile) + WhatsApp */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-forest transition-colors"
            >
              <Phone className="w-4 h-4 text-leaf" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            {/* Mobile Search Toggle */}
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((prev) => !prev);
                setMobileOpen(false);
              }}
              aria-label="Toggle product search"
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all active:scale-95 ${
                mobileSearchOpen
                  ? "border-forest bg-forest text-white"
                  : "border-border bg-white text-charcoal hover:text-forest"
              }`}
            >
              {mobileSearchOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </button>

            <div className="sm:hidden">
              <WhatsAppButton
                label="Order"
                location="header_mobile"
                variant="compact"
                className="px-3 py-2 text-xs shadow-xs"
              />
            </div>

            <div className="hidden sm:block">
              <WhatsAppButton
                label="WhatsApp Us"
                location="header"
                variant="header"
              />
            </div>
          </div>
        </div>

        {/* Mobile Expandable Search Bar */}
        {mobileSearchOpen && (
          <div className="pb-3 lg:hidden animate-slide-down">
            <SearchBar onNavigate={() => setMobileSearchOpen(false)} />
          </div>
        )}

        {/* Desktop Navigation Menu (10 items) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-6 border-t border-border/70 py-2.5 text-sm font-medium text-charcoal"
        >
          <Link href="/" className="hover:text-forest transition-colors py-1">
            Home
          </Link>
          <Link href="/shop" className="hover:text-forest transition-colors py-1">
            Shop All
          </Link>

          {/* Pickles Dropdown */}
          <div className="relative group">
            <Link
              href="/category/homemade-pickles"
              className="inline-flex items-center gap-1 hover:text-forest transition-colors py-1"
            >
              <span>Pickles</span>
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute left-0 top-full pt-2 z-50 w-56">
              <div className="rounded-xl bg-white border border-border shadow-lg py-2">
                {PICKLE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-charcoal hover:bg-cream hover:text-forest transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/category/amla-products"
            className="hover:text-forest transition-colors py-1"
          >
            Amla Products
          </Link>

          {/* Spices & Masalas Dropdown */}
          <div className="relative group">
            <Link
              href="/category/spices-and-masalas"
              className="inline-flex items-center gap-1 hover:text-forest transition-colors py-1"
            >
              <span>Spices &amp; Masalas</span>
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute left-0 top-full pt-2 z-50 w-60">
              <div className="rounded-xl bg-white border border-border shadow-lg py-2">
                {SPICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-charcoal hover:bg-cream hover:text-forest transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/category/traditional-homemade-products"
            className="hover:text-forest transition-colors py-1"
          >
            Traditional Products
          </Link>
          <Link
            href="/shop?filter=bestsellers"
            className="hover:text-forest transition-colors py-1"
          >
            Bestsellers
          </Link>
          <Link
            href="/shop?filter=offers"
            className="hover:text-forest transition-colors py-1"
          >
            Offers
          </Link>
          <Link href="/about" className="hover:text-forest transition-colors py-1">
            About Us
          </Link>
          <Link
            href="/contact"
            className="hover:text-forest transition-colors py-1"
          >
            Contact Us
          </Link>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white shadow-xl max-h-[78vh] overflow-y-auto animate-slide-down">
          <nav
            aria-label="Mobile navigation"
            className="px-4 py-4 space-y-1 text-sm font-medium"
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
            >
              Home
            </Link>
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
            >
              Shop All
            </Link>

            {/* Mobile Pickles */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSubmenu(mobileSubmenu === "pickles" ? null : "pickles")
                }
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
              >
                <span>Pickles</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileSubmenu === "pickles" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSubmenu === "pickles" && (
                <div className="pl-4 space-y-1 py-1 animate-fade-in">
                  {PICKLE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-3 rounded-lg text-muted hover:text-forest hover:bg-cream/60"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/category/amla-products"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
            >
              Amla Products
            </Link>

            {/* Mobile Spices */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSubmenu(mobileSubmenu === "spices" ? null : "spices")
                }
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
              >
                <span>Spices &amp; Masalas</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileSubmenu === "spices" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSubmenu === "spices" && (
                <div className="pl-4 space-y-1 py-1 animate-fade-in">
                  {SPICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-3 rounded-lg text-muted hover:text-forest hover:bg-cream/60"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/category/traditional-homemade-products"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
            >
              Traditional Products
            </Link>
            <Link
              href="/shop?filter=bestsellers"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
            >
              Bestsellers
            </Link>
            <Link
              href="/shop?filter=offers"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
            >
              Offers
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl hover:bg-cream text-charcoal"
            >
              Contact Us
            </Link>

            <div className="pt-3 mt-2 border-t border-border flex flex-col gap-2.5">
              <a
                href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 px-3 py-2 text-charcoal"
              >
                <Phone className="w-4 h-4 text-leaf" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <WhatsAppButton
                label="Chat on WhatsApp"
                location="mobile_menu"
                fullWidth
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
