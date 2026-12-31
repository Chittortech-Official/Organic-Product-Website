import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/seo";

const title = `Homemade Pickles in Chittorgarh | ${siteConfig.brandName}`;
const description =
  "Looking for homemade pickles, amla murabba, or farm-grown moringa powder in Chittorgarh, Rajasthan? Order directly from Rajasthan Organics on WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/homemade-pickles-chittorgarh" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/homemade-pickles-chittorgarh`,
    title,
    description,
  },
};

export default function ChittorgarhLocalPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-14 space-y-10">
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          {
            name: "Homemade Pickles in Chittorgarh",
            url: "/homemade-pickles-chittorgarh",
          },
        ])}
      />

      <div className="rounded-3xl bg-forest text-white p-6 sm:p-10">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-mustard-soft mb-2">
          <MapPin className="w-3.5 h-3.5 text-mustard" />
          Chittorgarh, Rajasthan, India
        </span>
        <h1 className="font-serif text-fluid-hero font-bold mb-3">
          Homemade Pickles &amp; Farm Foods in Chittorgarh
        </h1>
        <p className="text-sm sm:text-base text-cream/90 max-w-2xl leading-relaxed mb-6">
          Operating right from Chittorgarh, Rajasthan, {siteConfig.brandName}{" "}
          prepares small-batch homemade pickles, Amla Murabba, and farm-grown
          Moringa Leaf Powder. Order directly on WhatsApp for Chittorgarh and
          pan-India dispatch.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <WhatsAppButton
            label="Order on WhatsApp (+91 7597901057)"
            location="chittorgarh_local_page"
            variant="primary"
          />
          <Link
            href="/our-farm"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/40 hover:bg-white hover:text-forest text-white text-sm font-medium px-6 min-h-[44px] transition-colors"
          >
            Read About Our Farm
          </Link>
        </div>
      </div>

      <div>
        <h2 className="font-serif text-fluid-h2 font-bold text-forest mb-6">
          Available Products from Chittorgarh
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              location="chittorgarh_local_grid"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

