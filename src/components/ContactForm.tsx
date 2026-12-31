"use client";

import { useRef, useState } from "react";
import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { products } from "@/data/products";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [productName, setProductName] = useState(products[0]?.name || "Amla Pickle");
  const [quantity, setQuantity] = useState("");
  const [pincode, setPincode] = useState("");
  const [orderType, setOrderType] = useState<"Retail" | "Bulk">("Retail");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const startedRef = useRef(false);

  function handleFormStart() {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("form_start", { form_type: "contact" });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    setError("");

    const formatted = [
      `Hello Rajasthan Organics, I am ${name.trim()}.`,
      `Enquiry Type: ${orderType}`,
      `Product: ${productName}`,
      quantity.trim() ? `Quantity / Pack Size: ${quantity.trim()}` : "",
      pincode.trim() ? `Delivery PIN Code: ${pincode.trim()}` : "",
      mobile.trim() ? `Mobile: ${mobile.trim()}` : "",
      message.trim() ? `Note: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    trackEvent("generate_lead", {
      lead_type: orderType.toLowerCase(),
      product_name: productName,
    });
    trackWhatsAppClick({ location: "contact_form", productName });
    window.open(buildWhatsAppUrl(formatted), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={handleFormStart}
      className="space-y-4"
    >
      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>

        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            Mobile Number
          </label>
          <input
            id="contact-mobile"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 75979 01057"
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-product"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            Product of Interest
          </label>
          <select
            id="contact-product"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          >
            {products.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="Multiple Products">Multiple Products</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-type"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            Enquiry Type
          </label>
          <select
            id="contact-type"
            value={orderType}
            onChange={(e) => setOrderType(e.target.value as "Retail" | "Bulk")}
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          >
            <option value="Retail">Retail / Family Order</option>
            <option value="Bulk">Bulk / Wholesale Order</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-qty"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            Quantity / Pack Size
          </label>
          <input
            id="contact-qty"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g., 1kg / 2kg"
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>

        <div>
          <label
            htmlFor="contact-pin"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            Delivery PIN Code
          </label>
          <input
            id="contact-pin"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            placeholder="e.g., 312001"
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
        >
          Message (Optional)
        </label>
        <textarea
          id="contact-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any specific question or delivery preference..."
          className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm py-3.5 px-6 shadow-sm transition-all cursor-pointer"
      >
        <WhatsAppIcon className="w-4 h-4" />
        <span>Continue to WhatsApp Enquiry</span>
      </button>

      <p className="text-xs text-muted text-center">
        Opens WhatsApp with your structured enquiry pre-filled. Your enquiry is
        shared once you send the message in WhatsApp.
      </p>
    </form>
  );
}
