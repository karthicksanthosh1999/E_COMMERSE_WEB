"use client";

import { useMemo, useState } from "react";
import { ChevronDown, RotateCcw, Search } from "lucide-react";

import ProductCard from "@/components/product-card";
import { discountPercent } from "@/lib/product-utils";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types/product";

type SortKey = "featured" | "price-asc" | "price-desc" | "discount";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "discount", label: "Biggest discount" },
];

export default function Catalogue({ initialCategory }: { initialCategory: CategorySlug | "all" }) {
  const [category, setCategory] = useState<CategorySlug | "all">(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return [p.title, p.sku, p.description, p.color ?? "", ...Object.values(p.details)]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "discount":
        return [...list].sort((a, b) => discountPercent(b) - discountPercent(a));
      default:
        return list;
    }
  }, [category, query, sort]);

  const reset = () => {
    setCategory("all");
    setQuery("");
    setSort("featured");
  };

  const tabs: { value: CategorySlug | "all"; label: string; count: number }[] = [
    { value: "all", label: "All", count: PRODUCTS.length },
    ...CATEGORIES.map((c) => ({
      value: c.slug,
      label: c.label,
      count: PRODUCTS.filter((p) => p.category === c.slug).length,
    })),
  ];

  return (
    <>
      {/* Page heading */}
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-brown">Collection</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-brand-burgundy sm:text-4xl">
            Shop all products
          </h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Add your favourites to the bag and send your order to us on WhatsApp.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Categories"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((t) => (
              <button
                key={t.value}
                role="tab"
                aria-selected={category === t.value}
                type="button"
                onClick={() => setCategory(t.value)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition-colors",
                  category === t.value
                    ? "border-brand-burgundy bg-brand-burgundy text-brand-gold"
                    : "border-border bg-card text-foreground/80 hover:border-brand-gold-muted hover:bg-secondary",
                )}
              >
                {t.label}
                <span className="ml-1.5 text-xs opacity-70">{t.count}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex h-11 items-center gap-2.5 rounded-full border border-border bg-card px-4 transition focus-within:border-brand-gold-muted focus-within:ring-2 focus-within:ring-brand-gold/30 sm:w-72">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>

            <label className="relative">
              <span className="sr-only">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-11 w-full cursor-pointer appearance-none rounded-full border border-border bg-card pl-5 pr-10 text-sm font-medium outline-none transition focus:border-brand-gold-muted focus:ring-2 focus:ring-brand-gold/30 sm:w-52"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            </label>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          Showing {products.length} {products.length === 1 ? "product" : "products"}
        </p>

        {/* Grid */}
        {products.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <h2 className="font-serif text-xl font-semibold text-brand-burgundy">No products found</h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Try a different search or category.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-brand-gold px-5 text-sm font-semibold text-brand-burgundy hover:bg-brand-gold-dark"
            >
              <RotateCcw className="size-4" />
              Reset filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
