import type { Locale } from "@/context/LanguageContext";

const navHiMap: Record<string, string> = {
  Home: "मुख्य पृष्ठ",
  "Shop All": "सभी उत्पाद देखें",
  Pickles: "अचार",
  "All Homemade Pickles": "सभी घरेलू अचार",
  "Amla Pickle": "आँवला अचार",
  "Mango Pickle": "आम का अचार",
  "Lemon Pickle": "नींबू का अचार",
  "Turmeric Pickle": "कच्ची हल्दी का अचार",
  "Green Chilli Pickle": "हरी मिर्च का अचार",
  "Amla Murabba": "आँवला मुरब्बा",
  "Moringa Powder": "सहजन पाउडर",
  "Bulk & Wholesale": "थोक एवं बड़े ऑर्डर",
  "Bulk Orders": "थोक ऑर्डर",
  Wholesale: "होलसेल सप्लाई",
  "Distributor Partnership": "डिस्ट्रीब्यूटर पार्टनरशिप",
  "Chittorgarh Pickles": "चित्तौड़गढ़ अचार",
  "Our Farm": "हमारा खेत",
  "About Us": "हमारे बारे में",
  "Contact Us": "संपर्क करें",
  "Quality & Preparation": "गुणवत्ता एवं निर्माण",
  "Food Journal": "फूड जर्नल (ब्लॉग)",
  FAQs: "अक्सर पूछे जाने वाले प्रश्न",
  "Shipping & Return Policy": "शिपिंग एवं रिटर्न नीति",
  Shop: "खरीदारी",
  "Our Story": "हमारी कहानी",
  Help: "सहायता",
};

export function translateNavLabel(label: string, locale: Locale): string {
  if (locale === "hi") {
    return navHiMap[label] ?? label;
  }
  return label;
}

