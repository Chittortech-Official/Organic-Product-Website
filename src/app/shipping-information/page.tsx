import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ShippingAndReturnView } from "@/components/ShippingAndReturnView";

const title = `Shipping & Return Policy | ${siteConfig.brandName}`;
const description =
  "Learn how to order on WhatsApp, payment & delivery charges, estimated 7–15 day delivery timelines, safe packaging, and return policy at Rajasthan Organics.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/shipping-information" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/shipping-information`,
    title,
    description,
  },
};

export default function ShippingInfoPage() {
  return <ShippingAndReturnView />;
}
