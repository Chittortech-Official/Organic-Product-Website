export type NavIconName =
  | "home"
  | "bag"
  | "jar"
  | "leaf"
  | "flame"
  | "sparkles"
  | "award"
  | "tag"
  | "info"
  | "book"
  | "phone"
  | "truck"
  | "refresh";

export interface NavItem {
  label: string;
  href: string;
  icon: NavIconName;
  children?: { label: string; href: string }[];
}

export interface NavGroup {
  heading: string;
  items: NavItem[];
}

export const PICKLE_SUBLINKS = [
  { label: "All Homemade Pickles", href: "/category/homemade-pickles" },
  { label: "Mango Pickles", href: "/category/mango-pickles" },
  { label: "Amla Pickles", href: "/category/amla-products" },
  { label: "Lemon Pickles", href: "/category/lemon-pickles" },
  { label: "Turmeric Pickles", href: "/category/turmeric-pickles" },
  { label: "Green Chilli Pickles", href: "/category/green-chilli-pickles" },
  { label: "Mixed Vegetable Pickles", href: "/category/mixed-vegetable-pickles" },
];

export const SPICE_SUBLINKS = [
  { label: "All Spices & Masalas", href: "/category/spices-and-masalas" },
  { label: "Traditional Spices", href: "/category/traditional-spices" },
  { label: "Homemade Masalas", href: "/category/masalas" },
  { label: "Homemade Turmeric Powder", href: "/product/homemade-turmeric-powder" },
  { label: "Homemade Red Chilli Powder", href: "/product/homemade-red-chilli-powder" },
  { label: "Traditional Spice Mix", href: "/product/traditional-spice-mix" },
];

export const desktopNavItems: NavItem[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Shop All", href: "/shop", icon: "bag" },
  {
    label: "Pickles",
    href: "/category/homemade-pickles",
    icon: "jar",
    children: PICKLE_SUBLINKS,
  },
  { label: "Amla Products", href: "/category/amla-products", icon: "leaf" },
  {
    label: "Spices & Masalas",
    href: "/category/spices-and-masalas",
    icon: "flame",
    children: SPICE_SUBLINKS,
  },
  {
    label: "Traditional Products",
    href: "/category/traditional-homemade-products",
    icon: "sparkles",
  },
  { label: "Bestsellers", href: "/shop?filter=bestsellers", icon: "award" },
  { label: "Offers", href: "/shop?filter=offers", icon: "tag" },
  { label: "About Us", href: "/about", icon: "info" },
  { label: "Contact Us", href: "/contact", icon: "phone" },
];

export const mobileNavGroups: NavGroup[] = [
  {
    heading: "Shop",
    items: [
      { label: "Shop All", href: "/shop", icon: "bag" },
      {
        label: "Pickles",
        href: "/category/homemade-pickles",
        icon: "jar",
        children: PICKLE_SUBLINKS,
      },
      { label: "Amla Products", href: "/category/amla-products", icon: "leaf" },
      {
        label: "Spices & Masalas",
        href: "/category/spices-and-masalas",
        icon: "flame",
        children: SPICE_SUBLINKS,
      },
      {
        label: "Traditional Products",
        href: "/category/traditional-homemade-products",
        icon: "sparkles",
      },
      { label: "Bestsellers", href: "/shop?filter=bestsellers", icon: "award" },
      { label: "Offers", href: "/shop?filter=offers", icon: "tag" },
    ],
  },
  {
    heading: "Our Story",
    items: [
      { label: "Home", href: "/", icon: "home" },
      { label: "About Us", href: "/about", icon: "info" },
      { label: "Food Journal", href: "/blog", icon: "book" },
    ],
  },
  {
    heading: "Help",
    items: [
      { label: "Contact Us", href: "/contact", icon: "phone" },
      { label: "Shipping Information", href: "/shipping-information", icon: "truck" },
      { label: "Return Policy", href: "/return-policy", icon: "refresh" },
    ],
  },
];

