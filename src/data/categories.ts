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
    shortDescription: "Traditional Indian achar prepared in small batches.",
    introContent:
      "Explore our range of homemade Indian pickles, including amla, mango, lemon, turmeric, green chilli, and mixed vegetable varieties. Prepared with attention to traditional flavours and everyday pairing with Indian meals.",
    image: "/images/products/traditional-mango-pickle.jpg",
    imageAlt: "Homemade Indian Pickles in glass jars",
    showOnHomepage: true,
    seoTitle: "Homemade Indian Pickles | Rajasthan Organics",
    metaDescription:
      "Explore homemade Indian pickles, including amla, mango, lemon, chilli and mixed vegetable varieties. Enquire and order directly on WhatsApp.",
    h1: "Explore Our Homemade Pickles Collection",
    primaryKeyword: "Homemade Pickles",
  },
  {
    slug: "amla-products",
    name: "Amla Products",
    shortDescription: "Indian gooseberry pickles and traditional preparations.",
    introContent:
      "Discover our collection of amla-based traditional food products, led by our Homemade Amla Pickle. Carefully prepared to bring out the natural tang and warmth of Indian gooseberry.",
    image: "/images/products/homemade-amla-pickle.jpg",
    imageAlt: "Homemade Amla Pickle and Amla Products",
    showOnHomepage: true,
    seoTitle: "Amla Products & Homemade Amla Pickle | Rajasthan Organics",
    metaDescription:
      "Explore our collection of amla-based traditional food products including Homemade Amla Pickle. Check sizes and order on WhatsApp.",
    h1: "Explore Our Amla Products Collection",
    primaryKeyword: "Amla Products",
  },
  {
    slug: "mango-pickles",
    name: "Mango Pickles",
    shortDescription: "Classic raw mango achar with traditional spices.",
    introContent:
      "Our Traditional Mango Pickle celebrates the timeless Indian pantry staple—tart raw mango pieces coated in aromatic spices for everyday meals.",
    image: "/images/products/traditional-mango-pickle.jpg",
    imageAlt: "Traditional Homemade Mango Pickle jar",
    showOnHomepage: true,
    seoTitle: "Homemade Mango Pickle | Rajasthan Organics",
    metaDescription:
      "Discover traditional homemade mango pickle prepared with classic Indian spices. View available jar sizes and enquire on WhatsApp.",
    h1: "Traditional Homemade Mango Pickles",
    primaryKeyword: "Homemade Mango Pickle",
  },
  {
    slug: "lemon-pickles",
    name: "Lemon Pickles",
    shortDescription: "Tangy, spiced lemon pickle for everyday meals.",
    introContent:
      "Bright, tangy, and deeply flavourful—our Homemade Lemon Pickle pairs effortlessly with parathas, dal-chawal, and travel tiffins.",
    image: "/images/products/lemon-pickle.jpg",
    imageAlt: "Homemade Lemon Pickle jar",
    showOnHomepage: false,
    seoTitle: "Homemade Lemon Pickle | Rajasthan Organics",
    metaDescription:
      "Explore our homemade lemon pickle prepared in small batches. View sizes, prices and order directly on WhatsApp.",
    h1: "Homemade Lemon Pickles",
    primaryKeyword: "Homemade Lemon Pickle",
  },
  {
    slug: "turmeric-pickles",
    name: "Turmeric Pickles",
    shortDescription: "Fresh raw turmeric pickle with balanced spices.",
    introContent:
      "Prepared from fresh raw turmeric roots, our Homemade Turmeric Pickle offers an earthy, vibrant accompaniment to traditional home-cooked meals.",
    image: "/images/products/homemade-turmeric-pickle.jpg",
    imageAlt: "Homemade Turmeric Pickle jar",
    showOnHomepage: false,
    seoTitle: "Homemade Turmeric Pickle | Rajasthan Organics",
    metaDescription:
      "Discover homemade raw turmeric pickle crafted with traditional Indian spices. Check jar sizes and enquire on WhatsApp.",
    h1: "Homemade Turmeric Pickles",
    primaryKeyword: "Turmeric Pickle",
  },
  {
    slug: "green-chilli-pickles",
    name: "Green Chilli Pickles",
    shortDescription: "Bold, spiced green chillies for heat lovers.",
    introContent:
      "For those who enjoy a crisp kick of spice alongside their meal, our Green Chilli Pickle balances heat with roasted whole-spice aromatics.",
    image: "/images/products/green-chilli-pickle.jpg",
    imageAlt: "Homemade Green Chilli Pickle jar",
    showOnHomepage: false,
    seoTitle: "Homemade Green Chilli Pickle | Rajasthan Organics",
    metaDescription:
      "Explore homemade green chilli pickle prepared with traditional spices. View available sizes and order on WhatsApp.",
    h1: "Homemade Green Chilli Pickles",
    primaryKeyword: "Green Chilli Pickle",
  },
  {
    slug: "mixed-vegetable-pickles",
    name: "Mixed Vegetable Pickles",
    shortDescription: "Crunchy seasonal vegetables in classic masala.",
    introContent:
      "A medley of seasonal vegetables pickled with traditional spices for a satisfying crunch and rich, familiar flavour.",
    image: "/images/products/mixed-vegetable-pickle.jpg",
    imageAlt: "Homemade Mixed Vegetable Pickle jar",
    showOnHomepage: false,
    seoTitle: "Mixed Vegetable Pickle | Rajasthan Organics",
    metaDescription:
      "Discover homemade mixed vegetable pickle with traditional Indian spices. View available sizes and enquire on WhatsApp.",
    h1: "Homemade Mixed Vegetable Pickles",
    primaryKeyword: "Mixed Vegetable Pickle",
  },
  {
    slug: "spices-and-masalas",
    name: "Spices & Masalas",
    shortDescription: "Turmeric, red chilli, and traditional spice blends.",
    introContent:
      "Discover traditional Indian spices including Homemade Turmeric Powder, Red Chilli Powder, and Traditional Spice Mix—prepared for everyday home cooking.",
    image: "/images/products/homemade-turmeric-powder.jpg",
    imageAlt: "Traditional Homemade Indian Spices and Masalas",
    showOnHomepage: false,
    seoTitle: "Homemade Indian Spices & Masalas | Rajasthan Organics",
    metaDescription:
      "Discover traditional Indian spices, turmeric powder, red chilli powder and other homemade spice products at Rajasthan Organics.",
    h1: "Traditional Homemade Spices & Masalas",
    primaryKeyword: "Homemade Spices",
  },
  {
    slug: "traditional-spices",
    name: "Traditional Spices",
    shortDescription: "Single-origin style everyday Indian kitchen spices.",
    introContent:
      "Explore essential kitchen spices—turmeric powder and red chilli powder—prepared with attention to colour, aroma, and everyday cooking.",
    image: "/images/products/homemade-red-chilli-powder.jpg",
    imageAlt: "Traditional Indian Spices",
    showOnHomepage: true,
    seoTitle: "Traditional Indian Spices | Rajasthan Organics",
    metaDescription:
      "Explore homemade turmeric powder, red chilli powder and traditional Indian spices. Enquire and order directly via WhatsApp.",
    h1: "Traditional Indian Spices",
    primaryKeyword: "Indian Spices Online",
  },
  {
    slug: "masalas",
    name: "Masalas",
    shortDescription: "Aromatic homemade spice blends for Indian curries.",
    introContent:
      "Balanced, aromatic homemade spice blends crafted to bring depth and warmth to everyday sabzis, dals, and festive dishes.",
    image: "/images/products/traditional-spice-mix.jpg",
    imageAlt: "Homemade Indian Masalas and Spice Mix",
    showOnHomepage: true,
    seoTitle: "Homemade Indian Masalas | Rajasthan Organics",
    metaDescription:
      "Discover traditional homemade Indian masalas and spice mixes at Rajasthan Organics. Check pack sizes and order on WhatsApp.",
    h1: "Traditional Homemade Masalas",
    primaryKeyword: "Homemade Masala",
  },
  {
    slug: "natural-food-products",
    name: "Natural Food Products",
    shortDescription: "Carefully selected pantry staples for daily kitchens.",
    introContent:
      "Explore our curated selection of natural food products—pickles, spices, and pantry essentials prepared with care and simple ingredients.",
    image: "/images/editorial/homemade-collection.jpg",
    imageAlt: "Natural Food Products Collection",
    showOnHomepage: true,
    seoTitle: "Natural Food Products | Rajasthan Organics",
    metaDescription:
      "Explore natural food products, homemade pickles and traditional spices at Rajasthan Organics. Enquire on WhatsApp.",
    h1: "Natural Food Products",
    primaryKeyword: "Natural Food Products",
  },
  {
    slug: "traditional-homemade-products",
    name: "Traditional Homemade Products",
    shortDescription: "Time-honoured recipes prepared for modern homes.",
    introContent:
      "Our Traditional Homemade Products bring familiar Indian kitchen flavours to your table, prepared in small batches with attention to quality.",
    image: "/images/products/homemade-amla-pickle.jpg",
    imageAlt: "Traditional Homemade Food Products",
    showOnHomepage: true,
    seoTitle: "Traditional Homemade Products | Rajasthan Organics",
    metaDescription:
      "Discover traditional homemade food products inspired by classic Indian kitchens. View our range and order on WhatsApp.",
    h1: "Traditional Homemade Food Products",
    primaryKeyword: "Traditional Food Products",
  },
  {
    slug: "special-collections",
    name: "Special Collections",
    shortDescription: "Curated pickle, spice, and gifting assortments.",
    introContent:
      "Browse our curated collections—bringing together bestselling pickles, amla specialities, and traditional spices for your kitchen or gifting.",
    image: "/images/products/traditional-spice-mix.jpg",
    imageAlt: "Special Collections by Rajasthan Organics",
    showOnHomepage: true,
    seoTitle: "Special Collections | Rajasthan Organics",
    metaDescription:
      "Explore curated pickle, spice and amla collections from Rajasthan Organics. Enquire on WhatsApp for assortment details.",
    h1: "Special Collections",
    primaryKeyword: "Homemade Spice Collection",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
