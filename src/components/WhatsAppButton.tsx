"use client";

import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  location: string;
  productName?: string;
  size?: string;
  variant?: "primary" | "outline" | "compact" | "header" | "dark";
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
  const href = buildWhatsAppUrl(message);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps["variant"]>, string> = {
    primary:
      "bg-whatsapp hover:bg-whatsapp-hover text-white shadow-sm hover:shadow transition-all",
    dark: "bg-forest hover:bg-forest-deep text-white shadow-sm hover:shadow transition-all",
    outline:
      "border border-whatsapp text-whatsapp hover:bg-whatsapp hover:text-white transition-all",
    compact:
      "bg-whatsapp hover:bg-whatsapp-hover text-white text-xs sm:text-sm py-2 px-3 transition-all",
    header:
      "bg-forest hover:bg-forest-deep text-white text-sm py-2 px-3.5 transition-all",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick({ location, productName, size })}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 ${
        variant === "compact" ? "" : "px-5 py-2.5 text-sm"
      } ${variantClasses[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}

