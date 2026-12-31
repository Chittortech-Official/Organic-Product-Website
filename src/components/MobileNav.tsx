"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { mobileNavGroups } from "@/config/navigation";
import { trackCallClick } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { translateNavLabel } from "@/i18n/nav";
import { NavLink } from "./NavLink";
import { WhatsAppButton } from "./WhatsAppButton";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  toggleButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileNav({ open, onClose, toggleButtonRef }: MobileNavProps) {
  const { locale, t } = useLanguage();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const wasOpenRef = useRef(false);

  // Body scroll lock + focus management + Escape key + Focus trap
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      // Focus close button on open
      const focusTimer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);

      function handleKeyDown(e: KeyboardEvent) {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
          return;
        }

        if (e.key === "Tab" && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;

          const first = focusables[0];
          const last = focusables[focusables.length - 1];

          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }

      document.addEventListener("keydown", handleKeyDown);
      return () => {
        clearTimeout(focusTimer);
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleButtonRef.current?.focus();
    }
  }, [open, onClose, toggleButtonRef]);

  return (
    <div
      id="mobile-nav-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      aria-hidden={!open}
      className={`fixed inset-0 z-50 lg:hidden ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-forest-deep/45 backdrop-blur-xs motion-safe:transition-opacity motion-safe:duration-300 ease-out ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Slide-in Drawer from Right */}
      <div
        ref={drawerRef}
        className={`fixed top-0 right-0 bottom-0 w-full max-w-[340px] bg-white shadow-2xl flex flex-col motion-safe:transition-transform motion-safe:duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-border bg-cream/70">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-lg"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-forest/25 bg-cream shrink-0">
              <Image
                src="/images/logo.jpg"
                alt={`${siteConfig.brandName} logo`}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <span className="font-serif text-lg font-bold text-forest block leading-tight truncate">
                {siteConfig.brandName}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted block truncate">
                {t(siteConfig.brandSubtext, "घरेलू एवं पारंपरिक खाद्य उत्पाद")}
              </span>
            </div>
          </Link>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-border bg-white text-charcoal hover:text-forest hover:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Grouped Links */}
        <nav
          aria-label="Mobile menu links"
          className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6"
        >
          {mobileNavGroups.map((group) => (
            <div key={group.heading}>
              <p className="px-3.5 text-[11px] font-bold uppercase tracking-widest text-leaf mb-1.5">
                {translateNavLabel(group.heading, locale)}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  if (item.children && item.children.length > 0) {
                    const isExpanded = expandedGroup === item.label;
                    return (
                      <div key={item.label}>
                        <div className="flex items-center">
                          <div className="flex-1 min-w-0">
                            <NavLink
                              href={item.href}
                              label={translateNavLabel(item.label, locale)}
                              icon={item.icon}
                              variant="mobile"
                              onClick={onClose}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedGroup(isExpanded ? null : item.label)
                            }
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={isExpanded}
                            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-muted hover:text-forest hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                          >
                            <ChevronDown
                              className={`w-4 h-4 motion-safe:transition-transform motion-safe:duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>
                        {isExpanded && (
                          <div className="pl-9 pr-2 py-1 space-y-0.5 animate-fade-in">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={onClose}
                                className="flex items-center min-h-[44px] px-3 rounded-lg text-sm text-muted hover:text-forest hover:bg-cream/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.href}
                      href={item.href}
                      label={item.label}
                      icon={item.icon}
                      variant="mobile"
                      onClick={onClose}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Pinned Bottom WhatsApp CTA */}
        <div className="p-4 border-t border-border bg-cream/60 space-y-2.5">
          <a
            href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
            onClick={() => trackCallClick("mobile_drawer")}
            className="flex items-center justify-center gap-2 min-h-[44px] rounded-full border border-border bg-white text-sm font-medium text-charcoal hover:text-forest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard"
          >
            <Phone className="w-4 h-4 text-leaf" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
          <WhatsAppButton
            label="Order on WhatsApp"
            location="mobile_drawer"
            fullWidth
            className="min-h-[48px] text-sm font-semibold"
          />
        </div>
      </div>
    </div>
  );
}

