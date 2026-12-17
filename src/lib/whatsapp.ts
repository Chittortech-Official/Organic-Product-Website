import { siteConfig } from "@/config/site";

/**
 * Generates an official WhatsApp click-to-chat URL using the central
 * business WhatsApp number in siteConfig.
 */
export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = siteConfig.whatsapp.number.replace(/[^0-9]/g, "");
  const text = message?.trim() || siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds a product-specific WhatsApp enquiry message, including the
 * selected weight/size option when provided.
 */
export function buildProductWhatsAppMessage(params: {
  productName: string;
  selectedSize?: string;
  selectedPrice?: number;
  customTemplate?: string;
}): string {
  const { productName, selectedSize, selectedPrice, customTemplate } = params;

  if (selectedSize) {
    const priceText =
      typeof selectedPrice === "number" ? ` (Rs. ${selectedPrice})` : "";
    return `Hello, I am interested in purchasing ${productName} - ${selectedSize}${priceText}. Please share availability and ordering details.`;
  }

  if (customTemplate) {
    return customTemplate;
  }

  return `Hello, I am interested in ${productName}. Please share its price, available sizes and ordering details.`;
}

export function buildBulkWhatsAppMessage(productName: string): string {
  return `Hello, I am interested in bulk / larger packaging (above 2kg) for ${productName}. Please share bulk pricing and availability details.`;
}

/**
 * Optional analytics hook for tracking WhatsApp enquiry clicks (GA4 / GTM).
 */
export function trackWhatsAppClick(context: {
  location: string;
  productName?: string;
  size?: string;
}): void {
  if (typeof window === "undefined") return;
  const win = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };

  if (typeof win.gtag === "function") {
    win.gtag("event", "whatsapp_enquiry_click", {
      event_category: "WhatsApp",
      event_label: context.productName || context.location,
      location: context.location,
      product_name: context.productName,
      size: context.size,
    });
  }

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: "whatsapp_enquiry_click",
      location: context.location,
      product_name: context.productName,
      size: context.size,
    });
  }
}

/**
 * Tracks phone call link clicks as leads in GA4 / GTM.
 */
export function trackCallClick(location: string): void {
  if (typeof window === "undefined") return;
  const win = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };

  if (typeof win.gtag === "function") {
    win.gtag("event", "phone_call_click", {
      event_category: "Contact",
      event_label: location,
      location,
    });
  }

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: "phone_call_click",
      location,
    });
  }
}

