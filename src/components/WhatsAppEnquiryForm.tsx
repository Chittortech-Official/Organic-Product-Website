"use client";

import { useRef, useState } from "react";
import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { products } from "@/data/products";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface WhatsAppEnquiryFormProps {
  mode: "bulk" | "wholesale" | "distributor";
  heading?: string;
}

export function WhatsAppEnquiryForm({ mode }: WhatsAppEnquiryFormProps) {
  const [nameOrBusiness, setNameOrBusiness] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [mobile, setMobile] = useState("");
  const [cityState, setCityState] = useState("");
  const [businessType, setBusinessType] = useState("Grocery Store");
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.name || "Amla Pickle");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const startedRef = useRef(false);

  function handleFormStart() {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("form_start", { form_type: mode });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nameOrBusiness.trim() || !quantity.trim()) {
      setError("Please enter your name/business name and estimated quantity.");
      return;
    }
    setError("");

    const lines = [
      mode === "bulk"
        ? "Hello Rajasthan Organics, I would like to enquire about a Bulk Order:"
        : mode === "wholesale"
        ? "Hello Rajasthan Organics, I would like to enquire about Wholesale Supply:"
        : "Hello Rajasthan Organics, I am interested in a Distributor / Retail Partnership:",
      mode === "bulk"
        ? `Name / Organization: ${nameOrBusiness.trim()}`
        : `Business Name: ${nameOrBusiness.trim()}`,
      contactPerson.trim() ? `Contact Person: ${contactPerson.trim()}` : "",
      mode !== "bulk" ? `Business Type: ${businessType}` : "",
      mobile.trim() ? `Mobile: ${mobile.trim()}` : "",
      cityState.trim()
        ? `${mode === "bulk" ? "Delivery City / PIN" : "City & State"}: ${cityState.trim()}`
        : "",
      `Product(s): ${selectedProduct}`,
      `Estimated Quantity: ${quantity.trim()}`,
      notes.trim() ? `Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    trackEvent(
      mode === "distributor" ? "distributor_enquiry" : "bulk_enquiry",
      {
        enquiry_type: mode,
        product_name: selectedProduct,
      }
    );
    trackWhatsAppClick({
      location: `${mode}_enquiry_form`,
      productName: selectedProduct,
      size: quantity.trim(),
    });

    window.open(buildWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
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
            htmlFor={`${mode}-name`}
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            {mode === "bulk" ? "Your Name / Event / Org *" : "Business Name *"}
          </label>
          <input
            id={`${mode}-name`}
            type="text"
            required
            value={nameOrBusiness}
            onChange={(e) => setNameOrBusiness(e.target.value)}
            placeholder={
              mode === "bulk" ? "e.g., Ramesh Sharma" : "e.g., Shree Kirana Store"
            }
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>

        {mode !== "bulk" ? (
          <div>
            <label
              htmlFor={`${mode}-contact`}
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
            >
              Contact Person
            </label>
            <input
              id={`${mode}-contact`}
              type="text"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder="Contact person name"
              className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
            />
          </div>
        ) : (
          <div>
            <label
              htmlFor={`${mode}-mobile`}
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
            >
              Mobile Number
            </label>
            <input
              id={`${mode}-mobile`}
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 75979 01057"
              className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {mode !== "bulk" && (
          <div>
            <label
              htmlFor={`${mode}-btype`}
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
            >
              Business Type
            </label>
            <select
              id={`${mode}-btype`}
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
            >
              <option value="Grocery Store">Grocery Store</option>
              <option value="Organic / Natural Store">Organic / Natural Store</option>
              <option value="Retailer">Retailer</option>
              <option value="Distributor">Distributor</option>
              <option value="Hotel / Restaurant">Hotel / Restaurant</option>
              <option value="Catering Business">Catering Business</option>
              <option value="Corporate Gifting">Corporate Gifting</option>
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor={`${mode}-city`}
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            {mode === "bulk" ? "Delivery City / PIN Code" : "City & State"}
          </label>
          <input
            id={`${mode}-city`}
            type="text"
            value={cityState}
            onChange={(e) => setCityState(e.target.value)}
            placeholder={
              mode === "bulk"
                ? "e.g., Chittorgarh, 312001"
                : "e.g., Udaipur, Rajasthan"
            }
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>

        {mode === "bulk" && (
          <div>
            <label
              htmlFor={`${mode}-product`}
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
            >
              Product of Interest
            </label>
            <select
              id={`${mode}-product`}
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
            >
              {products.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Mixed Assortment (Multiple Products)">
                Mixed Assortment (Multiple Products)
              </option>
            </select>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {mode !== "bulk" && (
          <div>
            <label
              htmlFor={`${mode}-product-b2b`}
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
            >
              Products Required
            </label>
            <select
              id={`${mode}-product-b2b`}
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
            >
              {products.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Multiple Products / Full Range">
                Multiple Products / Full Range
              </option>
            </select>
          </div>
        )}

        <div className={mode === "bulk" ? "sm:col-span-2" : ""}>
          <label
            htmlFor={`${mode}-qty`}
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            Estimated Quantity / Pack Size *
          </label>
          <input
            id={`${mode}-qty`}
            type="text"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g., 10kg / 20 jars of 500g"
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${mode}-notes`}
          className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
        >
          Additional Requirements (Optional)
        </label>
        <textarea
          id={`${mode}-notes`}
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share preferred delivery timeline, packing size, or questions..."
          className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm py-3.5 px-6 shadow-sm transition-all cursor-pointer"
      >
        <WhatsAppIcon className="w-4 h-4" />
        <span>Send Structured Enquiry on WhatsApp</span>
      </button>

      <p className="text-xs text-muted text-center">
        Submitting opens WhatsApp with your details pre-filled. Please send the
        message in WhatsApp so our team receives your enquiry.
      </p>
    </form>
  );
}

