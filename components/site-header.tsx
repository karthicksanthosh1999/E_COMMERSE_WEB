"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { useCart } from "@/providers/cart-provider";
import { STORE, WHATSAPP_DISPLAY } from "@/lib/config";
import { storeChatUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Home", href: "/" },
  { label: "All products", href: "/products" },
  { label: "Sarees", href: "/products?category=sarees" },
  { label: "Shirts", href: "/products?category=shirts" },
  { label: "Trunks", href: "/products?category=trunks" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { count, open } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => href === pathname;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement bar */}
      <div className="bg-brand-burgundy text-brand-cream">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-6 px-4 text-xs font-medium tracking-wide sm:justify-between sm:px-6 lg:px-8">
          <p className="truncate">
            <span className="text-brand-gold">Free delivery</span> on orders above ₹
            {STORE.freeShippingAbove.toLocaleString("en-IN")}
          </p>
          <a
            href={storeChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-brand-cream/90 transition-colors hover:text-brand-gold sm:flex"
          >
            <FaWhatsapp className="size-3.5" />
            Order on WhatsApp · {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-border/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
            <Image src="/logo.png" alt="Sri Gowri logo" width={52} height={52} priority className="size-[52px]" />
            <div className="leading-none">
              <span className="block font-serif text-xl font-bold tracking-wide text-brand-burgundy">
                SRI GOWRI
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] text-brand-brown">
                {STORE.tagline}
              </span>
            </div>
          </Link>

          <nav className="ml-8 hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-brand-burgundy",
                  isActive(item.href) ? "bg-secondary text-brand-burgundy" : "text-foreground/80",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={open}
              aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
              className="hidden relative flex h-11 cursor-pointer items-center gap-2 rounded-full bg-brand-burgundy px-4 text-sm font-semibold text-brand-gold transition-colors hover:bg-brand-burgundy-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
            >
              <ShoppingBag className="size-[18px]" />
              <span className="hidden sm:inline">Bag</span>
              {count > 0 && (
                <span className="flex min-w-5 items-center justify-center rounded-full bg-brand-gold px-1.5 text-[11px] font-bold leading-5 text-brand-burgundy">
                  {count}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-border text-brand-burgundy transition-colors hover:bg-secondary lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="animate-fade-in border-t border-border bg-background px-4 py-3 lg:hidden" aria-label="Mobile">
            <ul className="mx-auto max-w-7xl">
              {NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-secondary",
                      isActive(item.href) ? "bg-secondary text-brand-burgundy" : "text-foreground/80",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="px-1 pt-2">
                <a
                  href={storeChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-semibold text-white"
                >
                  <FaWhatsapp className="size-5" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
