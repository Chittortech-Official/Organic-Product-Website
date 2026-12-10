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
    slug: "different-types-of-traditional-indian-pickles",
    title: "Different Types of Traditional Indian Pickles",
    seoTitle: "Different Types of Traditional Indian Pickles | Rajasthan Organics",
    metaDescription:
      "Explore popular varieties of traditional Indian homemade pickles—from raw mango and amla to lemon, green chilli, and mixed vegetable achar.",
    publishedAt: "2026-11-15",
    readTime: "4 min read",
    category: "Traditional Pickles",
    coverImage: "/images/editorial/homemade-collection.jpg",
    coverAlt: "Assortment of traditional Indian homemade pickles and spices",
    excerpt:
      "From tangy raw mango and zesty lemon to earthy raw turmeric and seasonal mixed vegetables, Indian kitchens have perfected regional pickling traditions over generations.",
    sections: [
      {
        heading: "A Staple of the Indian Dining Table",
        paragraphs: [
          "Across India, a simple meal of dal, rice, or warm rotis feels complete with a small spoonful of achar on the side. Traditional homemade pickles are crafted to balance tang, spice, and aroma using seasonal produce and pantry spices.",
          "While every region has its own signature style, several classic varieties remain favourites in households nationwide.",
        ],
      },
      {
        heading: "Classic Varieties to Explore",
        paragraphs: [
          "Traditional Mango Pickle remains the most iconic variety, pairing firm raw mangoes with mustard, fenugreek, and red chilli. Lemon Pickle offers bright citrus tang that mellows beautifully over time.",
          "Amla Pickle brings the crisp tartness of Indian gooseberries into a spiced everyday condiment, while Green Chilli Pickle and Turmeric Pickle add bold warmth and crunch.",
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
    slug: "how-to-store-homemade-pickles-properly",
    title: "How to Store Homemade Pickles Properly",
    seoTitle: "How to Store Homemade Pickles Properly | Rajasthan Organics",
    metaDescription:
      "Practical kitchen tips to store homemade Indian pickles so they stay fresh, aromatic, and flavourful for longer.",
    publishedAt: "2026-11-22",
    readTime: "3 min read",
    category: "Kitchen Care",
    coverImage: "/images/products/homemade-amla-pickle.jpg",
    coverAlt: "Glass jar of homemade amla pickle stored properly",
    excerpt:
      "Simple everyday habits—like using a dry spoon and choosing the right jar—make all the difference in keeping homemade pickles fresh and flavourful.",
    sections: [
      {
        heading: "1. Always Use a Clean, Dry Spoon",
        paragraphs: [
          "Moisture is the most common reason homemade pickles spoil prematurely. Always ensure the spoon you dip into the jar is completely clean and dry.",
        ],
      },
      {
        heading: "2. Keep Jars in a Cool, Dry Cupboard",
        paragraphs: [
          "Store your pickle jars away from direct sunlight, stove steam, and damp kitchen corners. Glass jars with tight-fitting lids help preserve aroma and prevent moisture entry.",
          "If you keep a smaller jar on the dining table for daily use, refill it periodically from your main storage jar.",
        ],
      },
    ],
    relatedProductSlugs: [
      "homemade-amla-pickle",
      "mixed-vegetable-pickle",
      "homemade-turmeric-pickle",
    ],
  },
  {
    slug: "guide-to-amla-based-food-products",
    title: "A Guide to Amla-Based Traditional Food Products",
    seoTitle: "A Guide to Amla-Based Traditional Food Products | Rajasthan Organics",
    metaDescription:
      "Learn about traditional Indian gooseberry (amla) food preparations, including homemade amla pickle, and how to enjoy them in everyday meals.",
    publishedAt: "2026-11-28",
    readTime: "4 min read",
    category: "Amla Products",
    coverImage: "/images/products/homemade-amla-pickle.jpg",
    coverAlt: "Homemade Amla Pickle in glass jar",
    excerpt:
      "Indian gooseberry, or amla, holds a special place in traditional Indian kitchens—featured in seasonal pickles, preserves, and everyday accompaniments.",
    sections: [
      {
        heading: "Why Amla Is Cherished in Indian Kitchens",
        paragraphs: [
          "Known for its distinct tart and slightly astringent taste, amla pairs remarkably well with warm Indian spices such as mustard, fennel, turmeric, and fenugreek.",
          "When prepared as a homemade pickle, amla softens slightly while absorbing aromatic spice notes, making it an easy accompaniment to parathas, khichdi, and lunch tiffins.",
        ],
      },
    ],
    relatedProductSlugs: ["homemade-amla-pickle", "homemade-turmeric-pickle"],
  },
  {
    slug: "how-to-choose-and-store-indian-spices",
    title: "How to Choose and Store Indian Spices",
    seoTitle: "How to Choose and Store Indian Spices | Rajasthan Organics",
    metaDescription:
      "Practical tips on selecting aromatic turmeric powder, red chilli powder, and spice mixes and storing them to retain freshness.",
    publishedAt: "2026-12-03",
    readTime: "4 min read",
    category: "Spices & Masalas",
    coverImage: "/images/products/homemade-turmeric-powder.jpg",
    coverAlt: "Homemade Turmeric Powder in glass jar",
    excerpt:
      "Good home cooking starts with aromatic spices. Here is how to keep your turmeric, red chilli, and garam masala vibrant in your kitchen.",
    sections: [
      {
        heading: "Look for Natural Colour and Aroma",
        paragraphs: [
          "Freshly ground spices—whether golden turmeric powder, crimson red chilli powder, or a balanced traditional spice mix—should have a clean, inviting aroma without mustiness.",
        ],
      },
      {
        heading: "Store Away from Heat and Steam",
        paragraphs: [
          "Avoid keeping spice jars directly above the cooking stove where rising steam can cause clumping. Airtight glass or food-grade containers stored in a cool, dark drawer keep spices fragrant for months.",
        ],
      },
    ],
    relatedProductSlugs: [
      "homemade-turmeric-powder",
      "homemade-red-chilli-powder",
      "traditional-spice-mix",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

