"use client";

import { useState } from "react";
import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please enter your name and enquiry message.");
      return;
    }
    setError("");

    const formatted = [
      `Hello, I am ${name.trim()}.`,
      mobile.trim() ? `Mobile: ${mobile.trim()}` : "",
      email.trim() ? `Email: ${email.trim()}` : "",
      `Enquiry: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    trackWhatsAppClick({ location: "contact_form" });
    window.open(buildWhatsAppUrl(formatted), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5"
        >
          Message / Products Interested In *
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which pickles, amla murabba, or moringa powder packs you would like to enquire about..."
          className="w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white font-medium text-sm py-3 px-6 shadow-sm transition-all cursor-pointer"
      >
        <WhatsAppIcon className="w-4 h-4" />
        <span>Send Enquiry via WhatsApp</span>
      </button>

      <p className="text-xs text-muted text-center">
        Submitting opens WhatsApp directly with your message pre-filled so you
        can send it to our team.
      </p>
    </form>
  );
}

