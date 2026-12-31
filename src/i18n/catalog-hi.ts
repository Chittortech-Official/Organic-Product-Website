import type { Locale } from "@/context/LanguageContext";
import type { Product, ProductFAQ } from "@/data/products";
import type { Category } from "@/data/categories";

interface ProductHi {
  name: string;
  shortDescription: string;
  overview: string;
  primaryCategoryName: string;
  productType: string;
  flavourProfile: string;
  culinaryUses: string;
  ingredientsNote: string;
  allergensNote: string;
  preparationInfo: string;
  packagingDetails: string;
  storageInstructions: string;
  faqs: ProductFAQ[];
}

export const productsHi: Record<string, ProductHi> = {
  "homemade-amla-pickle": {
    name: "आँवला अचार (Homemade Amla Pickle)",
    shortDescription:
      "ताज़े आँवले, सरसों और पारंपरिक राजस्थानी मसालों से बना घर जैसा आँवले का अचार।",
    overview:
      "राजस्थान ऑर्गेनिक्स का घरेलू आँवला अचार चित्तौड़गढ़ में छोटे बैच में पारंपरिक विधि से तैयार किया जाता है। ताज़े भारतीय आँवले को हल्दी, सौंफ, राई और सरसों के तेल में पकाकर बनाया जाता है, जो रोज़ाना के भोजन का स्वाद बढ़ाता है।",
    primaryCategoryName: "आँवला उत्पाद",
    productType: "अचार",
    flavourProfile: "खट्टा, हल्का मसालेदार और सरसों के तेल की पारंपरिक खुशबू।",
    culinaryUses: "रोटी, पराठा, दाल-चावल, खिचड़ी और थाली के साथ परोसें।",
    ingredientsNote:
      "ताज़ा आँवला, सरसों का तेल, नमक, हल्दी पाउडर, लाल मिर्च, सौंफ, मेथी दाना और राई।",
    allergensNote: "इसमें सरसों और सरसों का तेल शामिल है।",
    preparationInfo:
      "छोटे बैच में पारंपरिक राजस्थानी घरेलू विधि से हाथ से तैयार किया गया।",
    packagingDetails:
      "ताज़गी बनाए रखने और सुरक्षित डिलीवरी के लिए फूड-ग्रेड सील्ड पैकिंग।",
    storageInstructions:
      "ठंडी और सूखी जगह पर रखें। निकालने के लिए हमेशा सूखे चम्मच का उपयोग करें।",
    faqs: [
      {
        question: "आँवला अचार किस पैकिंग साइज में उपलब्ध है?",
        answer:
          "यह 500 ग्राम (₹200), 1 किलो (₹400) और 2 किलो (₹780) के पैक में उपलब्ध है। 2 किलो से बड़े थोक पैक के लिए व्हाट्सऐप पर संपर्क करें।",
      },
      {
        question: "मैं आँवला अचार कैसे ऑर्डर कर सकता/सकती हूँ?",
        answer:
          "पैकिंग साइज चुनें और 'व्हाट्सऐप पर ऑर्डर करें' बटन पर क्लिक करके अपना पिन कोड भेजें।",
      },
    ],
  },
  "traditional-mango-pickle": {
    name: "कच्चे आम / कैरी का अचार (Raw Mango Pickle)",
    shortDescription:
      "पारंपरिक राजस्थानी मसालों और सरसों के तेल में बना घर जैसा कैरी का अचार।",
    overview:
      "कच्ची कैरी के टुकड़ों को हल्दी, नमक, सौंफ, कलौंजी और सरसों के तेल के साथ पारंपरिक विधि से तैयार किया जाता है। यह हर भारतीय थाली का पसंदीदा पारंपरिक अचार है।",
    primaryCategoryName: "आम का अचार",
    productType: "अचार",
    flavourProfile: "तीखा, खट्टा और मसालों से भरपूर पारंपरिक राजस्थानी स्वाद।",
    culinaryUses: "पराठा, पूरी, दाल-चावल, थेपला और रोज़ाना के खाने के साथ।",
    ingredientsNote:
      "कच्चा आम (कैरी), सरसों का तेल, नमक, हल्दी, लाल मिर्च, सौंफ, मेथी, कलौंजी।",
    allergensNote: "इसमें सरसों और सरसों का तेल शामिल है।",
    preparationInfo: "पारंपरिक धूप-सुखावन और छोटे बैच की घरेलू विधि से निर्मित।",
    packagingDetails: "लीक-प्रूफ, फूड-ग्रेड सील्ड पैकेजिंग।",
    storageInstructions:
      "सीधी धूप से दूर ठंडी, सूखी जगह पर रखें। हमेशा साफ व सूखे चम्मच का उपयोग करें।",
    faqs: [
      {
        question: "कैरी के अचार की कीमत और पैक साइज क्या हैं?",
        answer:
          "500 ग्राम (₹200), 1 किलो (₹400) और 2 किलो (₹780) उपलब्ध हैं। डिलीवरी शुल्क पिन कोड के अनुसार अतिरिक्त है।",
      },
      {
        question: "क्या थोक या बड़े पैक उपलब्ध हैं?",
        answer:
          "जी हाँ, 2 किलो से अधिक के पैक के लिए व्हाट्सऐप पर पूछताछ करें।",
      },
    ],
  },
  "homemade-turmeric-pickle": {
    name: "कच्ची हल्दी का अचार (Raw Turmeric Pickle)",
    shortDescription:
      "ताज़ी कच्ची हल्दी और पारंपरिक भारतीय मसालों से बना घरेलू अचार।",
    overview:
      "ताज़ी कच्ची हल्दी की जड़ों को छीलकर और काटकर नींबू/अमचूर, अदरक और पारंपरिक मसालों के साथ सरसों के तेल में तैयार किया जाता है।",
    primaryCategoryName: "हल्दी अचार",
    productType: "अचार",
    flavourProfile: "मिट्टी जैसा ताज़ा, हल्का तीखा और मसालेदार।",
    culinaryUses: "सर्दियों में रोटी, बाजरे की रोटी, दाल-चावल और खिचड़ी के साथ।",
    ingredientsNote:
      "ताज़ी कच्ची हल्दी, सरसों का तेल, नमक, सौंफ, राई, लाल मिर्च और नींबू का रस।",
    allergensNote: "इसमें सरसों और सरसों का तेल शामिल है।",
    preparationInfo: "छोटे बैच में हाथ से साफ व तैयार की गई कच्ची हल्दी से निर्मित।",
    packagingDetails: "सील्ड फूड-ग्रेड पैकिंग।",
    storageInstructions: "ठंडी, सूखी जगह पर रखें और सूखे चम्मच का उपयोग करें।",
    faqs: [
      {
        question: "कच्ची हल्दी का अचार किन पैक में मिलता है?",
        answer:
          "यह 500 ग्राम, 1 किलो और 2 किलो पैक में उपलब्ध है। ताज़ा कीमत जानने के लिए व्हाट्सऐप करें।",
      },
    ],
  },
  "amla-murabba": {
    name: "आँवला मुरब्बा (Traditional Amla Murabba)",
    shortDescription:
      "पारंपरिक विधि से छोटे बैच में तैयार साबुत आँवले का स्वादिष्ट मुरब्बा।",
    overview:
      "चुने हुए बड़े और ताज़े आँवलों को पारंपरिक घरेलू विधि से धीमी आँच पर चाशनी में पकाकर तैयार किया जाता है ताकि आँवले का असली स्वाद बना रहे।",
    primaryCategoryName: "आँवला उत्पाद",
    productType: "मुरब्बा",
    flavourProfile: "मीठा, हल्का कसैला और पारंपरिक चाशनी का स्वाद।",
    culinaryUses: "नाश्ते में या भोजन के बाद सीधे सेवन करें।",
    ingredientsNote: "साबुत आँवला, चीनी/गुड़ की चाशनी और पारंपरिक सुगंधित मसाले।",
    allergensNote: "कोई ज्ञात सामान्य एलर्जेन नहीं।",
    preparationInfo: "छोटे बैच में धीमी आँच पर पारंपरिक विधि से तैयार।",
    packagingDetails: "सुरक्षित, सील्ड फूड-ग्रेड जार/पैक।",
    storageInstructions: "ठंडी और सूखी जगह पर रखें। हमेशा सूखे चम्मच का उपयोग करें।",
    faqs: [
      {
        question: "आँवला मुरब्बा के पैक और कीमत क्या हैं?",
        answer:
          "1 किलो (₹1,000), 2 किलो (₹1,800) और 5 किलो (₹4,500) उपलब्ध हैं।",
      },
    ],
  },
  "green-chilli-pickle": {
    name: "हरी मिर्च का अचार (Mirchi Pickle)",
    shortDescription:
      "राई, सौंफ और गरम मसालों के साथ तैयार तीखा और चटपटा हरी मिर्च का अचार।",
    overview:
      "ताज़ी हरी मिर्च को साफ करके राई, सौंफ, हल्दी और सरसों के तेल के साथ पारंपरिक राजस्थानी शैली में तैयार किया जाता है।",
    primaryCategoryName: "हरी मिर्च अचार",
    productType: "अचार",
    flavourProfile: "तीखा, चटपटा और राई-सौंफ की खुशबू से भरपूर।",
    culinaryUses: "दाल-चावल, रोटी, पराठा और किसी भी थाली के साथ।",
    ingredientsNote:
      "ताज़ी हरी मिर्च, सरसों का तेल, राई, सौंफ, हल्दी, नमक और नींबू।",
    allergensNote: "इसमें सरसों और सरसों का तेल शामिल है।",
    preparationInfo: "ताज़ी मिर्च से छोटे बैच में घर पर तैयार।",
    packagingDetails: "लीक-प्रूफ फूड-ग्रेड पैकिंग।",
    storageInstructions: "ठंडी, सूखी जगह पर रखें और सूखे चम्मच का इस्तेमाल करें।",
    faqs: [
      {
        question: "हरी मिर्च के अचार की कीमत क्या है?",
        answer:
          "1 किलो (₹200), 2 किलो (₹380) और 5 किलो (₹900) उपलब्ध हैं।",
      },
    ],
  },
  "moringa-powder": {
    name: "सहजन पाउडर (Moringa Leaf Powder)",
    shortDescription:
      "हमारे अपने खेत से प्राप्त सहजन की पत्तियों को सुखाकर बनाया गया बारीक पाउडर।",
    overview:
      "चित्तौड़गढ़ स्थित हमारे अपने खेत में उगाई गई सहजन (मोरिंगा) की पत्तियों को सावधानीपूर्वक सुखाकर और पीसकर यह बारीक हरा पाउडर तैयार किया जाता है।",
    primaryCategoryName: "प्राकृतिक खाद्य उत्पाद",
    productType: "प्राकृतिक पाउडर",
    flavourProfile: "हल्का, प्राकृतिक और हरी पत्तियों जैसा स्वाद।",
    culinaryUses:
      "दाल, रोटी के आटे, सूप, छाछ, स्मूदी या गुनगुने पानी में मिलाकर उपयोग करें।",
    ingredientsNote: "100% सूखी सहजन (मोरिंगा) की पत्तियों का पाउडर।",
    allergensNote: "कोई ज्ञात सामान्य एलर्जेन नहीं।",
    preparationInfo:
      "खेत से ताज़ी पत्तियाँ तोड़कर छाया में सुखाने के बाद बारीक पिसाई।",
    packagingDetails: "नमी-रोधी सील्ड फूड-ग्रेड पाउच/पैक।",
    storageInstructions: "एयरटाइट डिब्बे में ठंडी, सूखी और अंधेरी जगह पर रखें।",
    faqs: [
      {
        question: "सहजन पाउडर के पैक और कीमत क्या हैं?",
        answer:
          "100 ग्राम (₹150), 500 ग्राम (₹700) और 1 किलो (₹1,300) उपलब्ध हैं।",
      },
    ],
  },
  "lemon-pickle": {
    name: "नींबू का अचार (Homemade Lemon Pickle)",
    shortDescription:
      "पारंपरिक मसालों के साथ तैयार खट्टा-चटपटा घरेलू नींबू का अचार।",
    overview:
      "ताज़े पीले नींबू को पारंपरिक मसालों, नमक, हल्दी और अजवाइन के साथ छोटे बैच में तैयार किया जाता है।",
    primaryCategoryName: "नींबू अचार",
    productType: "अचार",
    flavourProfile: "खट्टा, चटपटा और पारंपरिक मसालों का संतुलित स्वाद।",
    culinaryUses: "रोटी, पराठा, खिचड़ी और दाल-चावल के साथ।",
    ingredientsNote: "ताज़ा नींबू, नमक, हल्दी, लाल मिर्च, अजवाइन और मसाले।",
    allergensNote: "कोई ज्ञात सामान्य एलर्जेन नहीं।",
    preparationInfo: "पारंपरिक घरेलू विधि से छोटे बैच में तैयार।",
    packagingDetails: "सील्ड फूड-ग्रेड पैकेजिंग।",
    storageInstructions: "ठंडी और सूखी जगह पर रखें। हमेशा सूखे चम्मच का उपयोग करें।",
    faqs: [
      {
        question: "नींबू के अचार की कीमत क्या है?",
        answer:
          "1 किलो (₹300), 2 किलो (₹580) और 5 किलो (₹1,350) उपलब्ध हैं।",
      },
    ],
  },
};

