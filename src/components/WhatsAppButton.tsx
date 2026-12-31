"use client";

import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

const waLabelHi: Record<string, string> = {
  "Order on WhatsApp": "व्हाट्सऐप पर ऑर्डर करें",
  "Chat on WhatsApp": "व्हाट्सऐप पर चैट करें",
  "Chat With Us on WhatsApp": "व्हाट्सऐप पर हमसे बात करें",
  "WhatsApp Us": "व्हाट्सऐप करें",
  "Contact Us on WhatsApp": "व्हाट्सऐप पर संपर्क करें",
  "Enquire on WhatsApp": "व्हाट्सऐप पर पूछताछ करें",
  "Order": "ऑर्डर",
};

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  location: string;
  productName?: string;
  size?: string;
  variant?: "primary" | "outline" | "outlineLight" | "compact" | "header" | "dark";
  className?: string;
  fullWidth?: boolean;
}

export function WhatsAppButton({
  message,
  label = "Order on WhatsApp",
  location,
  productName,
  size,
  variant = "primary",
  className = "",
  fullWidth = false,
}: WhatsAppButtonProps) {
  const { locale } = useLanguage();
  const displayLabel = locale === "hi" ? waLabelHi[label] ?? label : label;
  const href = buildWhatsAppUrl(message);

  const variantClasses: Record<
    NonNullable<WhatsAppButtonProps["variant"]>,
    string
  > = {
    primary:
      "bg-whatsapp hover:bg-whatsapp-hover text-white shadow-sm hover:shadow transition-colors duration-200",
    dark: "bg-forest hover:bg-forest-deep text-white shadow-sm hover:shadow transition-colors duration-200",
    outline:
      "border-2 border-whatsapp text-whatsapp hover:bg-whatsapp hover:text-white transition-colors duration-200",
    outlineLight:
      "border-2 border-white/80 bg-forest-deep/40 text-white hover:bg-white hover:text-forest-deep transition-colors duration-200",
    compact:
      "bg-whatsapp hover:bg-whatsapp-hover text-white text-xs sm:text-sm py-2 px-3 transition-colors duration-200",
    header:
      "bg-forest hover:bg-forest-deep text-white text-sm py-2.5 px-4 transition-colors duration-200",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick({ location, productName, size })}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium cursor-pointer active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard ${
        variant === "compact" ? "" : "px-5 py-2.5 text-sm min-h-[44px]"
      } ${variantClasses[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{displayLabel}</span>
    </a>
  );
}
