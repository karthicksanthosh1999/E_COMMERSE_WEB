import { WHATSAPP_NUMBER, STORE } from "./config";
import { formatCurrency } from "./format-currency";
import type { CartLine } from "@/providers/cart-provider";
import type { Product } from "@/types/product";

const siteOrigin = () =>
  typeof window !== "undefined" ? window.location.origin : "";

/** Link to chat with the store. Pass text to pre-fill the message. */
export const storeChatUrl = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Link that lets the customer pick any contact/group to share with. */
export const shareUrl = (text: string) =>
  `https://wa.me/?text=${encodeURIComponent(text)}`;

export const productUrl = (product: Pick<Product, "slug">) =>
  `${siteOrigin()}/products/${product.slug}`;

/** Message for the whole cart. */
export function buildCartMessage(lines: CartLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const shipping =
    subtotal === 0 || subtotal >= STORE.freeShippingAbove ? 0 : STORE.shippingCharge;

  const items = lines
    .map((l, i) => {
      const colour = l.product.color ? `\n   Colour: ${l.product.color}` : "";
      return (
        `${i + 1}. *${l.product.title}*\n` +
        `   Code: ${l.product.sku}${colour}\n` +
        `   Qty: ${l.qty} × ${formatCurrency(l.product.price)} = ${formatCurrency(l.product.price * l.qty)}\n` +
        `   ${productUrl(l.product)}`
      );
    })
    .join("\n\n");

  return (
    `Hello ${STORE.name}! I would like to order:\n\n${items}\n\n` +
    `Subtotal: ${formatCurrency(subtotal)}\n` +
    `Delivery: ${shipping === 0 ? "FREE" : formatCurrency(shipping)}\n` +
    `*Total: ${formatCurrency(subtotal + shipping)}*\n\n` +
    `Please confirm availability, delivery time and payment details.`
  );
}

/** Message for a single product ("Buy now"). */
export function buildProductMessage(product: Product, qty = 1) {
  return (
    `Hello ${STORE.name}! I am interested in:\n\n` +
    `*${product.title}*\n` +
    `Code: ${product.sku}\n` +
    `Qty: ${qty}\n` +
    `Price: ${formatCurrency(product.price * qty)}\n` +
    `${productUrl(product)}\n\n` +
    `Is this available? Please share more photos and delivery details.`
  );
}

/** Message used when sharing a product with a friend/family. */
export function buildShareMessage(product: Product) {
  return `Look at this from ${STORE.name}:\n*${product.title}* – ${formatCurrency(product.price)}\n${productUrl(product)}`;
}