export const categoriesHi: Record<
  string,
  { name: string; shortDescription: string; introContent: string; h1: string }
> = {
  "homemade-pickles": {
    name: "घरेलू अचार",
    shortDescription: "छोटे बैच में बने पारंपरिक राजस्थानी अचार।",
    introContent:
      "चित्तौड़गढ़ में पारंपरिक मसालों के साथ छोटे बैच में बने हमारे घरेलू अचार देखें — आँवला, कच्चा आम (कैरी), कच्ची हल्दी, नींबू और हरी मिर्च का अचार।",
    h1: "पारंपरिक राजस्थानी घरेलू अचार",
  },
  "amla-products": {
    name: "आँवला उत्पाद",
    shortDescription: "घरेलू आँवला अचार और पारंपरिक आँवला मुरब्बा।",
    introContent:
      "ताज़े भारतीय आँवले से पारंपरिक घरेलू विधि द्वारा तैयार आँवला अचार और आँवला मुरब्बा देखें।",
    h1: "आँवला अचार एवं आँवला मुरब्बा",
  },
  "mango-pickles": {
    name: "आम का अचार",
    shortDescription: "पारंपरिक मसालों में बना कच्ची कैरी का अचार।",
    introContent:
      "ताज़ी कच्ची कैरी, सरसों के तेल और पारंपरिक राजस्थानी मसालों से बना घर जैसा आम का अचार।",
    h1: "पारंपरिक राजस्थानी आम का अचार",
  },
  "lemon-pickles": {
    name: "नींबू का अचार",
    shortDescription: "खट्टा-चटपटा घरेलू नींबू का अचार।",
    introContent:
      "ताज़े नींबू और पारंपरिक भारतीय मसालों से बना स्वादिष्ट घरेलू नींबू का अचार।",
    h1: "घरेलू नींबू का अचार",
  },
  "turmeric-pickles": {
    name: "हल्दी अचार",
    shortDescription: "ताज़ी कच्ची हल्दी से बना पारंपरिक अचार।",
    introContent:
      "सर्दियों और रोज़ाना के भोजन के लिए ताज़ी कच्ची हल्दी की जड़ों से तैयार पारंपरिक अचार।",
    h1: "कच्ची हल्दी का अचार",
  },
  "green-chilli-pickles": {
    name: "हरी मिर्च अचार",
    shortDescription: "राई और सौंफ वाला तीखा हरी मिर्च का अचार।",
    introContent:
      "ताज़ी हरी मिर्च, राई और सौंफ के साथ बना चटपटा राजस्थानी मिर्च का अचार।",
    h1: "घरेलू हरी मिर्च का अचार",
  },
  "natural-food-products": {
    name: "प्राकृतिक खाद्य उत्पाद",
    shortDescription: "हमारे अपने खेत का सहजन (मोरिंगा) पाउडर और अन्य उत्पाद।",
    introContent:
      "हमारे अपने खेत से प्राप्त सहजन (मोरिंगा) की पत्तियों का पाउडर और अन्य प्राकृतिक खाद्य उत्पाद।",
    h1: "प्राकृतिक खाद्य उत्पाद",
  },
  "special-collections": {
    name: "विशेष संग्रह",
    shortDescription: "चुनिंदा पारंपरिक अचार, मुरब्बा और थोक विकल्प।",
    introContent:
      "हमारे सबसे लोकप्रिय घरेलू अचार, आँवला मुरब्बा और सहजन पाउडर का विशेष संग्रह।",
    h1: "विशेष पारंपरिक संग्रह",
  },
};

export function getLocalizedProduct(product: Product, locale: Locale) {
  if (locale !== "hi") return product;
  const hi = productsHi[product.slug];
  if (!hi) return product;
  return {
    ...product,
    ...hi,
  };
}

export function getLocalizedCategory(category: Category, locale: Locale) {
  if (locale !== "hi") return category;
  const hi = categoriesHi[category.slug];
  if (!hi) return category;
  return {
    ...category,
    ...hi,
  };
}

