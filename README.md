# Sri Gowri – storefront (frontend only)

Next.js 16 · Tailwind 4 · no backend, no login, no orders.
Customers browse products, fill a bag (saved in their browser) and send the order to your
WhatsApp with one tap.

## Run

```bash
npm install
cp .env.example .env.local     # put your WhatsApp number in it
npm run dev
```

## Things you will edit

| What | Where |
| --- | --- |
| WhatsApp number | `.env.local` → `NEXT_PUBLIC_CLIENT_MOBILE_NO` (country code + number, e.g. `918220942384`) |
| Products, prices, categories | `data/products.ts` |
| Product photos | put files in `public/products/` and use `"/products/name.jpg"` in `data/products.ts` |
| Free-delivery limit, delivery charge, address | `lib/config.ts` |
| WhatsApp message wording | `lib/whatsapp.ts` |
| Colours | `app/globals.css` (same palette as before) |

Products whose image link is missing or broken automatically show a burgundy/gold placeholder.

## How ordering works

1. Customer adds products to the bag (`providers/cart-provider.tsx`, stored in `localStorage`).
2. "Send order on WhatsApp" opens `https://wa.me/<number>?text=…` with every item, quantity,
   product link and the total already typed in.
3. You confirm stock and payment in the chat.

There is also "Order on WhatsApp" for a single product and "Share this on WhatsApp" (the
customer picks who to send the product link to).

## Removed from the old version

Login / register, user dashboard, profile, addresses, orders, tracking, invoices, wishlist,
React Query, axios, zod, the sidebar and the unused grocery / automobiles pages.
# E_COMMERSE_WEB
# E_COMMERSE_WEB
