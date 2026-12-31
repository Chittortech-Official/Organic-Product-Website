"use client";

import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const href = buildWhatsAppUrl(
    t(
      `Hello, I would like to enquire about ${siteConfig.brandName} products.`,
      `नमस्ते, मैं ${siteConfig.brandName} के उत्पादों के बारे में जानकारी लेना चाहता/चाहती हूँ।`
    )
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("Chat with us on WhatsApp", "व्हाट्सऐप पर चैट करें")}
      onClick={() => trackWhatsAppClick({ location: "floating_button" })}
      className="hidden lg:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white px-4 py-3 shadow-lg hover:shadow-xl ring-2 ring-white/85 animate-wa-pulse transition-all duration-200"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium pr-0.5">
        {t("Chat on WhatsApp", "व्हाट्सऐप पर चैट करें")}
      </span>
    </a>
  );
}
