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
    shortDescription: "100% Organic traditional Indian achar in small batches.",
    introContent:
      "Explore our range of 100% Organic homemade Indian pickles, including amla, raw mango (kairi), turmeric, lemon, and green chilli varieties.",
    image: "/images/products/traditional-mango-pickle.jpg",
    imageAlt: "100% Organic Homemade Indian Pickles — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "100% Organic Homemade Pickles | Rajasthan Organics",
    metaDescription:
      "Explore 100% Organic homemade Indian pickles, including amla, raw mango, turmeric, lemon and mirchi pickle. Order directly on WhatsApp.",
    h1: "Explore Our Homemade Pickles Collection",
    primaryKeyword: "Homemade Pickles",
  },
  {
    slug: "amla-products",
    name: "Amla Products",
    shortDescription: "100% Organic Amla Pickle and traditional Amla Murabba.",
    introContent:
      "Discover our collection of amla-based traditional food products—featuring 100% Organic Amla Pickle and whole-fruit Amla Murabba.",
    image: "/images/products/homemade-amla-pickle.jpg",
    imageAlt: "Homemade Amla Pickle and Amla Murabba — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Amla Pickle & Amla Murabba | Rajasthan Organics",
    metaDescription:
      "Explore our collection of amla-based traditional food products including 100% Organic Amla Pickle and Amla Murabba. Order on WhatsApp.",
    h1: "Explore Our Amla Products Collection",
    primaryKeyword: "Amla Products",
  },
  {
    slug: "mango-pickles",
    name: "Mango Pickles",
    shortDescription: "100% Organic raw mango (kairi) achar.",
    introContent:
      "Our 100% Organic Raw Mango Pickle (Kairi Pickle) celebrates the timeless Indian pantry staple—tart raw mango pieces coated in aromatic spices.",
    image: "/images/products/traditional-mango-pickle.jpg",
    imageAlt: "100% Organic Raw Mango Pickle — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "100% Organic Raw Mango Pickle | Rajasthan Organics",
    metaDescription:
      "Discover 100% Organic homemade raw mango pickle (kairi achar) prepared with classic Indian spices. Order directly on WhatsApp.",
    h1: "Traditional Homemade Mango Pickles",
    primaryKeyword: "Homemade Mango Pickle",
  },
  {
    slug: "lemon-pickles",
    name: "Lemon Pickles",
    shortDescription: "100% Organic tangy, spiced lemon pickle.",
    introContent:
      "Bright, tangy, and deeply flavourful—our 100% Organic Homemade Lemon Pickle pairs effortlessly with parathas, dal-chawal, and travel tiffins.",
    image: "/images/products/lemon-pickle.jpg",
    imageAlt: "100% Organic Homemade Lemon Pickle — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "100% Organic Lemon Pickle | Rajasthan Organics",
    metaDescription:
      "Explore our 100% Organic homemade lemon pickle prepared in small batches. View sizes, prices and order directly on WhatsApp.",
    h1: "Homemade Lemon Pickles",
    primaryKeyword: "Homemade Lemon Pickle",
  },
  {
    slug: "turmeric-pickles",
    name: "Turmeric Pickles",
    shortDescription: "100% Organic fresh raw turmeric pickle.",
    introContent:
      "Prepared from fresh raw turmeric roots, our 100% Organic Turmeric Pickle offers an earthy, vibrant accompaniment to traditional home-cooked meals.",
    image: "/images/products/homemade-turmeric-pickle.jpg",
    imageAlt: "100% Organic Turmeric Pickle — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "100% Organic Turmeric Pickle | Rajasthan Organics",
    metaDescription:
      "Discover 100% Organic homemade raw turmeric pickle crafted with traditional Indian spices. Order on WhatsApp.",
    h1: "Homemade Turmeric Pickles",
    primaryKeyword: "Turmeric Pickle",
  },
  {
    slug: "green-chilli-pickles",
    name: "Mirchi Pickles",
    shortDescription: "100% Organic spiced green chillies.",
    introContent:
      "For those who enjoy a crisp kick of spice alongside their meal, our 100% Organic Mirchi Pickle balances heat with roasted whole-spice aromatics.",
    image: "/images/products/green-chilli-pickle.jpg",
    imageAlt: "100% Organic Mirchi Pickle — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "100% Organic Mirchi Pickle | Rajasthan Organics",
    metaDescription:
      "Explore 100% Organic homemade mirchi pickle prepared with traditional spices. View available sizes and order on WhatsApp.",
    h1: "Homemade Mirchi Pickles",
    primaryKeyword: "Green Chilli Pickle",
  },
  {
    slug: "natural-food-products",
    name: "Natural Food Products",
    shortDescription: "Moringa powder, amla murabba & organic pickles.",
    introContent:
      "Explore our curated selection of natural food products—100% Organic pickles, Amla Murabba, and Moringa Leaf Powder.",
    image: "/images/products/moringa-powder.jpg",
    imageAlt: "Natural Food Products & Moringa Powder — Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Natural Food Products | Rajasthan Organics",
    metaDescription:
      "Explore natural food products, 100% Organic pickles, Amla Murabba and Moringa Powder at Rajasthan Organics.",
    h1: "Natural Food Products",
    primaryKeyword: "Natural Food Products",
  },
  {
    slug: "special-collections",
    name: "Special Collections",
    shortDescription: "Curated pickle, murabba & moringa assortments.",
    introContent:
      "Browse our curated collections—bringing together bestselling organic pickles, Amla Murabba, and Moringa Leaf Powder for your kitchen or gifting.",
    image: "/images/editorial/homemade-collection.jpg",
    imageAlt: "Special Collections by Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Special Collections | Rajasthan Organics",
    metaDescription:
      "Explore curated pickle, murabba and moringa collections from Rajasthan Organics. Enquire on WhatsApp for assortment details.",
    h1: "Special Collections",
    primaryKeyword: "Special Collections",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
