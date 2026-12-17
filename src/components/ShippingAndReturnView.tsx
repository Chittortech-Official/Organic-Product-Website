"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  CreditCard,
  Headphones,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  RefreshCw,
  Scale,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "./WhatsAppButton";

const CONTENT = {
  en: {
    eyebrow: `${siteConfig.brandName} · ${siteConfig.contact.address}`,
    title: "Shipping, Return & Refund Policy",
    subtitle:
      "Clear information on WhatsApp ordering, delivery charges, estimated timelines, delivery acceptance, and our return & refund terms.",
    topCta: "Order on WhatsApp",
    howToOrderTitle: "1. How to Order",
    howToOrderSub: "All orders are coordinated directly through WhatsApp.",
    orderSteps: [
      "Browse products on our website and pick your items.",
      "Select your preferred products and packaging quantities.",
      "Contact our team directly through WhatsApp.",
      "Share your complete delivery address and PIN code.",
      "Confirm product availability and final pricing (with delivery charges).",
      "Complete the payment to confirm your order for dispatch.",
    ],
    paymentTitle: "2. Payment Information",
    paymentPoints: [
      "Customers must complete the product payment to confirm their order.",
      "Payment details are shared directly by our team on WhatsApp once availability and total amount are confirmed.",
      "Orders are dispatched after payment and order confirmation.",
    ],
    shippingTitle: "3. Shipping & Delivery Charges",
    shippingPoints: [
      "Delivery charges are additional and are not included in the product prices.",
      "Shipping charges depend on your delivery PIN code, parcel weight, and destination.",
      "Our team will communicate the applicable delivery charges before confirming dispatch, and customers are responsible for paying them.",
    ],
    timelineTitle: "4. Estimated Delivery Timeline",
    stdLabel: "Standard Locations",
    stdVal: "Within 7 Days",
    remLabel: "Remote / Distant",
    remVal: "Up to 15 Days",
    timelineNote:
      "Delivery timelines are estimates and may vary depending on the courier service, destination, weather, and other logistical conditions. We make every effort to deliver orders as quickly and safely as possible.",
    packagingTitle: "5. Safe Packaging",
    packagingPoints: [
      "Pickles, murabba, and moringa powder are carefully packed in sealed food-grade packaging.",
      "Products are packed with attention to freshness and protection, taking special care to prevent leakage or damage during transit.",
      "Orders are dispatched promptly after payment and order confirmation.",
    ],
    acceptanceTitle: "6. Delivery Acceptance Policy",
    acceptanceParagraphs: [
      "Rajasthan Organics offers food products such as homemade pickles, murabba, moringa powder, and other traditional food items. Customers are requested to carefully check the product details, quantity, pricing, and delivery information before placing an order.",
      "Once an order has been delivered and accepted, returns or exchanges will generally not be accepted. However, if a customer receives a genuinely damaged, defective, incorrect, or seriously poor-quality product, they may contact our support team for investigation.",
    ],
    returnTitle: "7. Return & Refund Policy",
    returnIntro:
      "We put considerable effort, care, and dedication into preparing and packaging every product. Since our products belong to the food category, we generally do not accept returns or exchanges for reasons such as a change of mind or personal preference.",
    returnPoints: [
      "Returns are generally not accepted after delivery.",
      "Complaints regarding genuine product damage, defects, incorrect items, or serious quality issues may be submitted to our support team.",
      "Our team will review the complaint and verify the issue.",
      "If the complaint is found genuine and a return is approved, a refund of up to 50% of the product amount may be considered.",
      "The final refund amount will depend on the nature of the complaint and the outcome of the investigation.",
    ],
    chargesTitle: "8. Refund & Shipping Charges",
    chargesPoints: [
      "Original shipping and delivery charges are generally non-refundable.",
      "Even if a return is approved, the refund may be limited to a maximum of 50% of the product amount.",
      "Any additional return shipping or transportation costs must generally be borne by the customer.",
      "Customers must contact our support team and obtain return instructions before sending any product back. Returns sent without prior communication may not be accepted.",
    ],
    legalNote:
      "These conditions are subject to applicable Indian consumer protection laws and do not restrict any mandatory statutory rights or remedies available to customers.",
    qualityTitle: "9. Our Commitment to Product Quality",
    qualityIntro:
      "At Rajasthan Organics, we work hard to ensure that every product is carefully prepared, properly packed, and delivered with attention to quality. We are happy to share that customers have accepted the products delivered by us so far. Our goal is not just to sell products, but to build long-term relationships with our customers.",
    qualityPillars: [
      "Carefully selected ingredients",
      "Traditional preparation methods",
      "Proper food-grade packaging",
      "Attention to product quality",
      "Responsible customer service",
    ],
    qualityClosing:
      "If a customer experiences a genuine problem, we will take the complaint seriously and make every reasonable effort to provide an appropriate resolution.",
    supportTitle: "Need Help With Your Order?",
    supportSub: `${siteConfig.brandName} – Customer Support`,
    supportDesc:
      "If you notice any issue with your order after delivery, or need minor changes, corrections, or delivery assistance, please contact our support team promptly.",
    bottomCta: "Chat With Support on WhatsApp",
  },
  hi: {
    eyebrow: `${siteConfig.brandName} · चित्तौड़गढ़, राजस्थान, भारत`,
    title: "शिपिंग, रिटर्न और रिफंड नीति",
    subtitle:
      "व्हाट्सएप ऑर्डरिंग, डिलीवरी शुल्क, अनुमानित डिलीवरी समय, डिलीवरी स्वीकृति और हमारी रिटर्न व रिफंड शर्तों की पूरी जानकारी।",
    topCta: "व्हाट्सएप पर ऑर्डर करें",
    howToOrderTitle: "1. ऑर्डर कैसे करें",
    howToOrderSub: "सभी ऑर्डर सीधे व्हाट्सएप के माध्यम से लिए जाते हैं।",
    orderSteps: [
      "हमारी वेबसाइट पर उत्पाद देखें और अपनी पसंद के उत्पाद चुनें।",
      "अपनी आवश्यक पैकेजिंग साइज और मात्रा चुनें।",
      "व्हाट्सएप के माध्यम से हमारी टीम से संपर्क करें।",
      "अपना पूरा डिलीवरी पता और पिन कोड साझा करें।",
      "उपलब्धता और डिलीवरी शुल्क सहित अंतिम कीमत की पुष्टि करें।",
      "डिस्पैच की पुष्टि के लिए भुगतान पूरा करें।",
    ],
    paymentTitle: "2. भुगतान की जानकारी",
    paymentPoints: [
      "ऑर्डर की पुष्टि करने के लिए ग्राहक को उत्पाद का भुगतान पूरा करना होगा।",
      "उपलब्धता और कुल राशि की पुष्टि के बाद हमारी टीम व्हाट्सएप पर भुगतान विवरण साझा करेगी।",
      "भुगतान और ऑर्डर की पुष्टि के बाद ही ऑर्डर डिस्पैच किया जाता है।",
    ],
    shippingTitle: "3. शिपिंग और डिलीवरी शुल्क",
    shippingPoints: [
      "डिलीवरी शुल्क अतिरिक्त है और उत्पाद की कीमतों में शामिल नहीं है।",
      "शिपिंग शुल्क आपके पिन कोड, पार्सल के वजन और स्थान पर निर्भर करता है।",
      "डिस्पैच की पुष्टि से पहले हमारी टीम डिलीवरी शुल्क की जानकारी देगी, जिसका भुगतान ग्राहक द्वारा किया जाएगा।",
    ],
    timelineTitle: "4. अनुमानित डिलीवरी समय",
    stdLabel: "सामान्य स्थान",
    stdVal: "7 दिनों के भीतर",
    remLabel: "दूरस्थ / रिमोट क्षेत्र",
    remVal: "15 दिनों तक",
    timelineNote:
      "डिलीवरी समय अनुमानित है और कूरियर सेवा, स्थान, मौसम और अन्य परिस्थितियों के अनुसार बदल सकता है। हम सुरक्षित और शीघ्र डिलीवरी का पूरा प्रयास करते हैं।",
    packagingTitle: "5. सुरक्षित पैकेजिंग",
    packagingPoints: [
      "अचार, मुरब्बा और मोरिंगा पाउडर को सीलबंद फूड-ग्रेड पैकेजिंग में सावधानी से पैक किया जाता है।",
      "ताजगी बनाए रखने और रास्ते में लीकेज या नुकसान से बचाने के लिए विशेष ध्यान रखा जाता है।",
      "भुगतान और ऑर्डर कन्फर्म होने के बाद ऑर्डर डिस्पैच किए जाते हैं।",
    ],
    acceptanceTitle: "6. डिलीवरी स्वीकृति नीति",
    acceptanceParagraphs: [
      "राजस्थान ऑर्गेनिक्स घर का बना अचार, मुरब्बा, मोरिंगा पाउडर और पारंपरिक खाद्य उत्पाद प्रदान करता है। ग्राहकों से अनुरोध है कि ऑर्डर देने से पहले उत्पाद विवरण, मात्रा, कीमत और डिलीवरी जानकारी ध्यान से जांच लें।",
      "एक बार ऑर्डर डिलीवर और स्वीकार हो जाने के बाद, सामान्यतः रिटर्न या एक्सचेंज स्वीकार नहीं किए जाएंगे। हालांकि, यदि किसी ग्राहक को वास्तव में क्षतिग्रस्त, दोषपूर्ण, गलत या गंभीर रूप से खराब गुणवत्ता वाला उत्पाद प्राप्त होता है, तो वे जांच के लिए हमारी सपोर्ट टीम से संपर्क कर सकते हैं।",
    ],
    returnTitle: "7. रिटर्न और रिफंड नीति",
    returnIntro:
      "हम हर उत्पाद को तैयार करने और पैक करने में बहुत मेहनत और देखभाल करते हैं। चूंकि हमारे उत्पाद खाद्य श्रेणी में आते हैं, इसलिए हम मन बदलने या व्यक्तिगत पसंद जैसे कारणों से रिटर्न या एक्सचेंज स्वीकार नहीं करते हैं।",
    returnPoints: [
      "डिलीवरी के बाद सामान्यतः रिटर्न स्वीकार नहीं किए जाते हैं।",
      "वास्तविक नुकसान, खराबी, गलत आइटम या गंभीर गुणवत्ता समस्या की शिकायत हमारी सपोर्ट टीम को दी जा सकती है।",
      "हमारी टीम शिकायत की समीक्षा और सत्यापन करेगी।",
      "यदि शिकायत सही पाई जाती है और रिटर्न स्वीकृत होता है, तो उत्पाद राशि के अधिकतम 50% तक रिफंड पर विचार किया जा सकता है।",
      "अंतिम रिफंड राशि शिकायत की प्रकृति और जांच के परिणाम पर निर्भर करेगी।",
    ],
    chargesTitle: "8. रिफंड और शिपिंग शुल्क",
    chargesPoints: [
      "मूल शिपिंग और डिलीवरी शुल्क सामान्यतः नॉन-रिफंडेबल (वापसी योग्य नहीं) हैं।",
      "रिटर्न स्वीकृत होने पर भी रिफंड उत्पाद राशि के अधिकतम 50% तक सीमित हो सकता है।",
      "कोई भी अतिरिक्त रिटर्न शिपिंग या परिवहन लागत सामान्यतः ग्राहक को वहन करनी होगी।",
      "किसी भी उत्पाद को वापस भेजने से पहले ग्राहकों को हमारी सपोर्ट टीम से संपर्क कर निर्देश प्राप्त करने होंगे। बिना पूर्व सूचना के भेजे गए रिटर्न स्वीकार नहीं किए जा सकते।",
    ],
    legalNote:
      "ये शर्तें लागू भारतीय उपभोक्ता संरक्षण कानूनों के अधीन हैं और ग्राहकों के किसी भी अनिवार्य वैधानिक अधिकार को सीमित नहीं करती हैं।",
    qualityTitle: "9. उत्पाद गुणवत्ता के प्रति हमारी प्रतिबद्धता",
    qualityIntro:
      "राजस्थान ऑर्गेनिक्स में हम सुनिश्चित करते हैं कि हर उत्पाद सावधानी से तैयार, सुरक्षित पैक और गुणवत्ता के साथ डिलीवर हो। अब तक ग्राहकों ने हमारे उत्पादों को सहर्ष स्वीकार किया है। हमारा उद्देश्य केवल बेचना नहीं, बल्कि ग्राहकों के साथ दीर्घकालिक विश्वास बनाना है।",
    qualityPillars: [
      "सावधानी से चुनी गई सामग्री",
      "पारंपरिक तैयारी के तरीके",
      "उचित फूड-ग्रेड पैकेजिंग",
      "उत्पाद गुणवत्ता पर पूरा ध्यान",
      "जिम्मेदार ग्राहक सेवा",
    ],
    qualityClosing:
      "यदि किसी ग्राहक को कोई वास्तविक समस्या आती है, तो हम शिकायत को गंभीरता से लेते हैं और उचित समाधान प्रदान करने का पूरा प्रयास करते हैं।",
    supportTitle: "क्या आपको अपने ऑर्डर में सहायता चाहिए?",
    supportSub: `${siteConfig.brandName} – ग्राहक सहायता`,
    supportDesc:
      "यदि आपको डिलीवरी के बाद ऑर्डर में कोई समस्या दिखे या डिलीवरी से जुड़ा कोई प्रश्न हो, तो कृपया तुरंत हमारी सपोर्ट टीम से संपर्क करें।",
    bottomCta: "व्हाट्सएप पर सहायता लें",
  },
} as const;

