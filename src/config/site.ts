export interface AnnouncementItem {
  id: string;
  text: string;
  href?: string;
}

export interface VerifiedReview {
  id: string;
  author: string;
  location?: string;
  text: string;
  productName?: string;
}

export const siteConfig = {
  // Replace with final brand name, tagline, and domain when ready
  brandName: "Aangan Naturals",
  brandSubtext: "Homemade & Traditional Foods",
  tagline: "Bringing the Taste of Tradition to Your Home.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://aangannaturals.com",

  // Central WhatsApp Configuration (replace with actual business number)
  // Format: international country code + number, NO '+' sign, NO spaces or dashes.
  whatsapp: {
    number: "919876543210",
    displayNumber: "+91 98765 43210",
    defaultMessage:
      "Hello, I am visiting Aangan Naturals and would like to know more about your homemade products.",
  },

  // Business Contact Details (replace with confirmed details later)
  contact: {
    phoneDisplay: "+91 98765 43210",
    email: "hello@aangannaturals.com",
    // Keep address & hours empty/null until confirmed, or update here when ready
    address: "",
    operatingHours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
    deliveryAreas: "Pan-India shipping enquiries via WhatsApp",
  },

  // Social Media Links (replace '#' with actual profile URLs when live)
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },

  // Editable Top Announcement Bar Messages
  announcements: [
    {
      id: "traditional",
      text: "Traditional Homemade Products — Prepared with Care",
      href: "/shop",
    },
    {
      id: "pickles",
      text: "Discover Our Homemade Pickles — Amla, Mango, Lemon & More",
      href: "/category/homemade-pickles",
    },
    {
      id: "natural",
      text: "Explore Natural Food Products & Traditional Spices",
      href: "/category/spices-and-masalas",
    },
    {
      id: "whatsapp",
      text: "Order & Enquire Directly on WhatsApp",
      href: "/contact",
    },
  ] as AnnouncementItem[],

  // Verified Customer Reviews:
  // Add genuine customer testimonials here when provided.
  // Kept empty intentionally — no fabricated reviews or ratings.
  verifiedReviews: [] as VerifiedReview[],

  // Analytics / Search Console placeholders (set via environment variables)
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
} as const;

