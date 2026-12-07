import Link from "next/link";
import { ArrowRight, Award, MessageCircle, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import ProductCard from "@/components/product-card";
import ProductImage from "@/components/product-image";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { HERO_IMAGE, WEAVER_IMAGE } from "@/lib/images";
import { STORE } from "@/lib/config";
import { storeChatUrl } from "@/lib/whatsapp";

const TRUST = [
  { icon: Award, title: "Quality checked", text: "Every piece inspected before dispatch" },
  { icon: ShieldCheck, title: "Direct from makers", text: "Fair prices, no middlemen" },
  { icon: Truck, title: "Delivery across India", text: `Free above ₹${STORE.freeShippingAbove.toLocaleString("en-IN")}` },
  { icon: MessageCircle, title: "Personal support", text: "Photos & video on WhatsApp" },
];

const STEPS = [
  { n: "01", title: "Choose your pieces", text: "Browse sarees, shirts and more. Add what you like to your bag." },
  { n: "02", title: "Send on WhatsApp", text: "One tap sends your selection, quantities and total to us." },
  { n: "03", title: "We confirm & deliver", text: "We confirm stock, share payment details and dispatch to your door." },
];

const STATS = [
  { value: "40+", label: "Years of trust" },
  { value: "3,800+", label: "Weaver families supported" },
  { value: "78%", label: "Direct artisan share" },
];

export default function HomePage() {
  const featured = PRODUCTS.slice(0, 8);

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative isolate overflow-hidden bg-brand-burgundy text-brand-cream">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(148,87,14,0.35),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(#d9ac48_1px,transparent_1px)] [background-size:28px_28px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:py-20">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              <span className="size-1.5 rounded-full bg-brand-gold" />
              Since {STORE.established}
            </p>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find the saree
              <span className="block italic text-brand-gold">that feels like you.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-brand-cream/85 sm:text-lg">
              Elegant sarees, shirts and everyday wear for every occasion. Pick your favourites and
              place your order directly on WhatsApp – quick, personal and hassle-free.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-gold px-7 text-[15px] font-semibold text-brand-burgundy shadow-lg shadow-black/20 transition-colors hover:bg-brand-gold-dark"
              >
                Shop the collection
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={storeChatUrl("Hello Sri Gowri! I would like help choosing something.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand-gold/50 px-7 text-[15px] font-semibold text-brand-cream transition-colors hover:bg-brand-gold/10 hover:text-brand-gold"
              >
                <FaWhatsapp className="size-5" />
                Chat with us
              </a>
            </div>

            <ul className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-brand-gold/20 pt-8">
              {STATS.map((s) => (
                <li key={s.label}>
                  <p className="font-serif text-3xl font-semibold text-brand-gold">{s.value}</p>
                  <p className="mt-1 text-xs leading-4 text-brand-cream/70">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Arch image */}
          <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:150ms]">
            <div className="absolute -inset-3 rounded-t-[220px] rounded-b-3xl border border-brand-gold/30" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[200px] rounded-b-2xl border border-brand-gold/70 bg-brand-burgundy-dark">
              <ProductImage
                src={HERO_IMAGE}
                alt="Green Kanchipuram silk saree with gold zari border"
                category="sarees"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-burgundy/60 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-brand-gold/40 bg-brand-burgundy/90 p-3.5 backdrop-blur">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-brand-cream">Kanchipuram Pattu</p>
                  <p className="text-xs text-brand-gold">Pure zari traditional weave</p>
                </div>
                <span className="shrink-0 rounded-full bg-brand-cream px-3 py-1 text-[11px] font-bold text-brand-burgundy">
                  Heirloom
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── TRUST STRIP ───────────── */}
      <section className="border-b border-border bg-card">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3 pr-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-brand-brown">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-brand-burgundy">{title}</p>
                <p className="text-xs text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────────── CATEGORIES ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading eyebrow="Shop by category" title="Find what you're looking for" />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {CATEGORIES.map((c) => {
            const sample = PRODUCTS.find((p) => p.category === c.slug);
            const total = PRODUCTS.filter((p) => p.category === c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/products?category=${c.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-border sm:aspect-[3/4]"
              >
                <ProductImage
                  src={sample?.images[0]?.url}
                  alt={c.label}
                  category={c.slug}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-burgundy/90 via-brand-burgundy/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-serif text-2xl font-semibold text-white">{c.label}</h3>
                  <p className="mt-1 text-sm text-brand-cream/80">{c.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold">
                    {total} {total === 1 ? "piece" : "pieces"}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ───────────── FEATURED ───────────── */}
      <section className="bg-muted/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Featured" title="Our latest collection" align="left" />
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-brown underline-offset-4 hover:underline"
            >
              View all products <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── HOW IT WORKS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading eyebrow="Simple ordering" title="Order in three easy steps" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-border bg-card p-7">
              <span className="font-serif text-5xl font-semibold text-brand-gold-muted/50">{s.n}</span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-brand-burgundy">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────────── HERITAGE ───────────── */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-brand-gold-muted/60 bg-brand-burgundy lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-14">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              <PackageCheck className="size-4" />
              Our promise
            </p>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Bridging generations of looms
              <span className="block italic text-brand-gold">&amp; royal handloom heritage.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-7 text-brand-cream/80">
              We skip the usual middleman markup. When you order an authentic Banarasi or Kanjeevaram
              saree, most of the proceeds flow directly back to weaver families in Varanasi,
              Kanchipuram and Patan.
            </p>
            <Link
              href="/products?category=sarees"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-brand-gold px-7 text-[15px] font-semibold text-brand-burgundy transition-colors hover:bg-brand-gold-dark"
            >
              Explore sarees <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative min-h-72 lg:min-h-full">
            <ProductImage
              src={WEAVER_IMAGE}
              alt="Artisan weaving silk fabric on a handloom"
              category="sarees"
              label="Woven by hand"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-burgundy/50 to-transparent lg:from-brand-burgundy/30" />
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-brown">{eyebrow}</p>
      <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-burgundy sm:text-4xl">{title}</h2>
      <div
        className={`mt-4 h-0.5 w-14 rounded-full bg-brand-gold ${align === "center" ? "mx-auto" : ""}`}
      />
    </div>
  );
}
