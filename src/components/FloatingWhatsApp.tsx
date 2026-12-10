"use client";

import { usePathname } from "next/navigation";
import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const isProductPage = pathname?.startsWith("/product/");

  const href = buildWhatsAppUrl(
    "Hello, I would like to enquire about Aangan Naturals products."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onClick={() => trackWhatsAppClick({ location: "floating_button" })}
      className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white p-3.5 sm:px-4 sm:py-3 shadow-lg hover:shadow-xl ring-2 ring-white/85 animate-wa-pulse transition-all duration-200 ${
        isProductPage ? "hidden lg:inline-flex" : "inline-flex"
      }`}
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-medium pr-0.5">
        Chat on WhatsApp
      </span>
    </a>
  );
}
