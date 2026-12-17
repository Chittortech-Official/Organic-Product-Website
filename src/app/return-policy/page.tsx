import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ShippingAndReturnView } from "@/components/ShippingAndReturnView";

const title = `Shipping & Return Policy | ${siteConfig.brandName}`;
const description =
  "View Rajasthan Organics Shipping Information, Return & Replacement Policy, delivery timelines, and customer support details.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/return-policy" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/return-policy`,
    title,
    description,
  },
};

export default function ReturnPolicyPage() {
  return <ShippingAndReturnView />;
}
