export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  publishedAt: string;
  readTime: string;
  author: string;
  category: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedProductSlugs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-our-amla-pickle-is-made",
    title: "How Rajasthan Organics Prepares Homemade Amla Pickle",
    seoTitle: "How Our Homemade Amla Pickle Is Made | Rajasthan Organics",
    metaDescription:
      "See how Rajasthan Organics prepares small-batch homemade amla pickle (आंवले का अचार) in Chittorgarh using seasonal gooseberries and roasted spices.",
    publishedAt: "2026-12-01",
    readTime: "4 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Amla Products",
    coverImage: "/images/products/homemade-amla-pickle.jpg",
    coverAlt: "Homemade Amla Pickle in a clear glass jar — Rajasthan Organics",
    excerpt:
      "From selecting firm seasonal Indian gooseberries to balancing roasted mustard, fennel, and fenugreek spices—a look inside our small-batch amla achar.",
    sections: [
      {
        heading: "Selecting & Drying Seasonal Amla",
        paragraphs: [
          "Great homemade amla pickle (आंवले का अचार) starts with firm, unblemished Indian gooseberries harvested in season. In Chittorgarh, each batch is washed thoroughly and air-dried completely so no surface moisture remains.",
        ],
      },
      {
        heading: "Coarse-Ground Spices & Small-Batch Curing",
        paragraphs: [
          "Whole pantry spices—including mustard, fenugreek, fennel, and turmeric—are lightly roasted to bring out their natural aroma before being coarsely ground.",
          "The amla pieces are tossed with the spice blend and edible oil, then packed into clean, sealed food-grade jars ready for your dining table.",
        ],
      },
    ],
    relatedProductSlugs: ["homemade-amla-pickle", "amla-murabba"],
  },
  {
    slug: "raw-turmeric-pickle-recipe",
    title: "Traditional Raw Turmeric (Kachi Haldi) Pickle Guide",
    seoTitle: "Raw Turmeric Pickle Guide (Kachi Haldi) | Rajasthan Organics",
    metaDescription:
      "Discover how traditional kachi haldi ka achar (कच्ची हल्दी का अचार) is prepared with fresh raw turmeric roots and warm Rajasthani spices.",
    publishedAt: "2026-12-04",
    readTime: "4 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Traditional Pickles",
    coverImage: "/images/products/homemade-turmeric-pickle.jpg",
    coverAlt: "Homemade Raw Turmeric Pickle jar — Rajasthan Organics",
    excerpt:
      "Earthy, vibrant, and deeply aromatic—kachi haldi ka achar is a winter favourite across Rajasthani kitchens, pairing wonderfully with hot rotis and bajra.",
    sections: [
      {
        heading: "Preparing Fresh Raw Turmeric Roots",
        paragraphs: [
          "Unlike dried turmeric powder, raw turmeric (kachi haldi) has a crisp bite and bright golden-orange colour. Roots are peeled, washed, and sliced into even pieces before drying off all moisture.",
        ],
      },
      {
        heading: "Balancing Earthy Spice Notes",
        paragraphs: [
          "In traditional Rajasthani kitchens, raw turmeric is paired with mustard seeds, fenugreek, red chilli, and a touch of citrus tang. Resting the pickle allows the spices to mellow and coat every slice evenly.",
        ],
      },
    ],
    relatedProductSlugs: ["homemade-turmeric-pickle", "homemade-amla-pickle"],
  },
  {
    slug: "how-to-store-pickle-for-a-year",
    title: "How to Store Homemade Pickle Safely",
    seoTitle: "How to Store Homemade Pickle Safely | Rajasthan Organics",
    metaDescription:
      "Practical kitchen habits to store homemade Indian pickles properly so they stay fresh, aromatic, and flavourful for longer.",
    publishedAt: "2026-12-06",
    readTime: "3 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Kitchen Care",
    coverImage: "/images/editorial/homemade-collection.jpg",
    coverAlt: "Glass jars of homemade Indian pickles stored cleanly — Rajasthan Organics",
    excerpt:
      "Simple everyday habits—from using a dry spoon to keeping jars away from stove steam—help homemade pickles retain their taste and texture.",
    sections: [
      {
        heading: "1. Keep Moisture Completely Out",
        paragraphs: [
          "Moisture is the main cause of spoilage in homemade achar. Always use a clean, bone-dry spoon when serving, and wipe the jar rim if needed before closing the lid tightly.",
        ],
      },
      {
        heading: "2. Store in a Cool, Dark Cupboard",
        paragraphs: [
          "Keep your main pickle jar in a cool, dry shelf away from direct sunlight and cooking steam. For daily meals, transfer a week's portion into a smaller dining-table jar.",
        ],
      },
    ],
    relatedProductSlugs: [
      "traditional-mango-pickle",
      "homemade-amla-pickle",
      "lemon-pickle",
    ],
  },
  {
    slug: "ways-to-use-moringa-powder-in-cooking",
    title: "Simple Ways to Use Moringa Powder in Everyday Cooking",
    seoTitle: "Ways to Use Moringa Powder in Cooking | Rajasthan Organics",
    metaDescription:
      "Easy everyday ways to add farm-grown moringa leaf powder (सहजन पाउडर) to rotis, dals, soups, chutneys, and smoothies in an Indian kitchen.",
    publishedAt: "2026-12-08",
    readTime: "4 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Farm Produce",
    coverImage: "/images/products/moringa-powder.jpg",
    coverAlt: "Moringa Leaf Powder in glass jar — Rajasthan Organics",
    excerpt:
      "Moringa leaf powder (sahjan powder) blends effortlessly into everyday Indian home cooking—from kneading into paratha dough to stirring into warm dal.",
    sections: [
      {
        heading: "1. Knead Into Roti or Paratha Dough",
        paragraphs: [
          "Add half a teaspoon of moringa powder per cup of whole wheat flour along with a pinch of ajwain and salt for vibrant green rotis or parathas.",
        ],
      },
      {
        heading: "2. Stir Into Dals, Soups & Chutneys",
        paragraphs: [
          "Mix a small pinch into finished dal, vegetable soups, or fresh coriander-mint chutney right before serving so its natural green colour stays bright.",
        ],
      },
    ],
    relatedProductSlugs: ["moringa-powder", "homemade-amla-pickle"],
  },
  {
    slug: "rajasthani-pickle-traditions",
    title: "Different Types of Traditional Rajasthani Pickles",
    seoTitle: "Traditional Rajasthani Pickles & Achar | Rajasthan Organics",
    metaDescription:
      "Explore the heritage of Rajasthani homemade pickles—from raw mango and amla to stuffed green chilli, lemon, and kachi haldi achar.",
    publishedAt: "2026-12-10",
    readTime: "4 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Traditions",
    coverImage: "/images/products/traditional-mango-pickle.jpg",
    coverAlt: "Traditional Rajasthani Mango Pickle jar — Rajasthan Organics",
    excerpt:
      "In Rajasthan, achar is more than a side dish—it is a craft of sun-curing, whole-spice roasting, and seasonal preservation passed down through families.",
    sections: [
      {
        heading: "Built for Warm Climates & Everyday Travel",
        paragraphs: [
          "Traditional Rajasthani pickles rely on sun-drying, mustard oil, and generous whole spices so a small spoonful brings bold, familiar flavour to simple dal-baati, khichdi, or travel tiffins.",
        ],
      },
      {
        heading: "Seasonal Staples Across the Year",
        paragraphs: [
          "Summer brings raw mango (aam ka achar) and lemon pickles, while winter brings fresh amla and raw turmeric (kachi haldi)—each crafted to match the season's produce.",
        ],
      },
    ],
    relatedProductSlugs: [
      "traditional-mango-pickle",
      "green-chilli-pickle",
      "lemon-pickle",
    ],
  },
  {
    slug: "choosing-pickle-gift-hampers",
    title: "Traditional Rajasthani Food Gift Ideas & Pickle Hampers",
    seoTitle: "Rajasthani Pickle Gift Ideas & Hampers | Rajasthan Organics",
    metaDescription:
      "Planning wedding return gifts or festive food hampers? Learn how to choose homemade pickle and murabba combo packs from Rajasthan Organics.",
    publishedAt: "2026-12-12",
    readTime: "3 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Gifting & Bulk",
    coverImage: "/images/editorial/homemade-collection.jpg",
    coverAlt: "Assorted homemade pickles for gifting — Rajasthan Organics",
    excerpt:
      "Thoughtful, practical, and universally loved—curated assortments of homemade pickles and Amla Murabba make memorable wedding return gifts and festive hampers.",
    sections: [
      {
        heading: "Pair Classic & Seasonal Flavours",
        paragraphs: [
          "A balanced gift box typically pairs an all-time favourite like Raw Mango Pickle or Lemon Pickle with a distinctive jar such as Homemade Amla Pickle or Amla Murabba.",
        ],
      },
      {
        heading: "Enquire Early for Bulk & Custom Packs",
        paragraphs: [
          "For weddings, family functions, or corporate gifting in Rajasthan and across India, message us on WhatsApp with your required jar sizes and quantity so we can prepare fresh batches on time.",
        ],
      },
    ],
    relatedProductSlugs: [
      "homemade-amla-pickle",
      "traditional-mango-pickle",
      "amla-murabba",
    ],
  },
  {
    slug: "traditional-rajasthani-aam-ka-achar",
    title: "Traditional Rajasthani Aam Ka Achar (Kairi Pickle)",
    seoTitle: "Traditional Rajasthani Aam Ka Achar | Rajasthan Organics",
    metaDescription:
      "Learn what makes Rajasthani kairi / raw mango pickle (आम का अचार) distinctive—from firm raw mango selection to balanced whole-spice masala.",
    publishedAt: "2026-12-18",
    readTime: "4 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Traditional Pickles",
    coverImage: "/images/products/traditional-mango-pickle.jpg",
    coverAlt: "Traditional Rajasthani Aam Ka Achar — Rajasthan Organics",
    excerpt:
      "Nothing defines an Indian summer pantry like freshly cut kairi (raw mango) cured with mustard, fenugreek, and fennel in the Rajasthan sun.",
    sections: [
      {
        heading: "Choosing Firm Raw Mangoes",
        paragraphs: [
          "The secret to long-lasting, crunchy aam ka achar is picking firm, sour raw mangoes before the stone softens too much. Pieces are cut cleanly, salted, and dried in natural sunlight.",
        ],
      },
      {
        heading: "Everyday Meal Pairings",
        paragraphs: [
          "Whether served with crisp parathas at breakfast, dal-baati at lunch, or simple khichdi at dinner, a spoonful of kairi pickle completes the plate.",
        ],
      },
    ],
    relatedProductSlugs: ["traditional-mango-pickle", "lemon-pickle"],
  },
  {
    slug: "amla-pickle-vs-amla-murabba",
    title: "Amla Pickle vs Amla Murabba: Which One Should You Choose?",
    seoTitle: "Amla Pickle vs Amla Murabba Guide | Rajasthan Organics",
    metaDescription:
      "Compare tangy spiced Homemade Amla Pickle and sweet whole-fruit Amla Murabba to pick the right jar for your family pantry.",
    publishedAt: "2026-12-20",
    readTime: "3 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Amla Products",
    coverImage: "/images/products/amla-murabba.jpg",
    coverAlt: "Amla Murabba and Amla Pickle — Rajasthan Organics",
    excerpt:
      "Both start with fresh Indian gooseberries, yet offer completely different flavour experiences—one savoury and spiced, the other sweet and mellow.",
    sections: [
      {
        heading: "Homemade Amla Pickle: Tangy & Spiced",
        paragraphs: [
          "Amla Pickle (आंवले का अचार) pairs tart gooseberry pieces with mustard, fennel, and warm spices. It is ideal if you love a savoury condiment alongside rotis, parathas, and rice.",
        ],
      },
      {
        heading: "Amla Murabba: Sweet & Whole-Fruit",
        paragraphs: [
          "Amla Murabba (आंवला मुरब्बा) is slow-cooked in a sweet base until the whole amla turns tender and golden. Many families enjoy it as a sweet bite after meals.",
        ],
      },
    ],
    relatedProductSlugs: ["homemade-amla-pickle", "amla-murabba"],
  },
  {
    slug: "behind-the-scenes-at-our-rajasthan-farm",
    title: "Behind the Scenes at Our Chittorgarh Farm",
    seoTitle: "Behind the Scenes at Our Rajasthan Farm | Rajasthan Organics",
    metaDescription:
      "Take a closer look at how Rajasthan Organics cultivates moringa, sun-dries seasonal produce, and prepares homemade pickles in Chittorgarh.",
    publishedAt: "2026-12-24",
    readTime: "4 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Our Farm",
    coverImage: "/images/editorial/farm-harvest.jpg",
    coverAlt: "Rajasthan Organics farm in Chittorgarh",
    excerpt:
      "Our connection to real agriculture in Chittorgarh shapes everything we pack—from farm-grown moringa leaves to hand-sorted amla.",
    sections: [
      {
        heading: "From Soil to Sun-Drying Courtyard",
        paragraphs: [
          "On our farm in Chittorgarh, Rajasthan, we cultivate moringa and seasonal crops with care. Leaves are harvested fresh, cleaned, and shade-dried to preserve their natural colour.",
        ],
      },
      {
        heading: "Why Direct Farming Matters",
        paragraphs: [
          "Growing key raw materials ourselves means we do not rely on anonymous finished-goods suppliers—we know what goes into every jar and pack.",
        ],
      },
    ],
    relatedProductSlugs: ["moringa-powder", "homemade-amla-pickle"],
  },
  {
    slug: "how-to-order-bulk-pickles-for-retail-shops",
    title: "How to Order Bulk Pickles for Retail Shops & Events",
    seoTitle: "Order Bulk Pickles for Retail & Events | Rajasthan Organics",
    metaDescription:
      "A quick guide for grocery stores, caterers, and event planners looking to order bulk Rajasthani pickles and amla products directly on WhatsApp.",
    publishedAt: "2026-12-28",
    readTime: "3 min read",
    author: "Rajasthan Organics Kitchen & Farm Team",
    category: "Wholesale & Bulk",
    coverImage: "/images/editorial/amla-drying.jpg",
    coverAlt: "Bulk traditional pickle preparation in Rajasthan",
    excerpt:
      "Whether you run a local grocery store or are planning a family wedding, here is how easy it is to coordinate bulk pickle packs via WhatsApp.",
    sections: [
      {
        heading: "1. Choose Your Mix & Pack Sizes",
        paragraphs: [
          "Select from 1kg, 2kg, and 5kg packs—or request larger bulk packets—across Amla Pickle, Raw Mango Pickle, Lemon Pickle, Mirchi Pickle, Turmeric Pickle, Amla Murabba, and Moringa Powder.",
        ],
      },
      {
        heading: "2. Share City & Quantity on WhatsApp",
        paragraphs: [
          "Send your business name, city/PIN code, and estimated quantity on WhatsApp (+91 7597901057) through our Bulk Orders or Wholesale page to confirm batch timelines and shipping.",
        ],
      },
    ],
    relatedProductSlugs: [
      "traditional-mango-pickle",
      "green-chilli-pickle",
      "amla-murabba",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
