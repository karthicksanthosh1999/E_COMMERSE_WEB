import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { CATEGORIES } from "@/data/products";
import { STORE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/config";

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-burgundy text-brand-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/logo.png" alt="Sri Gowri logo" width={56} height={56} className="size-14" />
              <div className="leading-none">
                <span className="block font-serif text-xl font-bold tracking-wide text-white">SRI GOWRI</span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] text-brand-gold">
                  {STORE.tagline}
                </span>
              </div>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-brand-cream/75">
              Handpicked sarees, shirts and everyday wear – serving families since {STORE.established}.
              Tradition, quality and service in every piece.
            </p>
          </div>

          {/* Shop */}
          <nav aria-label="Shop">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-gold">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="text-brand-cream/80 transition-colors hover:text-brand-gold">
                  All products
                </Link>
              </li>
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products?category=${c.slug}`}
                    className="text-brand-cream/80 transition-colors hover:text-brand-gold"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* How it works */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-gold">How to order</h3>
            <ol className="mt-4 space-y-2.5 text-sm text-brand-cream/80">
              <li>1. Add your favourites to the bag</li>
              <li>2. Tap “Send order on WhatsApp”</li>
              <li>3. We confirm stock &amp; payment with you</li>
            </ol>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-gold">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-brand-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-gold" />
                {STORE.address}
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-gold"
                >
                  <FaWhatsapp className="size-4 text-brand-gold" />
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-brand-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {STORE.name} – {STORE.tagline}. All rights reserved.</p>
          <p>Tradition · Quality · Service</p>
        </div>
      </div>
    </footer>
  );
}
