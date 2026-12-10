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
  brandName: "Rajasthan Organics",
  brandSubtext: "Homemade & Traditional Foods",
  tagline: "Bringing the Taste of Tradition to Your Home.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://rajasthanorganics.com",

  // Central WhatsApp Configuration (replace with actual business number)
  // Format: international country code + number, NO '+' sign, NO spaces or dashes.
  whatsapp: {
    number: "917597901057",
    displayNumber: "+91 7597901057",
    defaultMessage:
      "Hello, I am visiting Rajasthan Organics and would like to know more about your homemade products.",
  },

  // Business Contact Details
  contact: {
    phoneDisplay: "+91 7597901057",
    email: "hello@rajasthanorganics.com",
    address: "",
    operatingHours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
    deliveryAreas: "Pan-India shipping enquiries via WhatsApp",
  },

  // Social Media Links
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

  // Verified Customer Reviews (kept empty intentionally until genuine testimonials are provided)
  verifiedReviews: [] as VerifiedReview[],

  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
} as const;
