import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-leaf mb-2">
        404 — Page Not Found
      </p>
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-4">
        We couldn&apos;t find that page.
      </h1>
      <p className="text-base text-muted mb-8">
        The page or product you are looking for may have moved. Explore our
        homemade pickles and spices or reach out to us on WhatsApp.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/shop"
          className="rounded-full bg-forest hover:bg-forest-deep text-white text-sm font-medium px-6 py-3 transition-colors"
        >
          Browse All Products
        </Link>
        <WhatsAppButton
          label="Chat on WhatsApp"
          location="404_page"
          variant="outline"
        />
      </div>
    </div>
  );
}

