"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Minus, Plus, RotateCcw, Share2, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import ProductCard from "@/components/product-card";
import ProductImage from "@/components/product-image";
import { CATEGORIES } from "@/data/products";
import { useCart } from "@/providers/cart-provider";
import { formatCurrency } from "@/lib/format-currency";
import { averageRating, discountPercent } from "@/lib/product-utils";
import { buildProductMessage, buildShareMessage, shareUrl, storeChatUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export default function ProductView({ product, related }: { product: Product; related: Product[] }) {
  const { add, open } = useCart();
  const [selected, setSelected] = useState(0);
  const [qty, setQty] = useState(1);

  const category = CATEGORIES.find((c) => c.slug === product.category);
  const discount = discountPercent(product);
  const rating = averageRating(product);
  const image = product.images[selected] ?? product.images[0];

  const openWhatsApp = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b border-border bg-secondary/50">
        <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3 text-sm text-muted-foreground sm:px-6 lg:px-8">
          <li>
            <Link href="/" className="hover:text-brand-burgundy">Home</Link>
          </li>
          <ChevronRight className="size-3.5" aria-hidden />
          <li>
            <Link href={`/products?category=${product.category}`} className="hover:text-brand-burgundy">
              {category?.label}
            </Link>
          </li>
          <ChevronRight className="size-3.5" aria-hidden />
          <li aria-current="page" className="line-clamp-1 font-medium text-brand-burgundy">
            {product.title}
          </li>
        </ol>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-14">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          {product.images.length > 1 && (
            <ul className="flex gap-3 sm:flex-col">
              {product.images.map((img, i) => (
                <li key={img.url}>
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-current={selected === i}
                    className={cn(
                      "block h-20 w-16 cursor-pointer overflow-hidden rounded-lg border-2 transition-colors",
                      selected === i ? "border-brand-gold-dark" : "border-transparent hover:border-brand-gold-muted",
                    )}
                  >
                    <ProductImage src={img.url} alt={img.alt} category={product.category} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-2xl border border-border bg-muted">
            <ProductImage
              key={image?.url}
              src={image?.url}
              alt={image?.alt ?? product.title}
              category={product.category}
              label={product.title}
              priority
            />
            {discount > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-brand-burgundy px-3 py-1 text-xs font-semibold text-brand-gold shadow">
                {discount}% OFF
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-brown">{category?.label}</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-burgundy sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {rating > 0 && (
              <span className="flex items-center gap-1.5">
                <span className="flex">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={cn(
                        "size-4",
                        n <= Math.round(rating) ? "fill-brand-gold-dark text-brand-gold-dark" : "text-border",
                      )}
                    />
                  ))}
                </span>
                {rating.toFixed(1)} ({product.reviews.length})
              </span>
            )}
            <span>Code: {product.sku}</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-brand-burgundy">{formatCurrency(product.price)}</span>
            {product.mrp > product.price && (
              <>
                <span className="text-lg text-muted-foreground line-through">{formatCurrency(product.mrp)}</span>
                <span className="rounded-full bg-whatsapp/15 px-2.5 py-0.5 text-sm font-semibold text-whatsapp-dark">
                  Save {formatCurrency(product.mrp - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Inclusive of all taxes</p>

          <p className="mt-6 leading-7 text-foreground/80">{product.description}</p>

          {product.color && (
            <p className="mt-5 text-sm">
              <span className="font-semibold text-brand-burgundy">Colour:</span>{" "}
              <span className="text-foreground/80">{product.color}</span>
            </p>
          )}

          {/* Quantity + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-border bg-card">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-secondary"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center font-semibold" aria-live="polite">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-secondary"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              Total <strong className="text-brand-burgundy">{formatCurrency(product.price * qty)}</strong>
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                add(product, qty);
                open();
              }}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-burgundy px-6 text-[15px] font-semibold text-brand-gold transition-colors hover:bg-brand-burgundy-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
            >
              <ShoppingBag className="size-[18px]" />
              Add to bag
            </button>
            <button
              type="button"
              onClick={() => openWhatsApp(storeChatUrl(buildProductMessage(product, qty)))}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-[15px] font-semibold text-white shadow-lg shadow-whatsapp/25 transition-colors hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
            >
              <FaWhatsapp className="size-5" />
              Order on WhatsApp
            </button>
          </div>

          <button
            type="button"
            onClick={() => openWhatsApp(shareUrl(buildShareMessage(product)))}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-brown underline-offset-4 hover:underline"
          >
            <Share2 className="size-4" />
            Share this on WhatsApp
          </button>

          {/* Perks */}
          <ul className="mt-8 grid gap-3 rounded-2xl border border-border bg-card p-5 text-sm sm:grid-cols-3">
            <Perk icon={Truck} text="Delivery across India" />
            <Perk icon={ShieldCheck} text="Quality checked" />
            <Perk icon={RotateCcw} text="Help on WhatsApp" />
          </ul>

          {/* Details */}
          {Object.keys(product.details).length > 0 && (
            <div className="mt-8">
              <h2 className="font-serif text-xl font-semibold text-brand-burgundy">Details</h2>
              <dl className="mt-3 divide-y divide-border rounded-2xl border border-border bg-card text-sm">
                {Object.entries(product.details).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 px-5 py-3">
                    <dt className="font-medium text-muted-foreground">{k}</dt>
                    <dd className="text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* Reviews */}
      {product.reviews.length > 0 && (
        <section className="border-t border-border bg-muted/60">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-semibold text-brand-burgundy">Customer reviews</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {product.reviews.map((r, i) => (
                <li key={i} className="rounded-2xl border border-border bg-card p-6">
                  <div className="flex" aria-label={`${r.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={cn("size-4", n <= r.rating ? "fill-brand-gold-dark text-brand-gold-dark" : "text-border")}
                      />
                    ))}
                  </div>
                  <p className="mt-3 leading-6 text-foreground/85">“{r.comment}”</p>
                  <p className="mt-3 text-sm font-medium text-muted-foreground">{r.author}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-brand-burgundy">You may also like</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function Perk({ icon: Icon, text }: { icon: typeof Truck; text: string }) {
  return (
    <li className="flex items-center gap-2.5 text-foreground/80">
      <Icon className="size-5 shrink-0 text-brand-brown" />
      {text}
    </li>
  );
}
