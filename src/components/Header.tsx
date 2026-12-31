"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, Phone, Search, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { desktopNavItems } from "@/config/navigation";
import { trackCallClick } from "@/lib/whatsapp";
import { SearchBar } from "./SearchBar";
import { WhatsAppButton } from "./WhatsAppButton";
import { NavLink } from "./NavLink";
import { MobileNav } from "./MobileNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { translateNavLabel } from "@/i18n/nav";

export function Header() {
  const { locale, t } = useLanguage();
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const announcements = [
    {
      id: "gov-women-led",
      text: t(
        "Rajasthan Government Approved Startup | Proudly Women-Led by Vijaylakshmi Sharma",
        "राजस्थान सरकार द्वारा अनुमोदित स्टार्टअप | विजयलक्ष्मी शर्मा के नेतृत्व में महिला उद्यम"
      ),
      href: "/about",
    },
    {
      id: "traditional",
      text: t(
        "Traditional Homemade Pickles, Amla Murabba & Moringa Powder",
        "पारंपरिक घरेलू अचार, आँवला मुरब्बा एवं सहजन पाउडर"
      ),
      href: "/shop",
    },
    {
      id: "whatsapp",
      text: t(
        "Order & Enquire Directly on WhatsApp (+917597901057)",
        "सीधे व्हाट्सऐप पर ऑर्डर एवं जानकारी प्राप्त करें (+917597901057)"
      ),
      href: "/contact",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [announcements.length]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentAnnouncement = announcements[announcementIdx % announcements.length];

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-cream/95 backdrop-blur-md transition-shadow duration-200 ${scrolled
            ? "border-b border-border shadow-md"
            : "border-b border-border/70 shadow-none"
          }`}
      >
        {/* Top Announcement Bar */}
        <div className="bg-forest text-white text-[11px] sm:text-xs py-1.5 px-3 text-center">
          <Link
            key={currentAnnouncement.id}
            href={currentAnnouncement.href || "/shop"}
            className="inline-flex items-center justify-center gap-1.5 hover:underline underline-offset-4 truncate max-w-full animate-fade-in focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-sm"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-mustard shrink-0" />
            <span className="truncate">{currentAnnouncement.text}</span>
          </Link>
        </div>

        {/* Main Header Row (~64px height on mobile) */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-1.5 sm:gap-4 h-16 lg:h-[72px]">
            {/* Left: Mobile Menu Button + Brand Logo */}
            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial">
              <button
                ref={menuToggleRef}
                type="button"
                onClick={() => {
                  setMobileOpen((prev) => !prev);
                  setMobileSearchOpen(false);
                }}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="lg:hidden min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-full border border-border bg-white text-charcoal hover:text-forest hover:border-forest active:scale-95 transition-all shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
              >
                <Menu className="w-4 h-4" />
              </button>

              <Link
                href="/"
                className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-lg"
              >
                <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-forest/25 bg-cream shadow-xs shrink-0">
                  <Image
                    src="/images/logo.jpg"
                    alt={`${siteConfig.brandName} logo`}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="font-serif text-[clamp(13px,3.7vw,17px)] sm:text-2xl font-bold text-forest tracking-tight block leading-none truncate">
                    {siteConfig.brandName}
                  </span>
                  <span className="hidden sm:block text-[11px] uppercase tracking-widest text-muted mt-0.5 truncate">
                    {t(siteConfig.brandSubtext, "घरेलू एवं पारंपरिक खाद्य उत्पाद")}
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Search Bar */}
            <div className="hidden lg:block flex-1 max-w-md mx-4">
              <SearchBar />
            </div>

            {/* Right: Language Switcher + Phone + Search Toggle (Mobile) + WhatsApp */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <div className="sm:hidden">
                <LanguageSwitcher compact />
              </div>
              <div className="hidden sm:block">
                <LanguageSwitcher />
              </div>

              <a
                href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                onClick={() => trackCallClick("header_desktop")}
                className="hidden xl:inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-forest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md px-1.5 py-1"
              >
                <Phone className="w-4 h-4 text-leaf" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen((prev) => !prev);
                  setMobileOpen(false);
                }}
                aria-label={
                  mobileSearchOpen
                    ? t("Close search", "खोज बंद करें")
                    : t("Search products", "उत्पाद खोजें")
                }
                aria-expanded={mobileSearchOpen}
                className={`lg:hidden min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-full border transition-all active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard ${mobileSearchOpen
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
                  label={t("Order", "ऑर्डर")}
                  location="header_mobile"
                  variant="compact"
                  className="min-h-[36px] px-2.5 gap-1 text-xs font-semibold shadow-xs"
                />
              </div>

              <div className="hidden sm:block">
                <WhatsAppButton
                  label={t("WhatsApp Us", "व्हाट्सऐप करें")}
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

          {/* Desktop Navigation Menu (shared from navigation.ts) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-center gap-5 xl:gap-6 border-t border-border/70 py-2.5"
          >
            {desktopNavItems.map((item) =>
              item.children && item.children.length > 0 ? (
                <div key={item.label} className="relative group">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 py-1.5 text-sm font-medium text-charcoal hover:text-forest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md"
                  >
                    <span>{translateNavLabel(item.label, locale)}</span>
                    <ChevronDown className="w-3.5 h-3.5 motion-safe:transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 motion-safe:transition-all motion-safe:duration-150 absolute left-0 top-full pt-2 z-50 w-58">
                    <div className="rounded-xl bg-white border border-border shadow-lg py-2">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2 text-sm text-charcoal hover:bg-cream hover:text-forest transition-colors"
                        >
                          {translateNavLabel(sub.label, locale)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.href}
                  href={item.href}
                  label={translateNavLabel(item.label, locale)}
                  variant="desktop"
                />
              )
            )}
          </nav>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        toggleButtonRef={menuToggleRef}
      />
    </>
  );
}
