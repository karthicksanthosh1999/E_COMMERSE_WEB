import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

import { CartProvider } from "@/providers/cart-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sri Gowri – Sarees, Shirts & Everyday Wear",
    template: "%s | Sri Gowri",
  },
  description:
    "Sri Gowri – handpicked sarees, shirts and innerwear. Browse the collection and order directly on WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#300302",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <CartProvider>
          {children}
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background: "#300302",
                color: "#fdf2c0",
                fontSize: "14px",
                borderRadius: "999px",
                padding: "10px 18px",
              },
              iconTheme: { primary: "#fdd835", secondary: "#300302" },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
