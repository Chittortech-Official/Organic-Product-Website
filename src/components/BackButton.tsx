"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  fallbackHref?: string;
  label?: string;
  className?: string;
}

export function BackButton({
  fallbackHref = "/",
  label = "Back",
  className = "",
}: BackButtonProps) {
  const router = useRouter();

  function handleBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back to previous page"
      className={`group inline-flex items-center gap-1.5 rounded-full bg-white border border-border px-3.5 py-1.5 min-h-[36px] text-xs sm:text-sm font-semibold text-forest hover:bg-forest hover:text-white hover:border-forest active:scale-95 shadow-2xs transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard ${className}`}
    >
      <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 motion-safe:group-hover:-translate-x-0.5 motion-safe:transition-transform" />
      <span>{label}</span>
    </button>
  );
}

export function PageBackBar() {
  const pathname = usePathname();

  if (!pathname || pathname === "/") {
    return null;
  }

  const fallback = pathname.startsWith("/product/")
    ? "/shop"
    : pathname.startsWith("/blog/")
    ? "/blog"
    : "/";

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-6">
      <BackButton fallbackHref={fallback} />
    </div>
  );
}

