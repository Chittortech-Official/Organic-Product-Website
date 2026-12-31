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
  { label: "Amla Pickle", href: "/product/homemade-amla-pickle" },
  { label: "Raw Mango Pickle", href: "/product/traditional-mango-pickle" },
  { label: "Turmeric Pickle", href: "/product/homemade-turmeric-pickle" },
  { label: "Lemon Pickle", href: "/product/lemon-pickle" },
  { label: "Mirchi Pickle", href: "/product/green-chilli-pickle" },
  { label: "Pickle Combo Packs", href: "/pickle-combo-packs" },
  { label: "Gift Hampers", href: "/gift-hampers" },
];

export const BULK_SUBLINKS = [
  { label: "Bulk Orders (>2kg)", href: "/bulk-orders" },
  { label: "Wholesale Supply", href: "/wholesale" },
  { label: "Distributor Partnership", href: "/distributor-partnership" },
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
  { label: "Amla Murabba", href: "/product/amla-murabba", icon: "sparkles" },
  { label: "Moringa Powder", href: "/product/moringa-powder", icon: "leaf" },
  {
    label: "Bulk & Wholesale",
    href: "/bulk-orders",
    icon: "award",
    children: BULK_SUBLINKS,
  },
  { label: "Our Farm", href: "/our-farm", icon: "leaf" },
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
      { label: "Amla Murabba", href: "/product/amla-murabba", icon: "sparkles" },
      { label: "Moringa Powder", href: "/product/moringa-powder", icon: "leaf" },
      {
        label: "Bulk & Wholesale",
        href: "/bulk-orders",
        icon: "award",
        children: BULK_SUBLINKS,
      },
    ],
  },
  {
    heading: "Our Story",
    items: [
      { label: "Home", href: "/", icon: "home" },
      { label: "Our Farm", href: "/our-farm", icon: "leaf" },
      {
        label: "Quality & Preparation",
        href: "/quality-and-preparation",
        icon: "sparkles",
      },
      { label: "About Us", href: "/about", icon: "info" },
      { label: "Food Journal", href: "/blog", icon: "book" },
    ],
  },
  {
    heading: "Help",
    items: [
      { label: "FAQs", href: "/faqs", icon: "info" },
      {
        label: "Shipping & Return Policy",
        href: "/shipping-information",
        icon: "truck",
      },
      { label: "Contact Us", href: "/contact", icon: "phone" },
    ],
  },
];
