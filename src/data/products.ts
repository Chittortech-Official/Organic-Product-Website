export interface ProductSize {
  label: string;
  price: number;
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
  productType: "Pickle" | "Spice" | "Masala" | "Natural Powder";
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
    name: "Homemade Amla Pickle",
    shortDescription:
      "Traditional Indian gooseberry pickle prepared with balanced spices for everyday meals.",
    overview:
      "Our Homemade Amla Pickle is prepared in small batches using whole Indian gooseberries and classic pantry spices. Designed for everyday pairing with rotis, parathas, and dal-chawal, it brings a familiar tangy and mildly spiced profile to your dining table.",
    categorySlugs: [
      "homemade-pickles",
      "amla-products",
      "natural-food-products",
      "traditional-homemade-products",
      "special-collections",
    ],
    primaryCategoryName: "Amla Products",
    productType: "Pickle",
    sizes: [
      { label: "250g", price: 199, inStock: true },
      { label: "500g", price: 369, inStock: true },
      { label: "1kg", price: 689, inStock: true },
    ],
    images: [
      {
        src: "/images/products/homemade-amla-pickle.jpg",
        alt: "Homemade Amla Pickle in a clear glass jar",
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
      "Prepared with Indian gooseberry (amla), traditional whole spices, and edible oil. Exact batch ingredient list is printed on the product label and shared on WhatsApp upon enquiry.",
    preparationInfo:
      "Prepared in small batches following traditional home-style pickling methods with attention to cleanliness and flavour balance.",
    packagingDetails:
      "Packed in food-grade sealed jars to help retain freshness and prevent leakage during transit.",
    storageInstructions:
      "Store in a cool, dry place away from direct sunlight. Always use a clean, dry spoon when serving.",
    faqs: [
      {
        question: "What sizes are available for Homemade Amla Pickle?",
        answer:
          "It is available in 250g, 500g, and 1kg jar options. You can select your preferred size and click Order on WhatsApp to confirm availability.",
      },
      {
        question: "How should I store the pickle after opening?",
        answer:
          "Keep the jar tightly closed in a cool, dry place and always use a dry spoon.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in Homemade Amla Pickle. Please share its price, available sizes and ordering details.",
    seo: {
      title: "Homemade Amla Pickle | Rajasthan Organics",
      metaDescription:
        "Explore our traditional homemade amla pickle. Check available sizes (250g, 500g, 1kg), product information and ordering details via WhatsApp.",
      primaryKeyword: "Homemade Amla Pickle",
      secondaryKeywords: [
        "Amla Pickle",
        "Amla Pickle Online",
        "Indian Gooseberry Pickle",
      ],
    },
  },
  {
    id: "prod-mango-pickle",
    slug: "traditional-mango-pickle",
    name: "Traditional Mango Pickle",
    shortDescription:
      "Classic raw mango achar coated in aromatic spices and traditional oil.",
    overview:
      "A timeless staple of Indian households, our Traditional Mango Pickle brings together firm raw mango pieces with a rich, aromatic spice blend. Carefully prepared to deliver a balanced tangy and savoury taste alongside daily meals.",
    categorySlugs: [
      "homemade-pickles",
      "mango-pickles",
      "traditional-homemade-products",
      "special-collections",
    ],
    primaryCategoryName: "Mango Pickles",
    productType: "Pickle",
    sizes: [
      { label: "250g", price: 189, inStock: true },
      { label: "500g", price: 349, inStock: true },
      { label: "1kg", price: 649, inStock: true },
    ],
    images: [
      {
        src: "/images/products/traditional-mango-pickle.jpg",
        alt: "Traditional Mango Pickle in glass jar with raw mango",
        label: "Main Product View",
      },
      {
        src: "/images/editorial/homemade-collection.jpg",
        alt: "Traditional Mango Pickle in homemade collection",
        label: "Collection View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    ingredientsNote:
      "Prepared with raw mango pieces, traditional pickling spices, and edible oil. Full ingredient details are provided on the pack.",
    preparationInfo:
      "Prepared using traditional sun-cured and small-batch home methods for authentic taste and texture.",
    packagingDetails:
      "Supplied in securely sealed, food-safe jars suitable for home pantries and gifting.",
    storageInstructions:
      "Keep in a cool, dry place. Use a clean, dry spoon every time to maintain freshness.",
    faqs: [
      {
        question: "How do I order Traditional Mango Pickle?",
        answer:
          "Select your desired weight (250g, 500g, or 1kg) and click the Order on WhatsApp button to message us directly.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in your Homemade Mango Pickle. Please share the price and available sizes.",
    seo: {
      title: "Traditional Mango Pickle | Rajasthan Organics",
      metaDescription:
        "Explore Traditional Mango Pickle prepared with classic Indian spices. Check jar sizes, prices and order directly on WhatsApp.",
      primaryKeyword: "Homemade Mango Pickle",
      secondaryKeywords: ["Traditional Mango Pickle", "Mango Achar"],
    },
  },
  {
    id: "prod-turmeric-pickle",
    slug: "homemade-turmeric-pickle",
    name: "Homemade Turmeric Pickle",
    shortDescription:
      "Earthy raw turmeric root pickle with warm, traditional Indian spices.",
    overview:
      "Crafted from fresh raw turmeric roots, our Homemade Turmeric Pickle offers a distinctive golden colour and warm, peppery flavour. A popular seasonal favourite that pairs wonderfully with hot rotis and simple home meals.",
    categorySlugs: [
      "homemade-pickles",
      "turmeric-pickles",
      "natural-food-products",
      "traditional-homemade-products",
    ],
    primaryCategoryName: "Turmeric Pickles",
    productType: "Pickle",
    sizes: [
      { label: "250g", price: 219, inStock: true },
      { label: "500g", price: 399, inStock: true },
    ],
    images: [
      {
        src: "/images/products/homemade-turmeric-pickle.jpg",
        alt: "Homemade Turmeric Pickle in glass jar",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: true,
    isNewArrival: true,
    ingredientsNote:
      "Made with fresh raw turmeric, traditional spices, and edible oil. Exact ingredient list is provided on the jar label.",
    preparationInfo:
      "Sliced and pickled in small batches to preserve the natural texture of raw turmeric.",
    packagingDetails:
      "Packed in airtight food-grade jars for safe delivery and convenient storage.",
    storageInstructions:
      "Store in a cool, dry place away from moisture. Always use a dry spoon.",
    faqs: [
      {
        question: "Is Homemade Turmeric Pickle available year-round?",
        answer:
          "Availability may vary by seasonal batch. Message us on WhatsApp to check current stock.",
      },
    ],
    seo: {
      title: "Homemade Turmeric Pickle | Rajasthan Organics",
      metaDescription:
        "Discover Homemade Turmeric Pickle prepared from fresh raw turmeric and traditional spices. Check sizes and enquire on WhatsApp.",
      primaryKeyword: "Turmeric Pickle",
      secondaryKeywords: ["Homemade Turmeric Pickle", "Haldi Pickle"],
    },
  },
  {
    id: "prod-lemon-pickle",
    slug: "lemon-pickle",
    name: "Lemon Pickle",
    shortDescription:
      "Zesty, tangy homemade lemon pickle with a rich traditional masala.",
    overview:
      "Our Homemade Lemon Pickle delivers bright citrus tang balanced with warm, aromatic spices. Prepared with care for everyday dining, it adds instant zest to plain rice, khichdi, and parathas.",
    categorySlugs: [
      "homemade-pickles",
      "lemon-pickles",
      "traditional-homemade-products",
    ],
    primaryCategoryName: "Lemon Pickles",
    productType: "Pickle",
    sizes: [
      { label: "250g", price: 179, inStock: true },
      { label: "500g", price: 329, inStock: true },
      { label: "1kg", price: 619, inStock: true },
    ],
    images: [
      {
        src: "/images/products/lemon-pickle.jpg",
        alt: "Homemade Lemon Pickle in glass jar",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: false,
    isNewArrival: false,
    isSpecialOffer: true,
    offerLabel: "Popular Pick",
    ingredientsNote:
      "Prepared with fresh lemons and traditional Indian spices. Detailed ingredient list is shared on the product label.",
    preparationInfo:
      "Cured slowly in small batches to develop a rich, mellow citrus flavour.",
    packagingDetails:
      "Packed in sealed glass/food-grade jars designed for leak-free handling.",
    storageInstructions:
      "Store in a cool, dry spot. Keep the lid tightly closed and use a dry spoon.",
    faqs: [
      {
        question: "What jar sizes are available for Lemon Pickle?",
        answer: "Available in 250g, 500g, and 1kg sizes.",
      },
    ],
    seo: {
      title: "Homemade Lemon Pickle | Rajasthan Organics",
      metaDescription:
        "Explore Homemade Lemon Pickle prepared in small batches. View sizes, pricing and order on WhatsApp.",
      primaryKeyword: "Homemade Lemon Pickle",
      secondaryKeywords: ["Lemon Pickle", "Nimbu Achar"],
    },
  },
  {
    id: "prod-green-chilli-pickle",
    slug: "green-chilli-pickle",
    name: "Green Chilli Pickle",
    shortDescription:
      "Crisp green chillies pickled with mustard, fennel, and warm spices.",
    overview:
      "Crafted for spice lovers, our Green Chilli Pickle pairs fresh green chillies with coarse-ground mustard and fennel spices. It brings a lively, flavourful kick to any meal.",
    categorySlugs: [
      "homemade-pickles",
      "green-chilli-pickles",
      "traditional-homemade-products",
    ],
    primaryCategoryName: "Green Chilli Pickles",
    productType: "Pickle",
    sizes: [
      { label: "250g", price: 179, inStock: true },
      { label: "500g", price: 329, inStock: true },
    ],
    images: [
      {
        src: "/images/products/green-chilli-pickle.jpg",
        alt: "Homemade Green Chilli Pickle in glass jar",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: false,
    isNewArrival: true,
    ingredientsNote:
      "Prepared with fresh green chillies, traditional pickling spices, and edible oil.",
    preparationInfo:
      "Prepared in small batches to retain crispness and balanced spice aroma.",
    packagingDetails: "Sealed food-grade jar packaging.",
    storageInstructions:
      "Store in a cool, dry place. Always use a clean, dry spoon.",
    faqs: [
      {
        question: "How spicy is the Green Chilli Pickle?",
        answer:
          "It has a medium-to-high spice level balanced with aromatic pickling spices. Feel free to ask us on WhatsApp before ordering.",
      },
    ],
    seo: {
      title: "Homemade Green Chilli Pickle | Rajasthan Organics",
      metaDescription:
        "Explore Homemade Green Chilli Pickle with traditional mustard and fennel spices. Check sizes and order on WhatsApp.",
      primaryKeyword: "Green Chilli Pickle",
      secondaryKeywords: ["Homemade Green Chilli Pickle", "Mirch Achar"],
    },
  },
  {
    id: "prod-mixed-veg-pickle",
    slug: "mixed-vegetable-pickle",
    name: "Mixed Vegetable Pickle",
    shortDescription:
      "Crunchy seasonal vegetables tossed in a classic homemade spice blend.",
    overview:
      "Our Mixed Vegetable Pickle combines crisp seasonal vegetables in a hearty, traditional masala. Each spoonful offers a satisfying crunch and well-rounded spice flavour.",
    categorySlugs: [
      "homemade-pickles",
      "mixed-vegetable-pickles",
      "traditional-homemade-products",
    ],
    primaryCategoryName: "Mixed Vegetable Pickles",
    productType: "Pickle",
    sizes: [
      { label: "250g", price: 185, inStock: true },
      { label: "500g", price: 339, inStock: true },
      { label: "1kg", price: 629, inStock: true },
    ],
    images: [
      {
        src: "/images/products/mixed-vegetable-pickle.jpg",
        alt: "Homemade Mixed Vegetable Pickle in glass jar",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: true,
    isNewArrival: false,
    ingredientsNote:
      "Prepared with assorted seasonal vegetables, traditional spices, and edible oil.",
    preparationInfo:
      "Prepared in small batches for consistent crunch and flavour.",
    packagingDetails: "Airtight, food-safe jar packaging.",
    storageInstructions:
      "Keep away from moisture and direct sunlight. Use a dry spoon.",
    faqs: [
      {
        question: "What vegetables are typically included?",
        answer:
          "Seasonal batches typically include carrot, cauliflower, turnip, and raw mango. Confirm current batch details on WhatsApp.",
      },
    ],
    seo: {
      title: "Mixed Vegetable Pickle | Rajasthan Organics",
      metaDescription:
        "Explore Homemade Mixed Vegetable Pickle prepared with seasonal vegetables and traditional spices. Order directly on WhatsApp.",
      primaryKeyword: "Mixed Vegetable Pickle",
      secondaryKeywords: ["Homemade Mix Achar", "Traditional Indian Pickles"],
    },
  },
  {
    id: "prod-turmeric-powder",
    slug: "homemade-turmeric-powder",
    name: "Homemade Turmeric Powder",
    shortDescription:
      "Vibrant, aromatic golden haldi powder for everyday Indian cooking.",
    overview:
      "Our Homemade Turmeric Powder (Haldi) is carefully prepared to bring rich natural colour and warm earthy aroma to your daily dals, curries, and tadkas.",
    categorySlugs: [
      "spices-and-masalas",
      "traditional-spices",
      "natural-food-products",
      "special-collections",
    ],
    primaryCategoryName: "Traditional Spices",
    productType: "Spice",
    sizes: [
      { label: "200g", price: 139, inStock: true },
      { label: "500g", price: 319, inStock: true },
    ],
    images: [
      {
        src: "/images/products/homemade-turmeric-powder.jpg",
        alt: "Homemade Turmeric Powder in glass jar with turmeric root",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    ingredientsNote:
      "Single-spice turmeric powder. Batch details are listed on the packaging.",
    preparationInfo:
      "Cleaned, dried, and ground in small batches to preserve natural colour and aroma.",
    packagingDetails:
      "Moisture-protected sealed packaging to maintain freshness.",
    storageInstructions:
      "Store in an airtight container in a cool, dry place away from steam and sunlight.",
    faqs: [
      {
        question: "What pack sizes are available for Turmeric Powder?",
        answer: "Available in 200g and 500g packs.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I would like to know more about your Homemade Turmeric Powder. Please share the price and product details.",
    seo: {
      title: "Homemade Turmeric Powder | Rajasthan Organics",
      metaDescription:
        "Discover Homemade Turmeric Powder (Haldi) for everyday Indian cooking. Check pack sizes and enquire on WhatsApp.",
      primaryKeyword: "Homemade Turmeric Powder",
      secondaryKeywords: ["Haldi Powder", "Homemade Spices"],
    },
  },
  {
    id: "prod-red-chilli-powder",
    slug: "homemade-red-chilli-powder",
    name: "Homemade Red Chilli Powder",
    shortDescription:
      "Rich crimson lal mirch powder for authentic colour and balanced heat.",
    overview:
      "Prepared from carefully selected dried red chillies, our Homemade Red Chilli Powder adds vibrant colour and clean, balanced heat to curries, chutneys, and dry sabzis.",
    categorySlugs: [
      "spices-and-masalas",
      "traditional-spices",
      "natural-food-products",
    ],
    primaryCategoryName: "Traditional Spices",
    productType: "Spice",
    sizes: [
      { label: "200g", price: 149, inStock: true },
      { label: "500g", price: 339, inStock: true },
    ],
    images: [
      {
        src: "/images/products/homemade-red-chilli-powder.jpg",
        alt: "Homemade Red Chilli Powder in glass jar",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: false,
    isNewArrival: true,
    ingredientsNote: "Ground dried red chillies. Full pack details provided on label.",
    preparationInfo:
      "Sorted and ground in small batches for consistent colour and aroma.",
    packagingDetails: "Sealed, moisture-resistant food-grade packaging.",
    storageInstructions:
      "Keep in an airtight container in a cool, dark cupboard.",
    faqs: [
      {
        question: "How can I enquire about bulk or family packs?",
        answer:
          "Click Order on WhatsApp and let us know your required quantity—we will be happy to assist.",
      },
    ],
    seo: {
      title: "Homemade Red Chilli Powder | Rajasthan Organics",
      metaDescription:
        "Explore Homemade Red Chilli Powder prepared for everyday Indian kitchens. Check pack sizes and order via WhatsApp.",
      primaryKeyword: "Red Chilli Powder",
      secondaryKeywords: ["Homemade Red Chilli Powder", "Lal Mirch Powder"],
    },
  },
  {
    id: "prod-traditional-spice-mix",
    slug: "traditional-spice-mix",
    name: "Traditional Spice Mix",
    shortDescription:
      "Aromatic homemade masala blend crafted for everyday Indian dishes.",
    overview:
      "Our Traditional Spice Mix brings together warm, aromatic whole spices into a balanced everyday masala. Ideal for finishing dals, vegetable curries, and festive recipes.",
    categorySlugs: [
      "spices-and-masalas",
      "masalas",
      "traditional-homemade-products",
      "special-collections",
    ],
    primaryCategoryName: "Masalas",
    productType: "Masala",
    sizes: [
      { label: "100g", price: 129, inStock: true },
      { label: "250g", price: 279, inStock: true },
    ],
    images: [
      {
        src: "/images/products/traditional-spice-mix.jpg",
        alt: "Traditional Spice Mix in glass jar with whole spices",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    isSpecialOffer: true,
    offerLabel: "Kitchen Essential",
    ingredientsNote:
      "A traditional blend of whole Indian spices. Exact spice composition is printed on the label.",
    preparationInfo:
      "Slow-roasted and ground in small batches to lock in natural spice oils and aroma.",
    packagingDetails: "Airtight sealed packaging to preserve freshness.",
    storageInstructions:
      "Store tightly sealed in a cool, dry place away from direct heat.",
    faqs: [
      {
        question: "How is Traditional Spice Mix best used?",
        answer:
          "Add a small pinch towards the end of cooking curries, dals, or dry vegetable dishes for a warm aromatic finish.",
      },
    ],
    seo: {
      title: "Traditional Spice Mix | Rajasthan Organics",
      metaDescription:
        "Discover Traditional Spice Mix (Homemade Masala) prepared in small batches. View sizes and order directly on WhatsApp.",
      primaryKeyword: "Traditional Indian Masala",
      secondaryKeywords: ["Homemade Masala", "Traditional Spice Mix"],
    },
  },
  {
    id: "prod-moringa-powder",
    slug: "moringa-powder",
    name: "Moringa Powder",
    shortDescription:
      "Fine green moringa leaf powder prepared in small batches for everyday pantry use.",
    overview:
      "Our Moringa Powder is prepared from carefully cleaned and shade-dried moringa leaves, finely ground into a vibrant green powder. Suitable for everyday kitchen use—stir into warm water, smoothies, soups, or daily home recipes.",
    categorySlugs: [
      "natural-food-products",
      "traditional-homemade-products",
      "special-collections",
    ],
    primaryCategoryName: "Natural Food Products",
    productType: "Natural Powder",
    sizes: [
      { label: "100g", price: 159, inStock: true },
      { label: "250g", price: 349, inStock: true },
      { label: "500g", price: 649, inStock: true },
    ],
    images: [
      {
        src: "/images/products/moringa-powder.jpg",
        alt: "Moringa Powder in a clear glass jar with fresh moringa leaves",
        label: "Main Product View",
      },
    ],
    availability: "In Stock",
    isBestseller: false,
    isFeatured: true,
    isNewArrival: true,
    isSpecialOffer: false,
    ingredientsNote:
      "Prepared from dried moringa leaves. Full batch details are printed on the pack label and shared on WhatsApp upon enquiry.",
    preparationInfo:
      "Cleaned, dried, and finely ground in small batches to retain natural green colour and aroma.",
    packagingDetails:
      "Packed in airtight, moisture-resistant food-grade jars or pouches to preserve freshness.",
    storageInstructions:
      "Store in an airtight container in a cool, dry place away from direct sunlight and moisture.",
    faqs: [
      {
        question: "What pack sizes are available for Moringa Powder?",
        answer:
          "It is available in 100g, 250g, and 500g options. Select your preferred size and click Order on WhatsApp to confirm availability.",
      },
      {
        question: "How should I store Moringa Powder?",
        answer:
          "Keep the container tightly sealed in a cool, dry cupboard and always use a dry spoon.",
      },
    ],
    whatsappCustomMessage:
      "Hello, I am interested in Moringa Powder. Please share the available pack sizes, price and ordering details.",
    seo: {
      title: "Moringa Powder | Rajasthan Organics",
      metaDescription:
        "Explore Moringa Powder prepared in small batches at Rajasthan Organics. Check available sizes (100g, 250g, 500g) and order directly via WhatsApp.",
      primaryKeyword: "Moringa Powder",
      secondaryKeywords: [
        "Homemade Moringa Powder",
        "Moringa Leaf Powder",
        "Natural Food Products",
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

export function getLowestPrice(product: Product): number {
  return Math.min(...product.sizes.map((s) => s.price));
}
