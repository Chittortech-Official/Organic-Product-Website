"use client";

import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello, I would like to enquire about ${siteConfig.brandName} products.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onClick={() => trackWhatsAppClick({ location: "floating_button" })}
      className="hidden lg:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white px-4 py-3 shadow-lg hover:shadow-xl ring-2 ring-white/85 animate-wa-pulse transition-all duration-200"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium pr-0.5">Chat on WhatsApp</span>
    </a>
  );
}
