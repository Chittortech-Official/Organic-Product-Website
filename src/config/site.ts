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
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.rajasthanorganics.in",

  // Central WhatsApp Configuration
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
    email: "lavsharma.cor@gmail.com",
    address: "Chittorgarh, Rajasthan, India",
    operatingHours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
    deliveryAreas: "Pan-India shipping enquiries via WhatsApp",
  },

  // Compliance (add your FSSAI Registration / License number when available)
  fssaiNumber: "",

  // Social Media Links (leave empty until real profile URLs are provided)
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },

  // Editable Top Announcement Bar Messages
  announcements: [
    {
      id: "traditional",
      text: "100% Organic Homemade Pickles, Amla Murabba & Moringa Powder",
      href: "/shop",
    },
    {
      id: "pickles",
      text: "Discover Our Homemade Pickles — Amla, Mango, Lemon & More",
      href: "/category/homemade-pickles",
    },
    {
      id: "natural",
      text: "Explore Amla Murabba & Pure Moringa Leaf Powder",
      href: "/product/moringa-powder",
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
