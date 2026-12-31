"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Package, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function MobileBottomBar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const waHref = buildWhatsAppUrl(
    t(
      siteConfig.whatsapp.defaultMessage,
      "नमस्ते, मैं राजस्थान ऑर्गेनिक्स के उत्पादों के बारे में जानकारी लेना चाहता/चाहती हूँ।"
    )
  );
  const bulkWaHref = buildWhatsAppUrl(
    t(
      "Hello Rajasthan Organics, I would like to enquire about bulk orders or custom product details.",
      "नमस्ते राजस्थान ऑर्गेनिक्स, मैं थोक ऑर्डर या उत्पादों की जानकारी के बारे में पूछना चाहता/चाहती हूँ।"
    )
  );

  return (
    <nav
      aria-label="Mobile quick actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border shadow-[0_-4px_20px_rgba(27,67,50,0.08)] px-3 py-2"
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto items-center">
        {/* 1. Shop All */}
        <Link
          href="/shop"
          className={`flex flex-col items-center justify-center gap-0.5 min-h-[46px] rounded-xl text-[11px] font-semibold transition-colors ${
            pathname === "/shop"
              ? "bg-leaf-soft text-forest"
              : "text-charcoal hover:bg-cream"
          }`}
        >
          <ShoppingBag className="w-4.5 h-4.5 text-forest" />
          <span>{t("Shop All", "सभी उत्पाद")}</span>
        </Link>

        {/* 2. Highlighted Center WhatsApp Order */}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick({ location: "mobile_bottom_bar" })}
          className="flex items-center justify-center gap-1.5 min-h-[46px] rounded-xl bg-whatsapp hover:bg-whatsapp-hover active:scale-[0.98] text-white text-xs font-semibold shadow-sm transition-all px-2"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>{t("WhatsApp", "व्हाट्सऐप")}</span>
        </a>

        {/* 3. Bulk / Custom WhatsApp Enquiry */}
        <a
          href={bulkWaHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackWhatsAppClick({ location: "mobile_bottom_bar_bulk_enquiry" })
          }
          className="flex flex-col items-center justify-center gap-0.5 min-h-[46px] rounded-xl text-[11px] font-semibold text-charcoal hover:bg-cream transition-colors"
        >
          <Package className="w-4.5 h-4.5 text-forest" />
          <span>{t("Bulk Enquire", "थोक पूछताछ")}</span>
        </a>
      </div>
    </nav>
  );
}

