"use client";

import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import ProductImage from "@/components/product-image";
import { useCart } from "@/providers/cart-provider";
import { formatCurrency } from "@/lib/format-currency";
import { buildProductMessage, storeChatUrl } from "@/lib/whatsapp";
import { CATEGORIES } from "@/data/products";
import { averageRating, discountPercent } from "@/lib/product-utils";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const discount = discountPercent(product);
  const rating = averageRating(product);
  const category = CATEGORIES.find((c) => c.slug === product.category)?.label;
  const href = `/products/${product.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold-muted hover:shadow-xl hover:shadow-brand-burgundy/10">
      {/* Image */}
      <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-muted" aria-label={product.title}>
        <ProductImage
          src={product.images[0]?.url}
          alt={product.images[0]?.alt ?? product.title}
          category={product.category}
          label={product.title}
          className="transition-transform duration-700 group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-burgundy px-2.5 py-1 text-[11px] font-semibold tracking-wide text-brand-gold shadow">
            {discount}% OFF
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold uppercase tracking-[0.14em] text-brand-brown">{category}</span>
          {rating > 0 && (
            <span className="flex items-center gap-1 font-medium text-foreground">
              <Star className="size-3.5 fill-brand-gold-dark text-brand-gold-dark" />
              {rating.toFixed(1)}
            </span>
          )}
        </div>

        <Link href={href} className="mt-2">
          <h3 className="line-clamp-2 min-h-[2.75rem] font-serif text-[17px] font-semibold leading-snug text-brand-burgundy transition-colors group-hover:text-brand-brown">
            {product.title}
          </h3>
        </Link>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-bold text-brand-burgundy">{formatCurrency(product.price)}</span>
          {product.mrp > product.price && (
            <span className="text-sm text-muted-foreground line-through">{formatCurrency(product.mrp)}</span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-[1fr_auto] gap-2 pt-4">
          <button
            type="button"
            onClick={() => add(product)}
            className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-burgundy px-4 text-sm font-semibold text-brand-gold transition-colors hover:bg-brand-burgundy-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
          >
            <ShoppingBag className="size-4" />
            Add to bag
          </button>
          <button
            type="button"
            aria-label={`Order ${product.title} on WhatsApp`}
            onClick={() =>
              window.open(storeChatUrl(buildProductMessage(product)), "_blank", "noopener,noreferrer")
            }
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-whatsapp/40 bg-whatsapp/10 text-whatsapp-dark transition-colors hover:bg-whatsapp hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
          >
            <FaWhatsapp className="size-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
