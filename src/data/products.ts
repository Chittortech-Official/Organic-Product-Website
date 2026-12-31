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
  hindiName: string;
  shortDescription: string;
  overview: string;
  categorySlugs: string[];
  primaryCategoryName: string;
  primaryCategorySlug: string;
  productType: "Pickle" | "Natural Powder" | "Murabba";
  badgeLabel?: string;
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
  flavourProfile: string;
  culinaryUses: string;
  ingredientsNote: string;
  allergensNote: string;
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
    hindiName: "आंवले का अचार",
    shortDescription:
      "Traditional homemade Indian gooseberry pickle prepared in small batches.",
    overview:
      "Our Homemade Amla Pickle (आंवले का अचार) is prepared in small batches in Chittorgarh using seasonal Indian gooseberries and classic pantry spices. Available in 500g, 1kg, and 2kg packs, with larger bulk quantities available on request.",
    categorySlugs: [
      "amla-products",
      "homemade-pickles",
      "natural-food-products",
      "special-collections",
    ],
    primaryCategoryName: "Amla Products",
    primaryCategorySlug: "amla-products",
    productType: "Pickle",
    badgeLabel: "Homemade",
    bulkAvailable: true,
    sizes: [
      { label: "500g", price: 200, inStock: true },
      { label: "1kg", price: 400, inStock: true },
      { label: "2kg", price: 800, inStock: true },
    ],
    images: [
      {
        src: "/images/products/homemade-amla-pickle.jpg",
        alt: "Homemade Amla Pickle (आंवले का अचार) in a clear glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
      {
        src: "/images/editorial/homemade-collection.jpg",
        alt: "Homemade Amla Pickle served alongside traditional spices — Rajasthan Organics",
        label: "Serving & Ingredients",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    flavourProfile:
      "Crisp, naturally tart Indian gooseberry balanced with warm roasted mustard, fenugreek, and fennel spices.",
    culinaryUses:
      "Pairs well with everyday rotis, stuffed parathas, dal-chawal, khichdi, and travel tiffins.",
    ingredientsNote:
      "Prepared with Indian gooseberry (amla), traditional whole spices (including mustard seeds), salt, and edible oil. Full batch ingredient details are printed on the pack label.",
    allergensNote:
      "Contains mustard seeds. Prepared in a kitchen that handles spices and edible oils.",
    preparationInfo:
      "Washed, air-dried completely to remove surface moisture, and hand-tossed in small batches using traditional Rajasthani home-style pickling methods.",
    packagingDetails:
      "Available in 500g, 1kg, and 2kg food-grade sealed jars/packs. Larger bulk packets above 2kg are available on request.",
    storageInstructions:
      "Store in a cool, dry place away from direct sunlight. Always use a clean, dry spoon when serving.",
    faqs: [
      {
        question: "What packaging sizes and prices are available for Amla Pickle?",
        answer:
          "Standard sizes are 500g (₹200), 1kg (₹400), and 2kg (₹800). For larger packets above 2kg, use our bulk WhatsApp enquiry button.",
      },
      {
        question: "How should I store Amla Pickle after opening?",
        answer:
          "Keep the jar tightly closed in a cool, dry cupboard away from stove steam and always use a completely dry spoon.",
      },
    ],
    whatsappCustomMessage:
      "Hello Rajasthan Organics, I am interested in Homemade Amla Pickle (500g / 1kg / 2kg). Please share availability and delivery charges for my PIN code.",
    seo: {
      title: "Homemade Amla Pickle (आंवले का अचार) | Rajasthan Organics",
      metaDescription:
        "Order homemade Rajasthani amla pickle (आंवले का अचार) in 500g (₹200), 1kg (₹400) & 2kg (₹800) packs from Chittorgarh. Enquire on WhatsApp.",
      primaryKeyword: "Homemade amla pickle",
      secondaryKeywords: [
        "amla achar",
        "आंवले का अचार",
        "Rajasthani amla pickle",
      ],
    },
  },
  {
    id: "prod-mango-pickle",
    slug: "traditional-mango-pickle",
    name: "Raw Mango Pickle (Kairi Pickle)",
    hindiName: "आम का अचार (कैरी अचार)",
    shortDescription:
      "Classic Rajasthani raw mango achar coated in traditional spices and oil.",
    overview:
      "A timeless staple of Indian households, our Homemade Raw Mango Pickle (Kairi Pickle / आम का अचार) brings together firm raw mango pieces with a rich, aromatic spice blend. Available in 500g (₹200), 1kg (₹400), and 2kg (₹780) packs, with larger bulk quantities on request.",
    categorySlugs: [
      "mango-pickles",
      "homemade-pickles",
      "special-collections",
    ],
    primaryCategoryName: "Mango Pickles",
    primaryCategorySlug: "mango-pickles",
    productType: "Pickle",
    badgeLabel: "Homemade",
    bulkAvailable: true,
    sizes: [
      { label: "500g", price: 200, inStock: true },
      { label: "1kg", price: 400, inStock: true },
      { label: "2kg", price: 780, inStock: true },
    ],
    images: [
      {
        src: "/images/products/traditional-mango-pickle.jpg",
        alt: "Homemade Raw Mango Pickle (Kairi Pickle / आम का अचार) in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
      {
        src: "/images/editorial/homemade-collection.jpg",
        alt: "Raw Mango Pickle in homemade collection — Rajasthan Organics",
        label: "Collection View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    flavourProfile:
      "Bold, tangy raw green mango (kairi) layered with savoury, medium-spiced Rajasthani masala.",
    culinaryUses:
      "Ideal with dal-baati, plain parathas, thepla, dal-rice, and everyday lunch boxes.",
    ingredientsNote:
      "Prepared with raw mango (kairi) pieces, traditional pickling spices (mustard, fenugreek, fennel, chilli, turmeric), salt, and edible oil.",
    allergensNote:
      "Contains mustard seeds. Prepared in a kitchen that handles spices and edible oils.",
    preparationInfo:
      "Prepared using traditional sun-cured and small-batch home methods for authentic taste and firm texture.",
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
      "Hello Rajasthan Organics, I am interested in Homemade Raw Mango Pickle (Kairi Pickle) (500g / 1kg / 2kg). Please confirm availability and delivery charges.",
    seo: {
      title: "Homemade Raw Mango Pickle (आम का अचार) | Rajasthan Organics",
      metaDescription:
        "Order homemade Rajasthani kairi / mango pickle (आम का अचार) in 500g (₹200), 1kg (₹400) & 2kg (₹780) packs via WhatsApp.",
      primaryKeyword: "Homemade mango pickle",
      secondaryKeywords: [
        "aam ka achar",
        "Rajasthani kairi pickle",
        "आम का अचार",
      ],
    },
  },
  {
    id: "prod-turmeric-pickle",
    slug: "homemade-turmeric-pickle",
    name: "Turmeric Pickle",
    hindiName: "कच्ची हल्दी का अचार",
    shortDescription:
      "Traditional raw turmeric root pickle with balanced Rajasthani spices.",
    overview:
      "Crafted from fresh raw turmeric roots, our Homemade Turmeric Pickle (कच्ची हल्दी का अचार) offers a distinctive golden colour and warm, earthy flavour. Available in 500g (₹200), 1kg (₹400), and 2kg (₹800) packs, with larger quantities available on request.",
    categorySlugs: [
      "turmeric-pickles",
      "homemade-pickles",
      "natural-food-products",
    ],
    primaryCategoryName: "Turmeric Pickles",
    primaryCategorySlug: "turmeric-pickles",
    productType: "Pickle",
    badgeLabel: "Homemade",
    bulkAvailable: true,
    sizes: [
      { label: "500g", price: 200, inStock: true },
      { label: "1kg", price: 400, inStock: true },
      { label: "2kg", price: 800, inStock: true },
    ],
    images: [
      {
        src: "/images/products/homemade-turmeric-pickle.jpg",
        alt: "Homemade Raw Turmeric Pickle (कच्ची हल्दी का अचार) in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: true,
    isNewArrival: true,
    flavourProfile:
      "Earthy, slightly peppery fresh raw turmeric balanced with citrus tang and aromatic whole spices.",
    culinaryUses:
      "Traditionally enjoyed alongside bajra roti, makki roti, winter meals, and simple dal-chawal.",
    ingredientsNote:
      "Fresh raw turmeric (kachi haldi), traditional spices, salt, and edible oil. Exact ingredient list is provided on the jar label.",
    allergensNote:
      "May contain mustard seeds. Prepared in a kitchen that handles spices and edible oils.",
    preparationInfo:
      "Peeled, sliced, and pickled in small batches to preserve the natural crunch of raw turmeric.",
    packagingDetails:
      "Standard 500g, 1kg, and 2kg airtight food-grade packs. Larger packs above 2kg available on request.",
    storageInstructions:
      "Store in a cool, dry place away from moisture. Always use a dry spoon.",
    faqs: [
      {
        question: "What pack sizes and prices are available for Turmeric Pickle?",
        answer:
          "Turmeric Pickle is available in 500g (₹200), 1kg (₹400), and 2kg (₹800), plus larger bulk quantities on request via WhatsApp.",
      },
    ],
    whatsappCustomMessage:
      "Hello Rajasthan Organics, I am interested in Homemade Turmeric Pickle (500g / 1kg / 2kg). Please share availability and delivery charges.",
    seo: {
      title: "Raw Turmeric Pickle (कच्ची हल्दी का अचार) | Rajasthan Organics",
      metaDescription:
        "Order homemade raw turmeric pickle (kacchi haldi ka achar) in 500g (₹200), 1kg (₹400) & 2kg (₹800) packs from Chittorgarh.",
      primaryKeyword: "Raw turmeric pickle",
      secondaryKeywords: [
        "kacchi haldi ka achar",
        "haldi ka achar",
        "कच्ची हल्दी का अचार",
      ],
    },
  },
  {
    id: "prod-amla-murabba",
    slug: "amla-murabba",
    name: "Amla Murabba",
    hindiName: "आंवला मुरब्बा",
    shortDescription:
      "Traditional whole Indian gooseberry murabba prepared in small batches.",
    overview:
      "Our Homemade Amla Murabba (आंवला मुरब्बा) is prepared from whole, carefully selected Indian gooseberries slowly simmered for a rich, mellow sweetness. Available in 1kg (₹1,000), 2kg (₹1,800), and 5kg (₹4,500) packs, with larger bulk quantities available on request.",
    categorySlugs: [
      "amla-products",
      "natural-food-products",
      "special-collections",
    ],
    primaryCategoryName: "Amla Products",
    primaryCategorySlug: "amla-products",
    productType: "Murabba",
    badgeLabel: "Traditional",
    bulkAvailable: true,
    sizes: [
      { label: "1kg", price: 1000, inStock: true },
      { label: "2kg", price: 1800, inStock: true },
      { label: "5kg", price: 4500, inStock: true },
    ],
    images: [
      {
        src: "/images/products/amla-murabba.jpg",
        alt: "Homemade Amla Murabba (आंवला मुरब्बा) in a clear glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: true,
    flavourProfile:
      "Sweet, mellow, and tender whole gooseberries with a delicate natural tart finish.",
    culinaryUses:
      "Enjoyed as a traditional sweet accompaniment after meals or alongside breakfast rotis.",
    ingredientsNote:
      "Prepared with whole Indian gooseberries (amla) and traditional sweetening syrup. Full batch ingredient list is printed on the pack.",
    allergensNote:
      "Prepared in a traditional kitchen facility that handles spices and food ingredients.",
    preparationInfo:
      "Slow-cooked in small batches so whole amla fruits remain tender and evenly infused.",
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
      "Hello Rajasthan Organics, I am interested in Homemade Amla Murabba (1kg / 2kg / 5kg). Please confirm availability and delivery charges.",
    seo: {
      title: "Buy Homemade Amla Murabba Online | Rajasthan Organics",
      metaDescription:
        "Buy homemade Amla Murabba (आंवला मुरब्बा) in 1kg (₹1,000), 2kg (₹1,800) and 5kg (₹4,500) packs from Rajasthan Organics, Chittorgarh.",
      primaryKeyword: "Buy amla murabba online",
      secondaryKeywords: [
        "homemade amla murabba",
        "amla murabba price",
        "आंवला मुरब्बा",
      ],
    },
  },
  {
    id: "prod-green-chilli-pickle",
    slug: "green-chilli-pickle",
    name: "Mirchi Pickle",
    hindiName: "हरी मिर्च का अचार",
    shortDescription:
      "Homemade green chillies pickled with mustard, fennel, and warm spices.",
    overview:
      "Crafted for spice lovers, our Homemade Mirchi Pickle (हरी मिर्च का अचार) pairs fresh green chillies with coarse-ground mustard and fennel spices. Available in 1kg (₹200), 2kg (₹380), and 5kg (₹900) packs, with larger quantities on request.",
    categorySlugs: [
      "green-chilli-pickles",
      "homemade-pickles",
    ],
    primaryCategoryName: "Mirchi Pickles",
    primaryCategorySlug: "green-chilli-pickles",
    productType: "Pickle",
    badgeLabel: "Homemade",
    bulkAvailable: true,
    sizes: [
      { label: "1kg", price: 200, inStock: true },
      { label: "2kg", price: 380, inStock: true },
      { label: "5kg", price: 900, inStock: true },
    ],
    images: [
      {
        src: "/images/products/green-chilli-pickle.jpg",
        alt: "Homemade Mirchi Pickle (हरी मिर्च का अचार) in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: true,
    isNewArrival: true,
    flavourProfile:
      "Crisp, lively green chilli heat balanced with aromatic roasted fennel and mustard seeds.",
    culinaryUses:
      "Adds instant spice and crunch to besan chilla, dal-roti, poha, and curd rice.",
    ingredientsNote:
      "Fresh green chillies, traditional pickling spices (mustard, fennel), salt, and edible oil.",
    allergensNote:
      "Contains mustard seeds. Prepared in a kitchen that handles spices and edible oils.",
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
      "Hello Rajasthan Organics, I am interested in Homemade Mirchi Pickle (1kg / 2kg / 5kg). Please share availability and delivery charges.",
    seo: {
      title: "Homemade Green Chilli Pickle (हरी मिर्च) | Rajasthan Organics",
      metaDescription:
        "Order homemade green chilli / mirchi pickle (हरी मिर्च का अचार) in 1kg (₹200), 2kg (₹380) & 5kg (₹900) packs via WhatsApp.",
      primaryKeyword: "Green chilli pickle",
      secondaryKeywords: [
        "hari mirch ka achar",
        "mirchi pickle",
        "हरी मिर्च का अचार",
      ],
    },
  },
  {
    id: "prod-moringa-powder",
    slug: "moringa-powder",
    name: "Moringa Powder",
    hindiName: "सहजन / मोरिंगा पाउडर",
    shortDescription:
      "Farm-grown moringa leaf powder shade-dried in small batches.",
    overview:
      "Our Moringa Leaf Powder (सहजन पाउडर) is prepared from moringa leaves cultivated on our own farm in Chittorgarh, carefully cleaned, shade-dried, and finely ground. Available in 100g (₹150), 500g (₹700), and 1kg (₹1,300) packs, with larger quantities available on request.",
    categorySlugs: [
      "natural-food-products",
      "special-collections",
    ],
    primaryCategoryName: "Natural Food Products",
    primaryCategorySlug: "natural-food-products",
    productType: "Natural Powder",
    badgeLabel: "Farm-Grown",
    bulkAvailable: true,
    sizes: [
      { label: "100g", price: 150, inStock: true },
      { label: "500g", price: 700, inStock: true },
      { label: "1kg", price: 1300, inStock: true },
    ],
    images: [
      {
        src: "/images/products/moringa-powder.jpg",
        alt: "Farm-Grown Moringa Leaf Powder (सहजन पाउडर) in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: true,
    flavourProfile:
      "Mild, earthy green leaf flavour similar to dried spinach or matcha.",
    culinaryUses:
      "Stir a small pinch into roti/paratha dough, warm dal, vegetable soups, chutneys, or smoothies.",
    ingredientsNote:
      "Shade-dried moringa (drumstick) leaves sourced from our farm. Full batch details are printed on the pack label.",
    allergensNote:
      "Single-ingredient leaf powder. Packed in a facility that handles traditional spices.",
    preparationInfo:
      "Harvested, washed, shade-dried to retain natural green colour, and finely ground in small batches.",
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
      "Hello Rajasthan Organics, I am interested in Moringa Leaf Powder (100g / 500g / 1kg). Please confirm availability and delivery charges.",
    seo: {
      title: "Moringa Leaf Powder (Sahjan Powder) | Rajasthan Organics",
      metaDescription:
        "Order farm-grown moringa leaf powder (सहजन पाउडर) in 100g (₹150), 500g (₹700) & 1kg (₹1,300) packs from Chittorgarh via WhatsApp.",
      primaryKeyword: "Moringa leaf powder",
      secondaryKeywords: [
        "sahjan powder",
        "moringa powder online",
        "सहजन पाउडर",
      ],
    },
  },
  {
    id: "prod-lemon-pickle",
    slug: "lemon-pickle",
    name: "Lemon Pickle",
    hindiName: "नींबू का अचार",
    shortDescription:
      "Tangy homemade lemon pickle prepared with traditional Indian spices.",
    overview:
      "Our Homemade Lemon Pickle (नींबू का अचार) delivers bright citrus tang balanced with warm, aromatic spices. Available in 1kg (₹300), 2kg (₹580), and 5kg (₹1,350) packs, with larger quantities available on request.",
    categorySlugs: [
      "lemon-pickles",
      "homemade-pickles",
    ],
    primaryCategoryName: "Lemon Pickles",
    primaryCategorySlug: "lemon-pickles",
    productType: "Pickle",
    badgeLabel: "Homemade",
    bulkAvailable: true,
    sizes: [
      { label: "1kg", price: 300, inStock: true },
      { label: "2kg", price: 580, inStock: true },
      { label: "5kg", price: 1350, inStock: true },
    ],
    images: [
      {
        src: "/images/products/lemon-pickle.jpg",
        alt: "Homemade Lemon Pickle (नींबू का अचार) in glass jar — Rajasthan Organics",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: false,
    isNewArrival: false,
    flavourProfile:
      "Zesty, mellowed citrus tang paired with warm traditional Indian spices.",
    culinaryUses:
      "Delicious with khichdi, stuffed parathas, curd rice, and everyday home meals.",
    ingredientsNote:
      "Fresh lemons, traditional Indian spices, salt, and edible oil. Detailed ingredient list is shared on the product label.",
    allergensNote:
      "Prepared in a kitchen that handles mustard seeds and traditional spices.",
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
      "Hello Rajasthan Organics, I am interested in Homemade Lemon Pickle (1kg / 2kg / 5kg). Please share availability and delivery charges.",
    seo: {
      title: "Homemade Lemon Pickle (नींबू का अचार) | Rajasthan Organics",
      metaDescription:
        "Order homemade lemon pickle (nimbu ka achar / नींबू का अचार) in 1kg (₹300), 2kg (₹580) & 5kg (₹1,350) packs from Chittorgarh.",
      primaryKeyword: "Homemade lemon pickle",
      secondaryKeywords: [
        "nimbu ka achar",
        "lemon pickle online",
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
