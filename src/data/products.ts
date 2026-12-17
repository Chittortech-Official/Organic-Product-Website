export interface ProductSize {
  label: string;
  price?: number;
  inStock: boolean;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  overview: string;
  categorySlugs: string[];
  primaryCategoryName: string;
  productType: "Pickle" | "Spice" | "Masala" | "Natural Powder" | "Murabba";
  isOrganic?: boolean;
  bulkAvailable?: boolean;
  sizes: ProductSize[];
  images: {
    src: string;
    alt: string;
    label?: string;
  }[];
  availability: "In Stock" | "Made to Order" | "Seasonal";
  isBestseller: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  isSpecialOffer?: boolean;
  offerLabel?: string;
  ingredientsNote: string;
  preparationInfo: string;
  packagingDetails: string;
  storageInstructions: string;
  faqs: ProductFAQ[];
  whatsappCustomMessage?: string;
  seo: {
    title: string;
    metaDescription: string;
    primaryKeyword: string;
    secondaryKeywords: string[];
  };
}

export const products: Product[] = [
  {
    id: "prod-amla-pickle",
    slug: "homemade-amla-pickle",
    name: "Amla Pickle",
    shortDescription:
      "100% Organic homemade Indian gooseberry pickle prepared with balanced spices.",
    overview:
      "Our 100% Organic Amla Pickle is prepared in small batches using whole Indian gooseberries and classic pantry spices. Available in 500g, 1kg, and 2kg packs, with larger quantities available on request.",
    categorySlugs: [
      "homemade-pickles",
      "amla-products",
      "natural-food-products",
      "special-collections",
    ],
    primaryCategoryName: "Amla Products",
    productType: "Pickle",
    isOrganic: true,
    bulkAvailable: true,
    sizes: [
      { label: "500g", price: 200, inStock: true },
      { label: "1kg", price: 400, inStock: true },
      { label: "2kg", price: 800, inStock: true },
    ],
    images: [
      {
        src: "/images/products/homemade-amla-pickle.jpg",
        alt: "100% Organic Amla Pickle in a clear glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
      {
        src: "/images/editorial/homemade-collection.jpg",
        alt: "Homemade Amla Pickle served alongside traditional spices",
        label: "Serving & Ingredients",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    ingredientsNote:
      "100% Organic Indian gooseberry (amla), traditional whole spices, and edible oil. Exact batch ingredient list is printed on the product label.",
    preparationInfo:
      "Prepared in small batches following traditional home-style pickling methods with attention to cleanliness and flavour balance.",
    packagingDetails:
      "Available in 500g, 1kg, and 2kg food-grade sealed jars/packs. Larger bulk packets above 2kg are available on request.",
    storageInstructions:
      "Store in a cool, dry place away from direct sunlight. Always use a clean, dry spoon when serving.",
    faqs: [
      {
        question: "What packaging sizes and prices are available for Amla Pickle?",
        answer:
          "Standard sizes are 500g (₹200), 1kg (₹400), and 2kg (₹800). For larger packets above 2kg, click Contact Us on WhatsApp for Pricing.",
      },
      {
        question: "How should I store the pickle after opening?",
        answer:
          "Keep the jar tightly closed in a cool, dry place and always use a dry spoon.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in 100% Organic Amla Pickle (500g / 1kg / 2kg). Please share availability and ordering details.",
    seo: {
      title: "100% Organic Amla Pickle (आंवले का अचार) | Rajasthan Organics",
      metaDescription:
        "Order 100% Organic homemade Rajasthani amla pickle (आंवले का अचार) in 500g (₹200), 1kg (₹400) & 2kg (₹800) packs. Bulk orders on WhatsApp.",
      primaryKeyword: "homemade amla pickle",
      secondaryKeywords: [
        "amla achar",
        "amla pickle online",
        "Rajasthani amla pickle",
        "amla pickle 1kg price",
        "आंवले का अचार",
      ],
    },
  },
  {
    id: "prod-mango-pickle",
    slug: "traditional-mango-pickle",
    name: "Raw Mango Pickle (Kairi Pickle)",
    shortDescription:
      "100% Organic raw mango achar coated in traditional spices and oil.",
    overview:
      "A timeless staple of Indian households, our 100% Organic Raw Mango Pickle (Kairi Pickle) brings together firm raw mango pieces with a rich, aromatic spice blend. Available in 500g (₹200), 1kg (₹400), and 2kg (₹780) packs, with larger bulk quantities on request.",
    categorySlugs: [
      "homemade-pickles",
      "mango-pickles",
      "special-collections",
    ],
    primaryCategoryName: "Mango Pickles",
    productType: "Pickle",
    isOrganic: true,
    bulkAvailable: true,
    sizes: [
      { label: "500g", price: 200, inStock: true },
      { label: "1kg", price: 400, inStock: true },
      { label: "2kg", price: 780, inStock: true },
    ],
    images: [
      {
        src: "/images/products/traditional-mango-pickle.jpg",
        alt: "100% Organic Raw Mango Pickle (Kairi Pickle) in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
      {
        src: "/images/editorial/homemade-collection.png".replace(".png", ".jpg"),
        alt: "Raw Mango Pickle in homemade collection",
        label: "Collection View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    ingredientsNote:
      "100% Organic raw mango (kairi) pieces, traditional pickling spices, and edible oil. Full ingredient details are provided on the pack.",
    preparationInfo:
      "Prepared using traditional sun-cured and small-batch home methods for authentic taste and texture.",
    packagingDetails:
      "Standard 500g, 1kg, and 2kg sealed food-grade packs. Larger quantities above 2kg are available on request.",
    storageInstructions:
      "Keep in a cool, dry place. Use a clean, dry spoon every time to maintain freshness.",
    faqs: [
      {
        question: "What are the sizes and prices for Raw Mango Pickle?",
        answer:
          "Raw Mango Pickle (Kairi Pickle) is available in 500g (₹200), 1kg (₹400), and 2kg (₹780). Larger bulk packs are available on WhatsApp.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in 100% Organic Raw Mango Pickle (Kairi Pickle) (500g / 1kg / 2kg). Please share availability and ordering details.",
    seo: {
      title: "100% Organic Raw Mango Pickle (Kairi) | Rajasthan Organics",
      metaDescription:
        "Order 100% Organic Raw Mango Pickle / Kairi Pickle (आम का अचार) in 500g (₹200), 1kg (₹400) & 2kg (₹780) via WhatsApp.",
      primaryKeyword: "homemade mango pickle",
      secondaryKeywords: [
        "kairi pickle",
        "mango pickle online",
        "aam ka achar",
        "Rajasthani mango pickle",
        "आम का अचार",
      ],
    },
  },
  {
    id: "prod-turmeric-pickle",
    slug: "homemade-turmeric-pickle",
    name: "Turmeric Pickle",
    shortDescription:
      "100% Organic raw turmeric root pickle with traditional Indian spices.",
    overview:
      "Crafted from fresh raw turmeric roots, our 100% Organic Turmeric Pickle offers a distinctive golden colour and warm, earthy flavour. Available in 500g (₹200), 1kg (₹400), and 2kg (₹800) packs, with larger quantities available on request.",
    categorySlugs: [
      "homemade-pickles",
      "turmeric-pickles",
      "natural-food-products",
    ],
    primaryCategoryName: "Turmeric Pickles",
    productType: "Pickle",
    isOrganic: true,
    bulkAvailable: true,
    sizes: [
      { label: "500g", price: 200, inStock: true },
      { label: "1kg", price: 400, inStock: true },
      { label: "2kg", price: 800, inStock: true },
    ],
    images: [
      {
        src: "/images/products/homemade-turmeric-pickle.jpg",
        alt: "100% Organic Turmeric Pickle in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: true,
    isNewArrival: true,
    ingredientsNote:
      "100% Organic fresh raw turmeric, traditional spices, and edible oil. Exact ingredient list is provided on the jar label.",
    preparationInfo:
      "Sliced and pickled in small batches to preserve the natural texture of raw turmeric.",
    packagingDetails:
      "Standard 500g, 1kg, and 2kg airtight food-grade packs. Larger packs above 2kg available on request.",
    storageInstructions:
      "Store in a cool, dry place away from moisture. Always use a dry spoon.",
    faqs: [
      {
        question: "What pack sizes and prices are available for Turmeric Pickle?",
        answer:
          "Turmeric Pickle is ₹400/kg: 500g (₹200), 1kg (₹400), and 2kg (₹800), plus larger bulk quantities on request via WhatsApp.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in 100% Organic Turmeric Pickle (500g / 1kg / 2kg). Please share availability and ordering details.",
    seo: {
      title: "100% Organic Turmeric Pickle (कच्ची हल्दी का अचार) | Rajasthan Organics",
      metaDescription:
        "Order 100% Organic raw turmeric pickle (कच्ची हल्दी का अचार) at ₹400/kg — 500g (₹200), 1kg (₹400) & 2kg (₹800) via WhatsApp.",
      primaryKeyword: "raw turmeric pickle",
      secondaryKeywords: [
        "haldi ka achar",
        "kachi haldi achar",
        "fresh turmeric pickle online",
        "कच्ची हल्दी का अचार",
      ],
    },
  },
  {
    id: "prod-amla-murabba",
    slug: "amla-murabba",
    name: "Amla Murabba",
    shortDescription:
      "Traditional whole Indian gooseberry murabba prepared in small batches.",
    overview:
      "Our traditional Amla Murabba is prepared from whole, carefully selected Indian gooseberries slowly simmered for a rich, mellow sweetness. Available in 1kg (₹1,000), 2kg (₹1,800), and 5kg (₹4,500) packs, with larger bulk quantities available on request.",
    categorySlugs: [
      "amla-products",
      "natural-food-products",
      "special-collections",
    ],
    primaryCategoryName: "Amla Products",
    productType: "Murabba",
    isOrganic: false,
    bulkAvailable: true,
    sizes: [
      { label: "1kg", price: 1000, inStock: true },
      { label: "2kg", price: 1800, inStock: true },
      { label: "5kg", price: 4500, inStock: true },
    ],
    images: [
      {
        src: "/images/products/amla-murabba.jpg",
        alt: "Traditional Amla Murabba in a clear glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: true,
    ingredientsNote:
      "Prepared with whole Indian gooseberries (amla) and traditional sweetening base. Full batch ingredient list is printed on the pack.",
    preparationInfo:
      "Slow-cooked in small batches so whole amla fruits remain tender and flavourful.",
    packagingDetails:
      "Available in 1kg, 2kg, and 5kg sealed food-grade jars/packs. Larger bulk packs above 5kg are available on request.",
    storageInstructions:
      "Keep tightly closed in a cool, dry place away from direct sunlight. Always use a clean, dry spoon.",
    faqs: [
      {
        question: "What are the sizes and prices for Amla Murabba?",
        answer:
          "Available in 1kg (₹1,000), 2kg (₹1,800), and 5kg (₹4,500). For larger bulk orders, click Contact Us on WhatsApp for Pricing.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in Amla Murabba (1kg / 2kg / 5kg). Please share availability and ordering details.",
    seo: {
      title: "Traditional Amla Murabba (आंवला मुरब्बा) | Rajasthan Organics",
      metaDescription:
        "Order homemade Amla Murabba (आंवला मुरब्बा) in 1kg (₹1,000), 2kg (₹1,800) and 5kg (₹4,500) packs at Rajasthan Organics. Bulk enquiries on WhatsApp.",
      primaryKeyword: "amla murabba",
      secondaryKeywords: [
        "homemade amla murabba",
        "amla murabba 1kg price",
        "आंवला मुरब्बा",
      ],
    },
  },
  {
    id: "prod-green-chilli-pickle",
    slug: "green-chilli-pickle",
    name: "Mirchi Pickle",
    shortDescription:
      "100% Organic green chillies pickled with mustard, fennel, and warm spices.",
    overview:
      "Crafted for spice lovers, our 100% Organic Mirchi Pickle pairs fresh green chillies with coarse-ground mustard and fennel spices. Available in 1kg (₹200), 2kg (₹380), and 5kg (₹900) packs, with larger quantities on request.",
    categorySlugs: [
      "homemade-pickles",
      "green-chilli-pickles",
    ],
    primaryCategoryName: "Green Chilli Pickles",
    productType: "Pickle",
    isOrganic: true,
    bulkAvailable: true,
    sizes: [
      { label: "1kg", price: 200, inStock: true },
      { label: "2kg", price: 380, inStock: true },
      { label: "5kg", price: 900, inStock: true },
    ],
    images: [
      {
        src: "/images/products/green-chilli-pickle.jpg",
        alt: "100% Organic Mirchi Pickle in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: true,
    isNewArrival: true,
    ingredientsNote:
      "100% Organic green chillies, traditional pickling spices, and edible oil.",
    preparationInfo:
      "Prepared in small batches to retain crispness and balanced spice aroma.",
    packagingDetails:
      "Standard 1kg, 2kg, and 5kg sealed food-grade packs. Larger bulk packets above 5kg available on request.",
    storageInstructions:
      "Store in a cool, dry place. Always use a clean, dry spoon.",
    faqs: [
      {
        question: "What are the sizes and prices for Mirchi Pickle?",
        answer:
          "Mirchi Pickle is available in 1kg (₹200), 2kg (₹380), and 5kg (₹900). Larger bulk quantities are available on WhatsApp.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in 100% Organic Mirchi Pickle (1kg / 2kg / 5kg). Please share availability and ordering details.",
    seo: {
      title: "100% Organic Mirchi Pickle (हरी मिर्च का अचार) | Rajasthan Organics",
      metaDescription:
        "Order 100% Organic Mirchi Pickle (हरी मिर्च का अचार) in 1kg (₹200), 2kg (₹380) & 5kg (₹900) packs. Bulk enquiries on WhatsApp.",
      primaryKeyword: "green chilli pickle",
      secondaryKeywords: [
        "mirchi pickle",
        "hari mirch ka achar",
        "homemade chilli pickle online",
        "हरी मिर्च का अचार",
      ],
    },
  },
  {
    id: "prod-moringa-powder",
    slug: "moringa-powder",
    name: "Moringa Powder",
    shortDescription:
      "Fine green moringa leaf powder prepared in small batches for everyday pantry use.",
    overview:
      "Our Moringa Powder is prepared from carefully cleaned and shade-dried moringa leaves, finely ground into a vibrant green powder. Available in 100g (₹150), 500g (₹700), and 1kg (₹1,300) packs, with larger quantities available on request.",
    categorySlugs: [
      "natural-food-products",
      "special-collections",
    ],
    primaryCategoryName: "Natural Food Products",
    productType: "Natural Powder",
    isOrganic: false,
    bulkAvailable: true,
    sizes: [
      { label: "100g", price: 150, inStock: true },
      { label: "500g", price: 700, inStock: true },
      { label: "1kg", price: 1300, inStock: true },
    ],
    images: [
      {
        src: "/images/products/moringa-powder.jpg",
        alt: "Moringa Powder in a clear glass jar with fresh moringa leaves — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: true,
    ingredientsNote:
      "Prepared from dried moringa leaves. Full batch details are printed on the pack label and shared on WhatsApp upon enquiry.",
    preparationInfo:
      "Cleaned, dried, and finely ground in small batches to retain natural green colour and aroma.",
    packagingDetails:
      "Available in 100g, 500g, and 1kg airtight, moisture-resistant food-grade packs. Larger bulk packets available on request.",
    storageInstructions:
      "Store in an airtight container in a cool, dry place away from direct sunlight and moisture.",
    faqs: [
      {
        question: "What pack sizes and prices are available for Moringa Powder?",
        answer:
          "Available in 100g (₹150), 500g (₹700), and 1kg (₹1,300). For bulk or larger packs, click Contact Us on WhatsApp for Pricing.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in Moringa Powder (100g / 500g / 1kg). Please share availability and ordering details.",
    seo: {
      title: "Moringa Leaf Powder (सहजन पाउडर) | Rajasthan Organics",
      metaDescription:
        "Order pure moringa leaf powder (सहजन पाउडर) in 100g (₹150), 500g (₹700) & 1kg (₹1,300) packs at Rajasthan Organics. Bulk orders via WhatsApp.",
      primaryKeyword: "moringa powder",
      secondaryKeywords: [
        "moringa leaf powder",
        "sahjan powder",
        "drumstick leaf powder",
        "moringa powder online India",
        "सहजन पाउडर",
        "मोरिंगा पाउडर",
      ],
    },
  },
  {
    id: "prod-lemon-pickle",
    slug: "lemon-pickle",
    name: "Lemon Pickle",
    shortDescription:
      "100% Organic tangy homemade lemon pickle with a rich traditional masala.",
    overview:
      "Our 100% Organic Homemade Lemon Pickle delivers bright citrus tang balanced with warm, aromatic spices. Available in 1kg (₹300), 2kg (₹580), and 5kg (₹1,350) packs, with larger quantities available on request.",
    categorySlugs: [
      "homemade-pickles",
      "lemon-pickles",
    ],
    primaryCategoryName: "Lemon Pickles",
    productType: "Pickle",
    isOrganic: true,
    bulkAvailable: true,
    sizes: [
      { label: "1kg", price: 300, inStock: true },
      { label: "2kg", price: 580, inStock: true },
      { label: "5kg", price: 1350, inStock: true },
    ],
    images: [
      {
        src: "/images/products/lemon-pickle.jpg",
        alt: "100% Organic Homemade Lemon Pickle in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: false,
    isNewArrival: false,
    ingredientsNote:
      "100% Organic fresh lemons and traditional Indian spices. Detailed ingredient list is shared on the product label.",
    preparationInfo:
      "Cured slowly in small batches to develop a rich, mellow citrus flavour.",
    packagingDetails:
      "Standard 1kg, 2kg, and 5kg sealed food-grade jars. Larger bulk quantities available on request.",
    storageInstructions:
      "Store in a cool, dry spot. Keep the lid tightly closed and use a dry spoon.",
    faqs: [
      {
        question: "What jar sizes and prices are available for Lemon Pickle?",
        answer:
          "Lemon Pickle is available in 1kg (₹300), 2kg (₹580), and 5kg (₹1,350). Larger bulk quantities are available on WhatsApp.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in 100% Organic Lemon Pickle (1kg / 2kg / 5kg). Please share availability and ordering details.",
    seo: {
      title: "100% Organic Lemon Pickle (नींबू का अचार) | Rajasthan Organics",
      metaDescription:
        "Order 100% Organic homemade lemon pickle (नींबू का अचार) in 1kg (₹300), 2kg (₹580) & 5kg (₹1,350) packs. Bulk enquiries on WhatsApp.",
      primaryKeyword: "homemade lemon pickle",
      secondaryKeywords: [
        "lemon pickle online",
        "nimbu ka achar",
        "नींबू का अचार",
      ],
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  if (categorySlug === "all-products" || !categorySlug) return products;
  return products.filter((p) => p.categorySlugs.includes(categorySlug));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.categorySlugs.some((cat) => product.categorySlugs.includes(cat))
    )
    .slice(0, limit);
}

export function getLowestPrice(product: Product): number | null {
  const prices = product.sizes
    .map((s) => s.price)
    .filter((p): p is number => typeof p === "number");
  if (prices.length === 0) return null;
  return Math.min(...prices);
}
