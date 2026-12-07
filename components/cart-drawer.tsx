"use client";

import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

import ProductImage from "@/components/product-image";
import { useCart } from "@/providers/cart-provider";
import { formatCurrency } from "@/lib/format-currency";
import { STORE } from "@/lib/config";
import { buildCartMessage, storeChatUrl } from "@/lib/whatsapp";

export default function CartDrawer() {
  const { isOpen, close, lines, count, subtotal, setQty, remove, clear } = useCart();

  // Close on Escape + lock page scroll while the drawer is open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  const shipping = subtotal === 0 || subtotal >= STORE.freeShippingAbove ? 0 : STORE.shippingCharge;
  const total = subtotal + shipping;
  const remaining = Math.max(0, STORE.freeShippingAbove - subtotal);
  const progress = Math.min(100, Math.round((subtotal / STORE.freeShippingAbove) * 100));

  const sendToWhatsApp = () => {
    window.open(storeChatUrl(buildCartMessage(lines)), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Your shopping bag">
      <button
        type="button"
        aria-label="Close bag"
        onClick={close}
        className="absolute inset-0 animate-fade-in cursor-default bg-brand-burgundy/60 backdrop-blur-[2px]"
      />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in flex-col bg-background shadow-2xl">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-border bg-brand-burgundy px-5 py-4 text-brand-cream">
          <div className="flex items-center gap-3">
            <ShoppingBag className="size-5 text-brand-gold" />
            <h2 className="font-serif text-xl font-semibold">Your bag</h2>
            {count > 0 && (
              <span className="rounded-full bg-brand-gold px-2 py-0.5 text-xs font-bold text-brand-burgundy">
                {count}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/10"
          >
            <X className="size-5" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-secondary text-brand-brown">
              <ShoppingBag className="size-9" strokeWidth={1.5} />
            </div>
            <h3 className="font-serif text-xl font-semibold text-brand-burgundy">Your bag is empty</h3>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Add the pieces you love, then send your selection to us on WhatsApp to confirm.
            </p>
            <Link
              href="/products"
              onClick={close}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-brand-gold px-6 text-sm font-semibold text-brand-burgundy transition-colors hover:bg-brand-gold-dark"
            >
              Browse collection
            </Link>
          </div>
        ) : (
          <>
            {/* Free delivery progress */}
            <div className="border-b border-border bg-secondary/60 px-5 py-3">
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-brand-burgundy">
                <Truck className="size-4 text-brand-brown" />
                {remaining === 0
                  ? "You've unlocked free delivery"
                  : `Add ${formatCurrency(remaining)} more for free delivery`}
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-brand-gold/25">
                <div
                  className="h-full rounded-full bg-brand-burgundy transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-4 py-4">
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={close}
                    className="block size-24 shrink-0 overflow-hidden rounded-xl border border-border"
                  >
                    <ProductImage
                      src={product.images[0]?.url}
                      alt={product.title}
                      category={product.category}
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                          {product.sku}
                        </p>
                        <h3 className="line-clamp-2 font-serif text-[15px] font-semibold leading-snug text-brand-burgundy">
                          {product.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(product.slug)}
                        aria-label={`Remove ${product.title}`}
                        className="-mr-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-border bg-card">
                        <button
                          type="button"
                          onClick={() => setQty(product.slug, qty - 1)}
                          aria-label="Decrease quantity"
                          className="flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-secondary"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold" aria-live="polite">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(product.slug, qty + 1)}
                          aria-label="Increase quantity"
                          className="flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-secondary"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <span className="font-bold text-brand-burgundy">
                        {formatCurrency(product.price * qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Summary */}
            <footer className="border-t border-border bg-card px-5 py-5">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <dt>Subtotal</dt>
                  <dd>{formatCurrency(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <dt>Delivery</dt>
                  <dd className={shipping === 0 ? "font-semibold text-whatsapp-dark" : ""}>
                    {shipping === 0 ? "FREE" : formatCurrency(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-lg font-bold text-brand-burgundy">
                  <dt>Total</dt>
                  <dd>{formatCurrency(total)}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={sendToWhatsApp}
                className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-whatsapp text-[15px] font-semibold text-white shadow-lg shadow-whatsapp/25 transition-colors hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
              >
                <FaWhatsapp className="size-5" />
                Send order on WhatsApp
              </button>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                No payment now. We confirm availability and payment details on WhatsApp.
              </p>
              <button
                type="button"
                onClick={clear}
                className="mx-auto mt-3 block cursor-pointer text-xs font-medium text-muted-foreground underline-offset-4 hover:text-destructive hover:underline"
              >
                Clear bag
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