export function ShippingAndReturnView() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const t = CONTENT[lang];

  const telHref = `tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`;
  const mailHref = `mailto:${siteConfig.contact.email}`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-7 sm:space-y-9">
      {/* Top Header + Language Switcher + Prominent WhatsApp CTA */}
      <div className="rounded-3xl bg-forest text-white p-6 sm:p-10 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-mustard-soft">
            {t.eyebrow}
          </p>

          {/* English / Hindi Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 rounded-full bg-white/12 border border-white/20 p-1"
          >
            <Languages className="w-3.5 h-3.5 text-mustard ml-2 mr-1" />
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-mustard text-forest-deep"
                  : "text-white hover:bg-white/10"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                lang === "hi"
                  ? "bg-mustard text-forest-deep"
                  : "text-white hover:bg-white/10"
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        <div className="max-w-2xl">
          <h1 className="font-serif text-2xl sm:text-4xl font-bold leading-tight mb-3">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-cream/90 leading-relaxed mb-6">
            {t.subtitle}
          </p>
          <WhatsAppButton
            label={t.topCta}
            location="shipping_top_cta"
            variant="primary"
            className="w-full sm:w-auto min-h-[48px] px-7 text-sm sm:text-base font-semibold"
          />
        </div>
      </div>

      {/* 1. How to Order */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest">
              {t.howToOrderTitle}
            </h2>
            <p className="text-xs sm:text-sm text-muted">{t.howToOrderSub}</p>
          </div>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          {t.orderSteps.map((step, idx) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-xl bg-cream/60 border border-border/70 p-3.5 text-sm text-charcoal"
            >
              <span className="w-6 h-6 rounded-full bg-forest text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>

        <WhatsAppButton
          label={t.topCta}
          location="shipping_how_to_order"
          variant="primary"
          className="w-full sm:w-auto min-h-[44px]"
        />
      </section>

      {/* 2 & 3. Payment Information + Shipping & Delivery Charges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-7 shadow-xs">
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-10 h-10 rounded-full bg-leaf-soft text-forest flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl font-bold text-forest">
              {t.paymentTitle}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-muted leading-relaxed">
            {t.paymentPoints.map((pt) => (
              <li key={pt}>• {pt}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-7 shadow-xs">
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-10 h-10 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl font-bold text-forest">
              {t.shippingTitle}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-muted leading-relaxed">
            {t.shippingPoints.map((pt) => (
              <li key={pt}>• {pt}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* 4 & 5. Estimated Delivery Timeline + Safe Packaging */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-7 shadow-xs">
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-10 h-10 rounded-full bg-leaf-soft text-forest flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl font-bold text-forest">
              {t.timelineTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="rounded-xl bg-cream/70 border border-border/80 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                {t.stdLabel}
              </p>
              <p className="font-serif text-base sm:text-lg font-bold text-forest mt-0.5">
                {t.stdVal}
              </p>
            </div>
            <div className="rounded-xl bg-cream/70 border border-border/80 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                {t.remLabel}
              </p>
              <p className="font-serif text-base sm:text-lg font-bold text-forest mt-0.5">
                {t.remVal}
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            {t.timelineNote}
          </p>
        </section>

        <section className="rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-7 shadow-xs">
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-10 h-10 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center shrink-0">
              <PackageCheck className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl font-bold text-forest">
              {t.packagingTitle}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-muted leading-relaxed">
            {t.packagingPoints.map((pt) => (
              <li key={pt}>• {pt}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* 6. Delivery Acceptance Policy */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-3.5">
          <div className="w-10 h-10 rounded-full bg-leaf-soft text-forest flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest">
            {t.acceptanceTitle}
          </h2>
        </div>
        <div className="space-y-3 text-sm text-muted leading-relaxed">
          {t.acceptanceParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {/* 7 & 8. Return & Refund Policy + Refund & Shipping Charges */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-7 shadow-xs">
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-10 h-10 rounded-full bg-mustard-soft text-mustard-dark flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl font-bold text-forest">
              {t.returnTitle}
            </h2>
          </div>
          <p className="text-sm text-muted leading-relaxed mb-3.5">
            {t.returnIntro}
          </p>
          <ul className="space-y-2 text-sm text-charcoal leading-relaxed">
            {t.returnPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2">
                <span className="text-leaf font-bold mt-0.5">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-6 rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-7 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3.5">
              <div className="w-10 h-10 rounded-full bg-leaf-soft text-forest flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-xl font-bold text-forest">
                {t.chargesTitle}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-charcoal leading-relaxed mb-4">
              {t.chargesPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span className="text-mustard-dark font-bold mt-0.5">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-cream border border-border/80 p-3.5 text-xs text-muted leading-relaxed">
            {t.legalNote}
          </div>
        </section>
      </div>

      {/* 9. Our Commitment to Product Quality */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border border-border p-5 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-3.5">
          <div className="w-10 h-10 rounded-full bg-leaf-soft text-forest flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest">
            {t.qualityTitle}
          </h2>
        </div>
        <p className="text-sm text-muted leading-relaxed mb-4">
          {t.qualityIntro}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-4">
          {t.qualityPillars.map((pillar) => (
            <div
              key={pillar}
              className="flex items-center gap-2 rounded-xl bg-cream/60 border border-border/70 px-3.5 py-2.5 text-sm font-medium text-charcoal"
            >
              <CheckCircle2 className="w-4 h-4 text-leaf shrink-0" />
              <span>{pillar}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted leading-relaxed">{t.qualityClosing}</p>
      </section>

      {/* 10. Customer Support & Complaints */}
      <section className="rounded-3xl bg-cream-dark/75 border border-border p-6 sm:p-9 shadow-xs">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest">
              {t.supportTitle}
            </h2>
            <p className="text-xs sm:text-sm text-muted">{t.supportSub}</p>
          </div>
        </div>

        <p className="text-sm text-muted leading-relaxed mb-5">
          {t.supportDesc}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 text-sm">
          <a
            href={`https://wa.me/${siteConfig.whatsapp.number}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl bg-white border border-border p-3.5 hover:border-forest transition-colors"
          >
            <MessageCircle className="w-4.5 h-4.5 text-whatsapp shrink-0" />
            <div className="min-w-0">
              <span className="block text-[11px] text-muted uppercase font-semibold">
                WhatsApp
              </span>
              <span className="font-semibold text-charcoal">
                {siteConfig.whatsapp.displayNumber}
              </span>
            </div>
          </a>

          <a
            href={telHref}
            className="flex items-center gap-2.5 rounded-xl bg-white border border-border p-3.5 hover:border-forest transition-colors"
          >
            <Phone className="w-4.5 h-4.5 text-leaf shrink-0" />
            <div className="min-w-0">
              <span className="block text-[11px] text-muted uppercase font-semibold">
                Phone
              </span>
              <span className="font-semibold text-charcoal">
                {siteConfig.contact.phoneDisplay}
              </span>
            </div>
          </a>

          <a
            href={mailHref}
            className="flex items-center gap-2.5 rounded-xl bg-white border border-border p-3.5 hover:border-forest transition-colors"
          >
            <Mail className="w-4.5 h-4.5 text-leaf shrink-0" />
            <div className="min-w-0">
              <span className="block text-[11px] text-muted uppercase font-semibold">
                Email
              </span>
              <span className="font-semibold text-charcoal truncate block">
                {siteConfig.contact.email}
              </span>
            </div>
          </a>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border/80">
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted">
            <MapPin className="w-4 h-4 text-leaf shrink-0" />
            <span>{siteConfig.contact.address}</span>
          </p>
          <WhatsAppButton
            label={t.bottomCta}
            location="shipping_bottom_cta"
            variant="primary"
            className="w-full sm:w-auto min-h-[48px] px-6"
          />
        </div>
      </section>
    </div>
  );
}
