export interface Category {
  slug: string;
  name: string;
  shortDescription: string;
  introContent: string;
  image: string;
  imageAlt: string;
  showOnHomepage: boolean;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
}

export const categories: Category[] = [
  {
    slug: "homemade-pickles",
    name: "Homemade Pickles",
    shortDescription: "Traditional Rajasthani achar prepared in small batches.",
    introContent:
      "Explore our range of homemade Rajasthani pickles—including amla pickle, raw mango (kairi) pickle, raw turmeric pickle, lemon pickle, and green chilli pickle. Prepared in small batches in Chittorgarh with traditional spices.",
    image: "/images/products/traditional-mango-pickle.jpg",
    imageAlt: "Homemade Rajasthani Pickles — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Buy Homemade Rajasthani Pickles | Rajasthan Organics",
    metaDescription:
      "Buy homemade Rajasthani pickles including amla, raw mango (kairi), turmeric, lemon and mirchi achar. Direct WhatsApp ordering from Chittorgarh.",
    h1: "Homemade Rajasthani Pickles",
    primaryKeyword: "Buy homemade pickles",
  },
  {
    slug: "amla-products",
    name: "Amla Products",
    shortDescription: "Homemade Amla Pickle and traditional Amla Murabba.",
    introContent:
      "Discover our collection of traditional amla-based foods from Rajasthan Organics—featuring sun-cured Homemade Amla Pickle (आंवले का अचार) and whole-fruit Amla Murabba (आंवला मुरब्बा).",
    image: "/images/products/homemade-amla-pickle.jpg",
    imageAlt: "Homemade Amla Pickle and Amla Murabba — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Homemade Amla Pickle & Murabba | Rajasthan Organics",
    metaDescription:
      "Explore traditional amla products from Rajasthan Organics—Homemade Amla Pickle and Amla Murabba in 500g, 1kg, 2kg & 5kg packs. Order on WhatsApp.",
    h1: "Amla Pickle & Amla Murabba",
    primaryKeyword: "Amla Products",
  },
  {
    slug: "mango-pickles",
    name: "Mango Pickles",
    shortDescription: "Traditional raw mango (kairi) achar with classic spices.",
    introContent:
      "Our Homemade Raw Mango Pickle (Kairi Pickle / आम का अचार) celebrates the classic Rajasthani pantry staple—firm raw mango pieces coated in traditional spices.",
    image: "/images/products/traditional-mango-pickle.jpg",
    imageAlt: "Homemade Raw Mango Pickle — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Homemade Raw Mango Pickle (Kairi) | Rajasthan Organics",
    metaDescription:
      "Order traditional homemade raw mango pickle (aam ka achar / kairi pickle) in 500g, 1kg & 2kg packs from Chittorgarh, Rajasthan.",
    h1: "Homemade Raw Mango Pickles",
    primaryKeyword: "Homemade mango pickle",
  },
  {
    slug: "lemon-pickles",
    name: "Lemon Pickles",
    shortDescription: "Tangy, spiced homemade lemon pickle (nimbu ka achar).",
    introContent:
      "Bright, tangy, and deeply flavourful—our Homemade Lemon Pickle (नींबू का अचार) pairs effortlessly with parathas, dal-chawal, and travel tiffins.",
    image: "/images/products/lemon-pickle.jpg",
    imageAlt: "Homemade Lemon Pickle — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Homemade Lemon Pickle (Nimbu Achar) | Rajasthan Organics",
    metaDescription:
      "Order tangy homemade lemon pickle (nimbu ka achar) in 1kg, 2kg & 5kg packs from Rajasthan Organics. Direct WhatsApp ordering.",
    h1: "Homemade Lemon Pickles",
    primaryKeyword: "Homemade lemon pickle",
  },
  {
    slug: "turmeric-pickles",
    name: "Turmeric Pickles",
    shortDescription: "Fresh raw turmeric pickle (kachi haldi ka achar).",
    introContent:
      "Prepared from fresh raw turmeric roots, our Homemade Turmeric Pickle (कच्ची हल्दी का अचार) offers an earthy, vibrant accompaniment to everyday Indian meals.",
    image: "/images/products/homemade-turmeric-pickle.jpg",
    imageAlt: "Homemade Raw Turmeric Pickle — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Raw Turmeric Pickle (Kachi Haldi) | Rajasthan Organics",
    metaDescription:
      "Order fresh raw turmeric pickle (kacchi haldi ka achar) in 500g, 1kg & 2kg packs from Rajasthan Organics, Chittorgarh.",
    h1: "Homemade Raw Turmeric Pickles",
    primaryKeyword: "Raw turmeric pickle",
  },
  {
    slug: "green-chilli-pickles",
    name: "Mirchi Pickles",
    shortDescription: "Spiced green chilli pickle (hari mirch ka achar).",
    introContent:
      "For those who enjoy a crisp kick of spice alongside their meal, our Homemade Mirchi Pickle (हरी मिर्च का अचार) balances heat with roasted whole-spice aromatics.",
    image: "/images/products/green-chilli-pickle.jpg",
    imageAlt: "Homemade Mirchi Pickle — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Homemade Green Chilli (Mirchi) Pickle | Rajasthan Organics",
    metaDescription:
      "Order homemade green chilli pickle (hari mirch ka achar) in 1kg, 2kg & 5kg packs from Rajasthan Organics. Enquire on WhatsApp.",
    h1: "Homemade Mirchi Pickles",
    primaryKeyword: "Green chilli pickle",
  },
  {
    slug: "natural-food-products",
    name: "Natural Food Products",
    shortDescription: "Farm-grown moringa powder, amla murabba & pickles.",
    introContent:
      "Explore our curated selection of farm-sourced and homemade foods—including Moringa Leaf Powder (सहजन पाउडर), Amla Murabba, and traditional pickles.",
    image: "/images/products/moringa-powder.jpg",
    imageAlt: "Moringa Powder & Natural Food Products — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Moringa Powder & Natural Foods | Rajasthan Organics",
    metaDescription:
      "Explore farm-grown Moringa Leaf Powder, Amla Murabba, and homemade Rajasthani pickles from Chittorgarh. Order directly on WhatsApp.",
    h1: "Farm-Sourced & Natural Food Products",
    primaryKeyword: "Moringa powder online",
  },
  {
    slug: "special-collections",
    name: "Special Collections",
    shortDescription: "Bulk packs, gift hampers & combo enquiries.",
    introContent:
      "Browse our special assortments and bulk options—bringing together homemade pickles, Amla Murabba, and Moringa Leaf Powder for family pantries, events, and gifting.",
    image: "/images/editorial/homemade-collection.jpg",
    imageAlt: "Special Collections by Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Special Collections & Bulk Packs | Rajasthan Organics",
    metaDescription:
      "Explore homemade pickle, murabba and moringa collections from Rajasthan Organics. Enquire on WhatsApp for bulk and gifting options.",
    h1: "Special Collections & Bulk Assortments",
    primaryKeyword: "Pickle gift hamper",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
