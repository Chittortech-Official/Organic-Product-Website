export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  publishedAt: string;
  readTime: string;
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
    title: "How Our Homemade Amla Pickle Is Made",
    seoTitle: "How Our Homemade Amla Pickle Is Made | Rajasthan Organics",
    metaDescription:
      "See how we prepare small-batch homemade amla pickle (आंवले का अचार) using whole Indian gooseberries, roasted spices, and traditional kitchen care.",
    publishedAt: "2026-12-01",
    readTime: "4 min read",
    category: "Amla Products",
    coverImage: "/images/products/homemade-amla-pickle.jpg",
    coverAlt: "Homemade Amla Pickle in a clear glass jar — Rajasthan Organics",
    excerpt:
      "From selecting firm seasonal Indian gooseberries to balancing roasted mustard, fennel, and fenugreek spices—a look inside our small-batch amla achar.",
    sections: [
      {
        heading: "Selecting Fresh Seasonal Amla",
        paragraphs: [
          "Great homemade amla pickle (आंवले का अचार) starts with firm, unblemished Indian gooseberries harvested in season. Each batch is washed thoroughly and air-dried completely so no surface moisture remains.",
        ],
      },
      {
        heading: "Coarse-Ground Spices & Slow Curing",
        paragraphs: [
          "Whole pantry spices—including mustard, fenugreek, fennel, and turmeric—are lightly roasted to bring out their natural aroma before being coarsely ground.",
          "The amla pieces are tossed with the spice blend and edible oil, then packed into clean, sealed food-grade jars ready for your dining table.",
        ],
      },
    ],
    relatedProductSlugs: ["homemade-amla-pickle", "homemade-turmeric-pickle"],
  },
  {
    slug: "raw-turmeric-pickle-recipe",
    title: "Traditional Raw Turmeric (Kachi Haldi) Pickle Guide",
    seoTitle: "Raw Turmeric Pickle Guide (Kachi Haldi Achar) | Rajasthan Organics",
    metaDescription:
      "Discover how traditional kachi haldi ka achar (कच्ची हल्दी का अचार) is prepared with fresh raw turmeric roots, lemon tang, and warm Rajasthani spices.",
    publishedAt: "2026-12-04",
    readTime: "4 min read",
    category: "Traditional Pickles",
    coverImage: "/images/products/homemade-turmeric-pickle.jpg",
    coverAlt: "Homemade Raw Turmeric Pickle jar — Rajasthan Organics",
    excerpt:
      "Earthy, vibrant, and deeply aromatic—kachi haldi ka achar is a winter favourite across Rajasthani kitchens, pairing wonderfully with hot rotis and bajra.",
    sections: [
      {
        heading: "Preparing Fresh Raw Turmeric Roots",
        paragraphs: [
          "Unlike dried turmeric powder, raw turmeric (kachi haldi) has a crisp bite and bright golden-orange colour. Roots are peeled, washed, and sliced into even pieces or thin juliennes before drying off all moisture.",
        ],
      },
      {
        heading: "Balancing Earthy Spice Notes",
        paragraphs: [
          "In traditional Rajasthani kitchens, raw turmeric is paired with mustard seeds, fenugreek, red chilli, and a touch of citrus tang. Resting the pickle allows the spices to mellow and coat every slice evenly.",
        ],
      },
    ],
    relatedProductSlugs: ["homemade-turmeric-pickle", "homemade-turmeric-powder"],
  },
  {
    slug: "how-to-store-pickle-for-a-year",
    title: "How to Store Homemade Pickle for a Year",
    seoTitle: "How to Store Homemade Pickle for a Year | Rajasthan Organics",
    metaDescription:
      "Practical kitchen habits to store homemade Indian pickles properly so they stay fresh, aromatic, and flavourful throughout the year.",
    publishedAt: "2026-12-06",
    readTime: "3 min read",
    category: "Kitchen Care",
    coverImage: "/images/editorial/homemade-collection.jpg",
    coverAlt: "Glass jars of homemade Indian pickles stored cleanly — Rajasthan Organics",
    excerpt:
      "Simple everyday habits—from using a dry spoon to keeping jars away from stove steam—help homemade pickles retain their taste and texture for months.",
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
      "mixed-vegetable-pickle",
    ],
  },
  {
    slug: "ways-to-use-moringa-powder-in-cooking",
    title: "Simple Ways to Use Moringa Powder in Everyday Cooking",
    seoTitle: "Ways to Use Moringa Powder in Cooking | Rajasthan Organics",
    metaDescription:
      "Easy everyday ways to add moringa leaf powder (सहजन पाउडर) to rotis, dals, soups, chutneys, and morning drinks in an Indian kitchen.",
    publishedAt: "2026-12-08",
    readTime: "4 min read",
    category: "Natural Powders",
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
    relatedProductSlugs: ["moringa-powder", "homemade-turmeric-powder"],
  },
  {
    slug: "rajasthani-pickle-traditions",
    title: "Rajasthani Pickle Traditions & Everyday Meals",
    seoTitle: "Rajasthani Pickle Traditions & Achar | Rajasthan Organics",
    metaDescription:
      "Explore the heritage of Rajasthani homemade pickles—from raw mango and amla to stuffed green chilli and kachi haldi achar.",
    publishedAt: "2026-12-10",
    readTime: "4 min read",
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
    title: "Choosing Homemade Pickle Gift Hampers for Weddings & Festivals",
    seoTitle: "Choosing Homemade Pickle Gift Hampers | Rajasthan Organics",
    metaDescription:
      "Planning wedding return gifts or festive food hampers? Learn how to pick homemade pickle and spice combo packs for family and corporate gifting.",
    publishedAt: "2026-12-12",
    readTime: "3 min read",
    category: "Gifting & Bulk",
    coverImage: "/images/editorial/homemade-collection.jpg",
    coverAlt: "Assorted homemade pickles and spices for gifting — Rajasthan Organics",
    excerpt:
      "Thoughtful, practical, and universally loved—curated assortments of homemade pickles and traditional spices make memorable wedding return gifts and festive hampers.",
    sections: [
      {
        heading: "Pair Classic & Seasonal Flavours",
        paragraphs: [
          "A balanced gift box typically pairs an all-time favourite like Traditional Mango Pickle or Lemon Pickle with a distinctive jar such as Homemade Amla Pickle or Raw Turmeric Pickle.",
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
      "traditional-spice-mix",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
