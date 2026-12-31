import { siteConfig } from "@/config/site";
import { trackEvent } from "./analytics";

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
 * selected weight/size option, quantity, and product page URL when provided.
 */
export function buildProductWhatsAppMessage(params: {
  productName: string;
  selectedSize?: string;
  selectedPrice?: number;
  quantity?: number;
  productSlug?: string;
  customTemplate?: string;
}): string {
  const {
    productName,
    selectedSize,
    selectedPrice,
    quantity,
    productSlug,
    customTemplate,
  } = params;

  if (selectedSize) {
    const qtyText = quantity && quantity > 1 ? `, Qty: ${quantity}` : "";
    const priceText =
      typeof selectedPrice === "number" ? ` (Rs. ${selectedPrice})` : "";
    const urlText = productSlug
      ? ` (${siteConfig.siteUrl}/product/${productSlug})`
      : "";
    return `Hello Rajasthan Organics, I am interested in ${productName}, ${selectedSize} pack${qtyText}${priceText}. Please confirm availability and delivery charges for my PIN code.${urlText}`;
  }

  if (customTemplate) {
    return customTemplate;
  }

  return `Hello Rajasthan Organics, I am interested in ${productName}. Please share its price, available sizes and ordering details.`;
}

export function buildBulkWhatsAppMessage(productName: string): string {
  return `Hello Rajasthan Organics, I am interested in bulk / larger packaging (above 2kg) for ${productName}. Please share bulk pricing and availability details.`;
}

/**
 * Tracks WhatsApp clicks as enquiry intent (never counted as a confirmed sale).
 */
export function trackWhatsAppClick(context: {
  location: string;
  productName?: string;
  size?: string;
}): void {
  trackEvent("whatsapp_click", {
    event_category: "WhatsApp",
    event_label: context.productName || context.location,
    location: context.location,
    product_name: context.productName,
    variant: context.size,
  });
}

/**
 * Tracks phone call link clicks (without exposing caller PII).
 */
export function trackCallClick(location: string): void {
  trackEvent("phone_click", {
    event_category: "Contact",
    event_label: location,
    location,
  });
}
