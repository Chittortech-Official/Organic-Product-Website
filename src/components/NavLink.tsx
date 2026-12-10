"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BookOpen,
  Flame,
  Home,
  Info,
  Leaf,
  Package,
  Phone,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import { NavIconName } from "@/config/navigation";

const ICON_MAP: Record<NavIconName, React.ComponentType<{ className?: string }>> = {
  home: Home,
  bag: ShoppingBag,
  jar: Package,
  leaf: Leaf,
  flame: Flame,
  sparkles: Sparkles,
  award: Award,
  tag: Tag,
  info: Info,
  book: BookOpen,
  phone: Phone,
  truck: Truck,
  refresh: RefreshCw,
};

interface NavLinkProps {
  href: string;
  label: string;
  icon?: NavIconName;
  variant?: "desktop" | "mobile";
  onClick?: () => void;
  className?: string;
}

export function NavLink({
  href,
  label,
  icon,
  variant = "desktop",
  onClick,
  className = "",
}: NavLinkProps) {
  const pathname = usePathname();
  const baseHref = href.split("?")[0];
  const isActive =
    baseHref === "/" ? pathname === "/" : pathname.startsWith(baseHref);

  const Icon = icon ? ICON_MAP[icon] : null;

  if (variant === "mobile") {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`group flex items-center gap-3 min-h-[48px] px-3.5 rounded-xl text-[15px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard ${
          isActive
            ? "bg-forest/8 text-forest border-l-4 border-mustard"
            : "text-charcoal hover:bg-cream hover:text-forest border-l-4 border-transparent hover:border-mustard/70"
        } ${className}`}
      >
        {Icon && (
          <Icon
            className={`w-4.5 h-4.5 shrink-0 transition-colors ${
              isActive
                ? "text-mustard-dark"
                : "text-muted group-hover:text-mustard-dark"
            }`}
          />
        )}
        <span className="truncate">{label}</span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-md ${
        isActive ? "text-forest font-semibold" : "text-charcoal hover:text-forest"
      } ${className}`}
    >
      <span>{label}</span>
      <span
        className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-mustard transition-transform duration-200 origin-left ${
          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </Link>
  );
}

